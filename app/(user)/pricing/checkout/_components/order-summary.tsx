import { cn } from "@/utils/tailwind";

import type { PlanDetails } from "./checkout-types";

interface OrderSummaryProps {
  selectedPlan: PlanDetails;
  className?: string;
}

export function OrderSummary({ selectedPlan, className }: OrderSummaryProps) {
  return (
    <div className={cn("sticky top-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm", className)}>
      <h2 className="mb-4 text-xl font-bold text-gray-900">Order Summary</h2>
      <div className="mb-6 space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Plan</span>
          <span className="font-semibold text-gray-900">{selectedPlan.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Price</span>
          <span className="font-semibold text-gray-900">{selectedPlan.price}</span>
        </div>
        <div className="flex justify-between border-t pt-3">
          <span className="font-bold text-gray-900">Total</span>
          <span className="text-2xl font-bold text-indigo-600">
            ${selectedPlan.amount}
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
        <p className="mb-2 text-sm font-semibold text-blue-800">What happens next?</p>
        <ol className="list-inside list-decimal space-y-1 text-sm text-blue-700">
          <li>Complete bank transfer</li>
          <li>Upload payment proof</li>
          <li>Admin reviews within 24h</li>
          <li>Account activated</li>
        </ol>
      </div>
    </div>
  );
}
