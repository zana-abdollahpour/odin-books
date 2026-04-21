"use client";

import Link from "next/link";
import { cn } from "@/utils/tailwind";

interface CategoriesPageHeaderProps {
  className?: string;
}

export function CategoriesPageHeader({ className }: CategoriesPageHeaderProps) {
  return (
    <div className={cn("mb-8 flex items-center justify-between", className)}>
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
        <p className="mt-2 text-gray-600">
          Manage book categories and organize your library
        </p>
      </div>
      <Link
        href="/admin/categories/new"
        className="rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg"
      >
        + Add New Category
      </Link>
    </div>
  );
}
