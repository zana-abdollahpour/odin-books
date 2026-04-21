"use client";

import { cn } from "@/utils/tailwind";

interface OrderActionsProps {
  orderId: number;
  orderStatus: string;
  isProcessing: boolean;
  onApprove: (orderId: number) => void;
  onReject: (orderId: number) => void;
  className?: string;
}

export function OrderActions({
  orderId,
  orderStatus,
  isProcessing,
  onApprove,
  onReject,
  className,
}: OrderActionsProps) {
  if (orderStatus !== "PENDING") return null;

  return (
    <div className={cn("flex items-center space-x-3", className)}>
      <button
        onClick={() => onApprove(orderId)}
        disabled={isProcessing}
        className="rounded-lg bg-green-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-green-700 disabled:opacity-50"
      >
        {isProcessing ? "Processing..." : "Approve & Activate"}
      </button>
      <button
        onClick={() => onReject(orderId)}
        disabled={isProcessing}
        className="rounded-lg bg-red-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
      >
        Reject
      </button>
    </div>
  );
}
