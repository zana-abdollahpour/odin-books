"use client";

import { cn } from "@/utils/tailwind";

interface CategoriesStatsProps {
  totalCategories: number;
  activeCategories: number;
  totalBooks: number;
  className?: string;
}

export function CategoriesStats({
  totalCategories,
  activeCategories,
  totalBooks,
  className,
}: CategoriesStatsProps) {
  return (
    <div className={cn("mt-6 grid grid-cols-1 gap-4 md:grid-cols-3", className)}>
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-1 text-sm text-gray-600">Total Categories</div>
        <div className="text-3xl font-bold text-gray-900">{totalCategories}</div>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-1 text-sm text-gray-600">Active Categories</div>
        <div className="text-3xl font-bold text-green-600">{activeCategories}</div>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-1 text-sm text-gray-600">Total Books</div>
        <div className="text-3xl font-bold text-indigo-600">{totalBooks}</div>
      </div>
    </div>
  );
}
