"use client";

import { cn } from "@/utils/tailwind";

interface NewCategoryPageHeaderProps {
  className?: string;
}

export function NewCategoryPageHeader({
  className,
}: NewCategoryPageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h1 className="text-3xl font-bold text-gray-900">Add New Category</h1>
      <p className="mt-2 text-gray-600">Create a new book category</p>
    </div>
  );
}
