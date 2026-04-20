"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import Image from "next/image";

interface SubscriptionOrder {
  id: number;
  planType: string;
  amount: string;
  currency: string;
  paymentMethod: string;
  paymentProofUrl: string | null;
  transactionReference: string | null;
  orderStatus: string;
  approvedBy: string | null;
  approvedAt: string | null;
  rejectedReason: string | null;
  notes: string | null;
  createdAt: string;
  user: {
    id: string;
    email: string;
    fullName: string;
    subscriptionTier: string;
    subscriptionStatus: string;
  };
}

export default function SubscriptionPage() {
  const [orders, setOrders] = useState<SubscriptionOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("PENDING");
  const [processing, setProcessing] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const fetchOrders = useCallback(
    async function fetchOrders() {
      try {
        const response = await fetch(
          `/api/admin/subscription-orders?status=${filter}`,
        );
        if (response.ok) {
          const data = await response.json();
          //console.log("order data", data);
          setOrders(data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      }
    },
    [filter],
  );

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders, filter]);

  async function handleApprove(orderId: number) {
    if (!confirm("Are you sure you want to approve this subscription?")) {
      return;
    }
    setProcessing(orderId);

    try {
      const response = await fetch(
        `/api/admin/subscription-orders/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            action: "APPROVED",
          }),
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
      setProcessing(null);
    }
  }

  async function handleReject(orderId: number) {
    const reason = prompt("Please enter the reason for rejection");
    if (!reason) {
      return;
    }
    setProcessing(orderId);

    try {
      const response = await fetch(
        `/api/admin/subscription-orders/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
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
      setProcessing(null);
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-700";
      case "APPROVED":
        return "bg-green-100 text-green-700";
      case "REJECTED":
        return "bg-red-100 text-red-700";
      case "CANCELLED":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-xl">Loading....</div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Subscription Orders
        </h1>
        <p className="mt-2 text-gray-600">
          Review and approve subscription payments
        </p>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-4 gap-6">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-1 text-sm text-gray-600">Total Orders</div>
          <div className="text-3xl font-bold text-gray-900">
            {orders.length}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-1 text-sm text-gray-600">Pending</div>
          <div className="text-3xl font-bold text-yellow-600">
            {orders.filter((o) => o.orderStatus === "PENDING").length}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-1 text-sm text-gray-600">Approved</div>
          <div className="text-3xl font-bold text-green-600">
            {orders.filter((o) => o.orderStatus === "APPROVED").length}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-1 text-sm text-gray-600">Rejected</div>
          <div className="text-3xl font-bold text-red-600">
            {orders.filter((o) => o.orderStatus === "REJECTED").length}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex items-center space-x-3">
        <span className="text-sm font-medium text-gray-700">Filter:</span>
        <button
          onClick={() => setFilter("ALL")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            filter === "ALL"
              ? "bg-indigo-600 text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          } `}
        >
          All Orders
        </button>
        <button
          onClick={() => setFilter("PENDING")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            filter === "PENDING"
              ? "bg-indigo-600 text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          } `}
        >
          Pending
        </button>
        <button
          onClick={() => setFilter("APPROVED")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            filter === "APPROVED"
              ? "bg-indigo-600 text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          } `}
        >
          Approved
        </button>
        <button
          onClick={() => setFilter("REJECTED")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            filter === "REJECTED"
              ? "bg-indigo-600 text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          } `}
        >
          Rejected
        </button>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-12 text-center shadow-sm">
            <p className="text-gray-500">No subscription orders found.</p>
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-2 flex items-center space-x-3">
                    <h3 className="text-lg font-bold text-gray-900">
                      {order.planType} Plan
                    </h3>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(order.orderStatus)} }`}
                    >
                      {order.orderStatus}
                    </span>
                  </div>
                  <Link
                    href={`/admin/users/id`}
                    className="font-medium text-indigo-600 hover:text-indigo-800"
                  >
                    {order.user.fullName} ({order.user.email})
                  </Link>
                  <p className="mt-1 text-sm text-gray-600">
                    Current: {order.user.subscriptionTier} (
                    {order.user.subscriptionStatus})
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-900">
                    {order.currency} ${order.amount}
                  </p>
                  <p className="text-sm text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Payment Details */}
                <div className="rounded-lg bg-gray-50 p-4">
                  <h4 className="mb-2 font-semibold text-gray-900">
                    Payment Details
                  </h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Method:</span>
                      <span className="font-medium">{order.paymentMethod}</span>
                    </div>
                    {order.transactionReference && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Reference:</span>
                        <code className="rounded bg-white px-2 py-1 text-xs">
                          {order.transactionReference}
                        </code>
                      </div>
                    )}
                  </div>
                </div>

                {/* Payment Proof */}
                {order.paymentProofUrl && (
                  <div className="rounded-lg bg-gray-50 p-4">
                    <h4 className="mb-2 font-semibold text-gray-900">
                      Payment Proof
                    </h4>
                    <Image
                      src={order.paymentProofUrl}
                      alt="Payment proof"
                      className="h-32 w-full cursor-pointer rounded-lg object-cover hover:opacity-90"
                      onClick={() => setSelectedImage(order.paymentProofUrl)}
                      unoptimized
                    />
                    <button
                      onClick={() =>
                        window.open(order.paymentProofUrl!, "_blank")
                      }
                      className="mt-2 text-xs text-indigo-600 hover:text-indigo-800"
                    >
                      View Full Size →
                    </button>
                  </div>
                )}
              </div>

              {/* Notes and Rejection Reason */}
              {(order.notes || order.rejectedReason) && (
                <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
                  {order.rejectedReason && (
                    <div className="mb-2">
                      <span className="font-semibold text-red-700">
                        Rejection Reason:{" "}
                      </span>
                      <span className="text-red-600">
                        {order.rejectedReason}
                      </span>
                    </div>
                  )}
                  {order.notes && (
                    <div>
                      <span className="font-semibold text-blue-800">
                        Notes:{" "}
                      </span>
                      <span className="text-blue-700">{order.notes}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Actions */}
              {order.orderStatus === "PENDING" && (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => handleApprove(order.id)}
                    disabled={processing === order.id}
                    className="rounded-lg bg-green-600 px-6 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    {processing === order.id
                      ? "Processing..."
                      : "Approve & Activate"}
                  </button>
                  <button
                    onClick={() => handleReject(order.id)}
                    disabled={processing === order.id}
                    className="rounded-lg bg-red-600 px-6 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              )}

              {order.approvedAt && (
                <p className="text-sm text-gray-600">
                  Approved on {new Date(order.approvedAt).toLocaleDateString()}
                </p>
              )}
            </div>
          ))
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="bg-opacity-75 fixed inset-0 z-50 flex items-center justify-center bg-black p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-h-full max-w-4xl">
            <Image
              src={selectedImage}
              alt="Payment proof"
              className="max-h-[90vh] max-w-full rounded-lg"
              unoptimized
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 rounded-full bg-white p-2 text-gray-900 hover:bg-gray-100"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
