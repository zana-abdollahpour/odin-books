"use client";

import { cn } from "@/utils/tailwind";

import type { Book } from "./dashboard-types";

interface RecentBooksProps {
  books: Book[];
  className?: string;
}

export function RecentBooks({ books, className }: RecentBooksProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white shadow-sm",
        className,
      )}
    >
      <div className="border-b border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900">Recent Books</h2>
      </div>
      <div className="p-6">
        {books.length === 0 ? (
          <p className="py-8 text-center text-gray-500">No books yet</p>
        ) : (
          <div className="space-y-4">
            {books.map((book) => (
              <div
                key={book.id}
                className="flex items-center justify-between rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{book.title}</p>
                  <p className="text-sm text-gray-600">{book.author}</p>
                </div>
                <div className="text-right">
                  <span
                    className={cn(
                      "inline-block rounded-full px-3 py-1 text-xs font-semibold",
                      book.isPublished
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700",
                    )}
                  >
                    {book.isPublished ? "PUBLISHED" : "DRAFT"}
                  </span>
                  <p className="mt-1 text-xs text-gray-500">
                    {new Date(book.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
