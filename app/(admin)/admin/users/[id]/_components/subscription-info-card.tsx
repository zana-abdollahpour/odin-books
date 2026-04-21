import { cn } from "@/utils/tailwind";

interface SubscriptionInfoCardProps {
  subscriptionTier: string;
  subscriptionStatus: string;
  subscriptionStartDate: string | null;
  subscriptionEndDate: string | null;
  className?: string;
}

export function SubscriptionInfoCard({
  subscriptionTier,
  subscriptionStatus,
  subscriptionStartDate,
  subscriptionEndDate,
  className,
}: SubscriptionInfoCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h3 className="mb-4 text-lg font-bold text-gray-900">Subscription</h3>
      <div className="space-y-3">
        <div>
          <p className="text-sm text-gray-600">Plan</p>
          <p className="font-semibold text-gray-900">{subscriptionTier}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Status</p>
          <span
            className={cn(
              "inline-flex rounded-full px-3 py-1 text-xs font-semibold",
              subscriptionStatus === "ACTIVE"
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-700",
            )}
          >
            {subscriptionStatus}
          </span>
        </div>
        {subscriptionStartDate && (
          <div>
            <p className="text-sm text-gray-600">Start Date</p>
            <p className="font-semibold text-gray-900">
              {new Date(subscriptionStartDate).toLocaleDateString()}
            </p>
          </div>
        )}
        {subscriptionEndDate && (
          <div>
            <p className="text-sm text-gray-600">End Date</p>
            <p className="font-semibold text-gray-900">
              {new Date(subscriptionEndDate).toLocaleDateString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
