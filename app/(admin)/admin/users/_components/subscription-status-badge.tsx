import { cn } from "@/utils/tailwind";

interface SubscriptionStatusBadgeProps {
  status: string;
  className?: string;
}

export function SubscriptionStatusBadge({
  status,
  className,
}: SubscriptionStatusBadgeProps) {
  const getStatusColor = () => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-700";
      case "CANCELLED":
        return "bg-yellow-100 text-yellow-700";
      case "EXPIRED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
        getStatusColor(),
        className,
      )}
    >
      {status}
    </span>
  );
}
