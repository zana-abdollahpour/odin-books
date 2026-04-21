"use client";

import { cn } from "@/utils/tailwind";

interface CategoriesTableHeaderProps {
  className?: string;
}

export function CategoriesTableHeader({ className }: CategoriesTableHeaderProps) {
  const headers = ["Icon", "Name", "Slug", "Books", "Order", "Status", "Actions"];

  return (
    <thead className={cn("border-b border-gray-200 bg-gray-50", className)}>
      <tr>
        {headers.map((header) => (
          <th
            key={header}
            className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase"
          >
            {header}
          </th>
        ))}
      </tr>
    </thead>
  );
}
