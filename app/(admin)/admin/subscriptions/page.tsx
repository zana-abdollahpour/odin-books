"use client";

import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";

import { LoadingSpinner } from "./_components/loading-spinner";
import { SubscriptionPageHeader } from "./_components/subscription-page-header";
import { SubscriptionStatsGrid } from "./_components/subscription-stats-grid";
import { FilterButtons } from "./_components/filter-buttons";
import { OrdersList } from "./_components/orders-list";
import { ImageModal } from "./_components/image-modal";

import type {
  SubscriptionOrder,
  FilterStatus,
} from "./_components/subscription-types";

export default function SubscriptionPage() {
  const [orders, setOrders] = useState<SubscriptionOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterStatus>("PENDING");
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      const response = await fetch(
        `/api/admin/subscription-orders?status=${filter}`,
      );
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  async function handleApprove(orderId: number) {
    if (!confirm("Are you sure you want to approve this subscription?")) {
      return;
    }

    setProcessingId(orderId);

    try {
      const response = await fetch(
        `/api/admin/subscription-orders/${orderId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "APPROVED" }),
        },
      );

      if (response.ok) {
        toast.success("Subscription approved and activated successfully");
        fetchOrders();
      } else {
        const data = await response.json();
        toast.error(data.error || "Failed to approve subscription");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while approving the subscription");
    } finally {
      setProcessingId(null);
    }
  }

  async function handleReject(orderId: number) {
    const reason = prompt("Please enter the reason for rejection");
    if (!reason) return;

    setProcessingId(orderId);

    try {
      const response = await fetch(
        `/api/admin/subscription-orders/${orderId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "REJECT",
            rejectedReason: reason,
          }),
        },
      );

      if (response.ok) {
        toast.success("Subscription order rejected");
        fetchOrders();
      } else {
        const data = await response.json();
        toast.error(data.error || "Failed to reject subscription");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while rejecting the subscription");
    } finally {
      setProcessingId(null);
    }
  }

  if (loading) {
    return <LoadingSpinner size="lg" className="min-h-screen" />;
  }

  return (
    <div className="p-4">
      <SubscriptionPageHeader />

      <SubscriptionStatsGrid orders={orders} />

      <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

      <OrdersList
        orders={orders}
        processingId={processingId}
        onApprove={handleApprove}
        onReject={handleReject}
        onImageClick={setSelectedImage}
      />

      <ImageModal
        imageUrl={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
}
