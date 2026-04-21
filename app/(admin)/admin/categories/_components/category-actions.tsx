"use client";

import Link from "next/link";
import { cn } from "@/utils/tailwind";

interface CategoryActionsProps {
  categoryId: number;
  categoryName: string;
  isDeleting: boolean;
  onDelete: (id: number, name: string) => void;
  className?: string;
}

export function CategoryActions({
  categoryId,
  categoryName,
  isDeleting,
  onDelete,
  className,
}: CategoryActionsProps) {
  return (
    <td className={cn("px-6 py-4 whitespace-nowrap", className)}>
      <div className="flex items-center space-x-3">
        <Link
          href={`/admin/categories/${categoryId}/edit`}
          className="text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-900"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(categoryId, categoryName)}
          disabled={isDeleting}
          className="text-sm font-semibold text-red-600 transition-colors hover:text-red-900 disabled:opacity-50"
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </td>
  );
}
