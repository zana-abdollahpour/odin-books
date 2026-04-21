import { cn } from "@/utils/tailwind";

interface CheckoutPageHeaderProps {
  className?: string;
}

export function CheckoutPageHeader({ className }: CheckoutPageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h1 className="text-3xl font-bold text-gray-900">
        Complete Your Purchase
      </h1>
      <p className="mt-2 text-gray-600">
        Follow the steps below to upgrade your subscription
      </p>
    </div>
  );
}
