"use client";

import Link from "next/link";
import { cn } from "@/utils/tailwind";

import { OrderStatusBadge } from "./order-status-badge";
import { PaymentDetails } from "./payment-details";
import { PaymentProof } from "./payment-proof";
import { OrderNotes } from "./order-notes";
import { OrderActions } from "./order-actions";

import type { SubscriptionOrder } from "./subscription-types";

interface OrderCardProps {
  order: SubscriptionOrder;
  isProcessing: boolean;
  onApprove: (orderId: number) => void;
  onReject: (orderId: number) => void;
  onImageClick: (url: string) => void;
  className?: string;
}

export function OrderCard({
  order,
  isProcessing,
  onApprove,
  onReject,
  onImageClick,
  className,
}: OrderCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <div className="mb-4 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div className="flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-bold text-gray-900">
              {order.planType} Plan
            </h3>
            <OrderStatusBadge status={order.orderStatus} />
          </div>
          <Link
            href={`/admin/users/${order.user.id}`}
            className="font-medium text-indigo-600 transition-colors hover:text-indigo-800"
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
        <PaymentDetails
          paymentMethod={order.paymentMethod}
          transactionReference={order.transactionReference}
        />
        <PaymentProof
          paymentProofUrl={order.paymentProofUrl}
          onImageClick={onImageClick}
        />
      </div>

      <OrderNotes rejectedReason={order.rejectedReason} notes={order.notes} />

      <OrderActions
        orderId={order.id}
        orderStatus={order.orderStatus}
        isProcessing={isProcessing}
        onApprove={onApprove}
        onReject={onReject}
      />

      {order.approvedAt && (
        <p className="mt-4 text-sm text-gray-600">
          Approved on {new Date(order.approvedAt).toLocaleDateString()}
        </p>
      )}
    </div>
  );
}
