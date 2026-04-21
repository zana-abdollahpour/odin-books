"use client";

import { cn } from "@/utils/tailwind";

import type { Category } from "./browse-books-types";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
  className?: string;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  className,
}: CategoryFilterProps) {
  return (
    <div className={cn("", className)}>
      <p className="mb-3 text-sm font-semibold text-gray-700">
        Filter by Category:
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onCategoryChange("")}
          className={cn(
            "rounded-lg px-4 py-2 font-medium transition-colors",
            selectedCategory === ""
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200",
          )}
        >
          All Categories
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id.toString())}
            className={cn(
              "rounded-lg px-4 py-2 font-medium transition-colors",
              selectedCategory === category.id.toString()
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200",
            )}
          >
            {category.icon && <span className="mr-2">{category.icon}</span>}
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}
