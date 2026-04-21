"use client";

import { cn } from "@/utils/tailwind";

interface BookDetailsCardProps {
  category: string;
  publicationYear: number | null;
  isbn: string | null;
  isPublished: boolean;
  isFeatured: boolean;
  className?: string;
}

export function BookDetailsCard({
  category,
  publicationYear,
  isbn,
  isPublished,
  isFeatured,
  className,
}: BookDetailsCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-4 text-lg font-bold text-gray-900">Book Details</h2>
      <div className="space-y-3">
        <div>
          <p className="text-sm text-gray-600">Category</p>
          <p className="font-semibold text-gray-900">{category}</p>
        </div>
        {publicationYear && (
          <div>
            <p className="text-sm text-gray-600">Publication Year</p>
            <p className="font-semibold text-gray-900">{publicationYear}</p>
          </div>
        )}
        {isbn && (
          <div>
            <p className="text-sm text-gray-600">ISBN</p>
            <p className="font-semibold text-gray-900">{isbn}</p>
          </div>
        )}
        <div>
          <p className="text-sm text-gray-600">Status</p>
          <span
            className={cn(
              "inline-block rounded-full px-3 py-1 text-sm font-semibold",
              isPublished
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700",
            )}
          >
            {isPublished ? "Published" : "Draft"}
          </span>
        </div>
        <div>
          <p className="text-sm text-gray-600">Featured</p>
          <span
            className={cn(
              "inline-block rounded-full px-3 py-1 text-sm font-semibold",
              isFeatured
                ? "bg-purple-100 text-purple-700"
                : "bg-gray-100 text-gray-700",
            )}
          >
            {isFeatured ? "Yes" : "No"}
          </span>
        </div>
      </div>
    </div>
  );
}
