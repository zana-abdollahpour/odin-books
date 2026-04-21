import { cn } from "@/utils/tailwind";

interface CurrentPlanBannerProps {
  subscriptionTier: string;
  subscriptionStatus: string;
  className?: string;
}

export function CurrentPlanBanner({
  subscriptionTier,
  subscriptionStatus,
  className,
}: CurrentPlanBannerProps) {
  return (
    <div
      className={cn(
        "mb-12 rounded-2xl bg-linear-to-r from-indigo-600 to-purple-600 p-6 text-center text-white",
        className,
      )}
    >
      <p className="text-lg">
        Your current plan: <strong>{subscriptionTier}</strong> (
        {subscriptionStatus})
      </p>
    </div>
  );
}
