"use client";

import { cn } from "@/utils/tailwind";

interface CategoriesEmptyStateProps {
  colSpan?: number;
  className?: string;
}

export function CategoriesEmptyState({ colSpan = 8, className }: CategoriesEmptyStateProps) {
  return (
    <tr>
      <td colSpan={colSpan} className={cn("px-6 py-12 text-center text-gray-500", className)}>
        No categories found. Create your first category to get started.
      </td>
    </tr>
  );
}
