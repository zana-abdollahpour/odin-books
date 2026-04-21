import { cn } from "@/utils/tailwind";

import { StatCard } from "./stat-card";

import type { DashboardStats } from "./dashboard-types";

interface StatsGridProps {
  stats: DashboardStats;
  className?: string;
}

export function StatsGrid({ stats, className }: StatsGridProps) {
  const statsConfig = [
    {
      title: "Total Books",
      value: stats.totalBooks,
      icon: "📚",
      iconBgColor: "bg-indigo-100",
    },
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "👥",
      iconBgColor: "bg-purple-100",
    },
    {
      title: "Paid Subscribers",
      value: stats.paidSubscriptions,
      icon: "💎",
      iconBgColor: "bg-green-100",
    },
    {
      title: "Categories",
      value: stats.totalCategories,
      icon: "🏷️",
      iconBgColor: "bg-pink-100",
    },
  ];

  return (
    <div
      className={cn(
        "mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      {statsConfig.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}
