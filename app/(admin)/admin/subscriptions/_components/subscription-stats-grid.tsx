import { cn } from "@/utils/tailwind";

import { StatsCard } from "./stats-card";

import type { SubscriptionOrder } from "./subscription-types";

interface SubscriptionStatsGridProps {
  orders: SubscriptionOrder[];
  className?: string;
}

export function SubscriptionStatsGrid({
  orders,
  className,
}: SubscriptionStatsGridProps) {
  const stats = [
    { title: "Total Orders", value: orders.length, color: "gray" as const },
    {
      title: "Pending",
      value: orders.filter((o) => o.orderStatus === "PENDING").length,
      color: "yellow" as const,
    },
    {
      title: "Approved",
      value: orders.filter((o) => o.orderStatus === "APPROVED").length,
      color: "green" as const,
    },
    {
      title: "Rejected",
      value: orders.filter((o) => o.orderStatus === "REJECTED").length,
      color: "red" as const,
    },
  ];

  return (
    <div
      className={cn(
        "mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {stats.map((stat) => (
        <StatsCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}
