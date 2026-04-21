import { SubscriptionOrder } from "../_types";

interface PendingOrderAlertProps {
  pendingOrder: SubscriptionOrder | undefined;
}

export function PendingOrderAlert({ pendingOrder }: PendingOrderAlertProps) {
  if (!pendingOrder) return null;

  return (
    <div className="mb-8 rounded-xl border border-yellow-200 bg-yellow-50 p-6">
      <div className="flex items-start">
        <svg
          className="mt-0.5 h-6 w-6 text-yellow-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <div className="ml-3 flex-1">
          <h3 className="text-lg font-bold text-yellow-900">
            Payment Under Review
          </h3>
          <p className="mt-1 text-yellow-700">
            Your {pendingOrder.planType} subscription payment ($
            {pendingOrder.amount}) is being reviewed by our team. You&apos;ll
            receive an email once your subscription is activated (usually within
            24 hours).
          </p>
        </div>
      </div>
    </div>
  );
}
