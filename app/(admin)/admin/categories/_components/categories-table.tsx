"use client";

import { cn } from "@/utils/tailwind";
import { CategoriesTableHeader } from "./categories-table-header";
import { CategoryRow } from "./category-row";
import { CategoriesEmptyState } from "./categories-empty-state";
import type { Category } from "./categories-types";

interface CategoriesTableProps {
  categories: Category[];
  deletingId: number | null;
  onDelete: (id: number, name: string) => void;
  className?: string;
}

export function CategoriesTable({
  categories,
  deletingId,
  onDelete,
  className,
}: CategoriesTableProps) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm", className)}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <CategoriesTableHeader />
          <tbody className="divide-y divide-gray-200">
            {categories.length === 0 ? (
              <CategoriesEmptyState />
            ) : (
              categories.map((category) => (
                <CategoryRow
                  key={category.id}
                  category={category}
                  isDeleting={deletingId === category.id}
                  onDelete={onDelete}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
