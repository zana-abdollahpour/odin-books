"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/tailwind";

import { StarRating } from "./star-rating";

import type { Book } from "./browse-books-types";

interface BookCardProps {
  book: Book;
  subscriptionTier: string | undefined;
  onToggleFavorite: (bookId: number, isFavorite: boolean) => void;
  className?: string;
}

export function BookCard({
  book,
  subscriptionTier,
  onToggleFavorite,
  className,
}: BookCardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-lg",
        className,
      )}
    >
      <Link href={`/books/${book.id}`}>
        <div className="relative h-64 bg-gray-100">
          {book.coverImageUrl ? (
            <Image
              src={book.coverImageUrl}
              alt={book.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              <span className="text-6xl">📖</span>
            </div>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggleFavorite(book.id, book.isFavorite);
            }}
            className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-colors hover:bg-gray-50"
          >
            <span className="text-xl">{book.isFavorite ? "❤️" : "🤍"}</span>
          </button>
        </div>
      </Link>

      <div className="p-4">
        <div className="mb-2">
          <span className="inline-flex items-center rounded-full bg-indigo-100 px-2 py-1 text-xs font-semibold text-indigo-700">
            {book.category.icon && (
              <span className="mr-1">{book.category.icon}</span>
            )}
            {book.category.name}
          </span>
        </div>

        <Link href={`/books/${book.id}`}>
          <h3 className="mb-1 line-clamp-2 text-lg font-bold text-gray-900 transition-colors hover:text-indigo-600">
            {book.title}
          </h3>
        </Link>

        <p className="mb-2 text-sm text-gray-600">by {book.author}</p>

        <p className="mb-3 line-clamp-2 text-sm text-gray-700">
          {book.description}
        </p>

        <div className="flex items-center justify-between">
          <StarRating rating={book.averageRating} />
          <span className="text-xs text-gray-500">
            {book._count.reviews} reviews
          </span>
        </div>

        {subscriptionTier === "FREE" && (
          <div className="mt-3 border-t border-gray-200 pt-3">
            <Link
              href="/pricing"
              className="text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
            >
              🔒 Upgrade to unlock full audio & PDF
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
