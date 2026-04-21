"use client";

import { cn } from "@/utils/tailwind";

import type { FilterStatus } from "./subscription-types";

interface FilterButtonsProps {
  currentFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
  className?: string;
}

const filters: { label: string; value: FilterStatus }[] = [
  { label: "All Orders", value: "ALL" },
  { label: "Pending", value: "PENDING" },
  { label: "Approved", value: "APPROVED" },
  { label: "Rejected", value: "REJECTED" },
];

export function FilterButtons({
  currentFilter,
  onFilterChange,
  className,
}: FilterButtonsProps) {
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
