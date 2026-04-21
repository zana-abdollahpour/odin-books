"use client";

import { cn } from "@/utils/tailwind";

interface EditCategoryPageHeaderProps {
  className?: string;
}

export function EditCategoryPageHeader({ className }: EditCategoryPageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h1 className="text-3xl font-bold text-gray-900">Edit Category</h1>
      <p className="mt-2 text-gray-600">Update category details</p>
    </div>
  );
}
