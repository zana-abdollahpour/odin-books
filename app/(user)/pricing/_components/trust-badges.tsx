import { cn } from "@/utils/tailwind";

import { TrustBadge } from "./trust-badge";

interface TrustBadgesProps {
  className?: string;
}

const badges = [
  { value: "10,000+", label: "Book Summaries" },
  { value: "50,000+", label: "Active Users" },
  { value: "4.9/5", label: "Average Rating" },
];

export function TrustBadges({ className }: TrustBadgesProps) {
  return (
    <div className={cn("text-center", className)}>
      <p className="mb-4 text-gray-600">
        Trusted by thousands of learners worldwide
      </p>
      <div className="flex items-center justify-center space-x-8">
        {badges.map((badge) => (
          <TrustBadge
            key={badge.label}
            value={badge.value}
            label={badge.label}
          />
        ))}
      </div>
    </div>
  );
}
