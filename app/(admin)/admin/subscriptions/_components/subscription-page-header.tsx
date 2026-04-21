import { cn } from "@/utils/tailwind";

interface SubscriptionPageHeaderProps {
  className?: string;
}

export function SubscriptionPageHeader({
  className,
}: SubscriptionPageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h1 className="text-3xl font-bold text-gray-900">Subscription Orders</h1>
      <p className="mt-2 text-gray-600">
        Review and approve subscription payments
      </p>
    </div>
  );
}
