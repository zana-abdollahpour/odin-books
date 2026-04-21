"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/tailwind";

import { CategoryBadge } from "./category-badge";
import { StarRating } from "./star-rating";

import type { Favorite } from "./favorites-types";

interface FavoriteCardProps {
  favorite: Favorite;
  onRemove: (bookId: number) => void;
  className?: string;
}

export function FavoriteCard({
  favorite,
  onRemove,
  className,
}: FavoriteCardProps) {
  const handleRemoveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onRemove(favorite.bookId);
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-lg",
        className,
      )}
    >
      <Link href={`/books/${favorite.book.id}`}>
        <div className="relative h-64 bg-gray-100">
          {favorite.book.coverImageUrl ? (
            <Image
              src={favorite.book.coverImageUrl}
              alt={favorite.book.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              <span className="text-6xl">📖</span>
            </div>
          )}
          <button
            onClick={handleRemoveClick}
            className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-colors hover:bg-gray-50"
          >
            <span className="text-xl">❤️</span>
          </button>
        </div>
      </Link>

      <div className="p-4">
        <div className="mb-2">
          <CategoryBadge
            icon={favorite.book.category.icon}
            name={favorite.book.category.name}
          />
        </div>

        <Link href={`/books/${favorite.book.id}`}>
          <h3 className="mb-1 line-clamp-2 text-lg font-bold text-gray-900 transition-colors hover:text-indigo-600">
            {favorite.book.title}
          </h3>
        </Link>

        <p className="mb-2 text-sm text-gray-600">by {favorite.book.author}</p>

        <p className="mb-3 line-clamp-2 text-sm text-gray-700">
          {favorite.book.description}
        </p>

        <div className="mb-3 flex items-center justify-between">
          <StarRating rating={favorite.book.averageRating} />
          <span className="text-xs text-gray-500">
            {favorite.book._count.reviews} reviews
          </span>
        </div>

        <Link
          href={`/books/${favorite.book.id}`}
          className="block w-full rounded-lg bg-indigo-600 py-2 text-center font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          Read Summary
        </Link>
      </div>
    </div>
  );
}
