"use client";

import { cn } from "@/utils/tailwind";

interface CategoryStatusBadgeProps {
  isActive: boolean;
  className?: string;
}

export function CategoryStatusBadge({ isActive, className }: CategoryStatusBadgeProps) {
  return (
    <td className={cn("px-6 py-4 whitespace-nowrap", className)}>
      <span
        className={cn(
          "inline-flex rounded-full px-3 py-1 text-xs font-semibold",
          isActive
            ? "bg-green-100 text-green-700"
            : "bg-gray-100 text-gray-700"
        )}
      >
        {isActive ? "Active" : "Inactive"}
      </span>
    </td>
  );
}
