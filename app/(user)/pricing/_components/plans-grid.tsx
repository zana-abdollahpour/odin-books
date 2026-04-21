import { cn } from "@/utils/tailwind";

import { PlanCard } from "./plan-card";

import type { Plan } from "./pricing-types";

interface PlansGridProps {
  plans: Plan[];
  currentSubscriptionTier: string;
  currentSubscriptionStatus: string;
  onSelectPlan: (planType: string) => void;
  className?: string;
}

export function PlansGrid({
  plans,
  currentSubscriptionTier,
  currentSubscriptionStatus,
  onSelectPlan,
  className,
}: PlansGridProps) {
  return (
    <div className={cn("mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4", className)}>
      {plans.map((plan) => (
        <PlanCard
          key={plan.type}
          plan={plan}
          isCurrentPlan={
            currentSubscriptionTier === plan.type && currentSubscriptionStatus === "ACTIVE"
          }
          onSelectPlan={onSelectPlan}
        />
      ))}
    </div>
  );
}
