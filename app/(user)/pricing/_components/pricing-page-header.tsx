import { cn } from "@/utils/tailwind";

interface PricingPageHeaderProps {
  className?: string;
}

export function PricingPageHeader({ className }: PricingPageHeaderProps) {
  return (
    <div className={cn("mb-16 text-center", className)}>
      <h1 className="mb-4 text-5xl font-bold text-gray-900">
        Choose Your Plan
      </h1>
      <p className="mx-auto max-w-2xl text-xl text-gray-600">
        Unlock unlimited access to thousands of book summaries and audio content
      </p>
    </div>
  );
}
