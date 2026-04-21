"use client";

import Link from "next/link";
import { cn } from "@/utils/tailwind";

interface PageHeaderProps {
  title: string;
  author: string;
  bookId: string;
  className?: string;
}

export function PageHeader({
  title,
  author,
  bookId,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("mb-8 flex items-center justify-between", className)}>
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        <p className="mt-2 text-gray-600">by {author}</p>
      </div>
      <div className="flex space-x-3">
        <Link
          href={`/admin/books/${bookId}/edit`}
          className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          ✏️ Edit Book
        </Link>
        <Link
          href="/admin/books"
          className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
        >
          ← Back to Books
        </Link>
      </div>
    </div>
  );
}
