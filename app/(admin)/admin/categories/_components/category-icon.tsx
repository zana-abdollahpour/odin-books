"use client";

import { cn } from "@/utils/tailwind";

interface CategoryIconProps {
  icon: string | null;
  className?: string;
}

export function CategoryIcon({ icon, className }: CategoryIconProps) {
  return (
    <td className={cn("px-6 py-4 whitespace-nowrap", className)}>
      {icon ? (
        <span className="text-2xl">{icon}</span>
      ) : (
        <span className="text-sm text-gray-400">No icon</span>
      )}
    </td>
  );
}
