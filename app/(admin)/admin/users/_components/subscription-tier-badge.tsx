import { cn } from "@/utils/tailwind";

interface SubscriptionTierBadgeProps {
  tier: string;
  className?: string;
}

export function SubscriptionTierBadge({
  tier,
  className,
}: SubscriptionTierBadgeProps) {
  const getTierColor = () => {
    switch (tier) {
      case "LIFETIME":
        return "bg-purple-100 text-purple-700";
      case "YEARLY":
        return "bg-blue-100 text-blue-700";
      case "MONTHLY":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
        getTierColor(),
        className,
      )}
    >
      {tier}
    </span>
  );
}
