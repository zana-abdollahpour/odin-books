"use client";

import { cn } from "@/utils/tailwind";

import { OrderCard } from "./order-card";
import { EmptyOrdersState } from "./empty-orders-state";

import type { SubscriptionOrder } from "./subscription-types";

interface OrdersListProps {
  orders: SubscriptionOrder[];
  processingId: number | null;
  onApprove: (orderId: number) => void;
  onReject: (orderId: number) => void;
  onImageClick: (url: string) => void;
  className?: string;
}

export function OrdersList({
  orders,
  processingId,
  onApprove,
  onReject,
  onImageClick,
  className,
}: OrdersListProps) {
  if (orders.length === 0) {
    return <EmptyOrdersState />;
  }

  return (
    <div className={cn("space-y-4", className)}>
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          isProcessing={processingId === order.id}
          onApprove={onApprove}
          onReject={onReject}
          onImageClick={onImageClick}
        />
      ))}
    </div>
  );
}
