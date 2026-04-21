"use client";

import { cn } from "@/utils/tailwind";

interface CategoryNameProps {
  name: string;
  className?: string;
}

export function CategoryName({ name, className }: CategoryNameProps) {
  return (
    <td className={cn("px-6 py-4 whitespace-nowrap", className)}>
      <div className="font-semibold text-gray-900">{name}</div>
    </td>
  );
}
