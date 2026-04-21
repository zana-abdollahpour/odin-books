"use client";

import { cn } from "@/utils/tailwind";

interface CategoryBooksCountProps {
  count: number;
  className?: string;
}

export function CategoryBooksCount({ count, className }: CategoryBooksCountProps) {
  return (
    <td className={cn("px-6 py-4 whitespace-nowrap", className)}>
      <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
        {count} books
      </span>
    </td>
  );
}
