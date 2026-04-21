"use client";

import { cn } from "@/utils/tailwind";

interface CategorySlugProps {
  slug: string;
  className?: string;
}

export function CategorySlug({ slug, className }: CategorySlugProps) {
  return (
    <td className={cn("px-6 py-4 whitespace-nowrap", className)}>
      <code className="rounded bg-gray-100 px-2 py-1 text-sm text-gray-600">
        {slug}
      </code>
    </td>
  );
}
