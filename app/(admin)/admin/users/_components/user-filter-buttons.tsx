"use client";

import { cn } from "@/utils/tailwind";

import type { UserFilter } from "./users-types";

interface UserFilterButtonsProps {
  currentFilter: UserFilter;
  onFilterChange: (filter: UserFilter) => void;
  className?: string;
}

const filters: { label: string; value: UserFilter }[] = [
  { label: "All Users", value: "all" },
  { label: "Premium", value: "premium" },
  { label: "Free", value: "free" },
  { label: "Admins", value: "admin" },
];

export function UserFilterButtons({
  currentFilter,
  onFilterChange,
  className,
}: UserFilterButtonsProps) {
  return (
    <div className={cn("mb-6 flex items-center space-x-3", className)}>
      <span className="text-sm font-medium text-gray-700">Filter:</span>
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={cn(
            "rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
            currentFilter === filter.value
              ? "bg-indigo-600 text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
