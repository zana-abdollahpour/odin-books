"use client";

import { CategoryIcon } from "./category-icon";
import { CategoryName } from "./category-name";
import { CategorySlug } from "./category-slug";
import { CategoryBooksCount } from "./category-books-count";
import { CategoryOrder } from "./category-order";
import { CategoryStatusBadge } from "./category-status-badge";
import { CategoryActions } from "./category-actions";
import type { Category } from "./categories-types";

interface CategoryRowProps {
  category: Category;
  isDeleting: boolean;
  onDelete: (id: number, name: string) => void;
}

export function CategoryRow({ category, isDeleting, onDelete }: CategoryRowProps) {
  return (
    <tr className="hover:bg-gray-50">
      <CategoryIcon icon={category.icon} />
      <CategoryName name={category.name} />
      <CategorySlug slug={category.slug} />
      <CategoryBooksCount count={category._count?.books || 0} />
      <CategoryOrder order={category.displayOrder} />
      <CategoryStatusBadge isActive={category.isActive} />
      <CategoryActions
        categoryId={category.id}
        categoryName={category.name}
        isDeleting={isDeleting}
        onDelete={onDelete}
      />
    </tr>
  );
}
