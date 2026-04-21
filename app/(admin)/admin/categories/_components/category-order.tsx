"use client";

import { cn } from "@/utils/tailwind";

interface CategoryOrderProps {
  order: number;
  className?: string;
}

export function CategoryOrder({ order, className }: CategoryOrderProps) {
  return (
    <td className={cn("px-6 py-4 whitespace-nowrap", className)}>
      <span className="text-sm text-gray-600">{order}</span>
    </td>
  );
}
