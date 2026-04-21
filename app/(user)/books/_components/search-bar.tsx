"use client";

import { cn } from "@/utils/tailwind";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  className?: string;
}

export function SearchBar({
  searchQuery,
  onSearchChange,
  onSubmit,
  className,
}: SearchBarProps) {
  return (
    <form onSubmit={onSubmit} className={cn("mb-6", className)}>
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search books by title, author, or keywords..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          Search
        </button>
      </div>
    </form>
  );
}
