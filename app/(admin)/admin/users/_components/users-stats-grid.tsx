import { cn } from "@/utils/tailwind";

import { StatsCard } from "./stats-card";

import type { User } from "./users-types";

interface UsersStatsGridProps {
  users: User[];
  className?: string;
}

export function UsersStatsGrid({ users, className }: UsersStatsGridProps) {
  const premiumUsers = users.filter(
    (u) => u.subscriptionTier !== "FREE",
  ).length;
  const freeUsers = users.filter((u) => u.subscriptionTier === "FREE").length;
  const verifiedEmails = users.filter((u) => u.emailVerified).length;

  return (
    <div
      className={cn(
        "mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4",
        className,
      )}
    >
      <StatsCard title="Total Users" value={users.length} />
      <StatsCard title="Premium Users" value={premiumUsers} color="indigo" />
      <StatsCard title="Free Users" value={freeUsers} />
      <StatsCard title="Verified Emails" value={verifiedEmails} color="green" />
    </div>
  );
}
