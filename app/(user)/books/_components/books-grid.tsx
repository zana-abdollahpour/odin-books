import { cn } from "@/utils/tailwind";

import { BookCard } from "./book-card";

import type { Book } from "./browse-books-types";

interface BooksGridProps {
  books: Book[];
  subscriptionTier: string | undefined;
  onToggleFavorite: (bookId: number, isFavorite: boolean) => void;
  className?: string;
}

export function BooksGrid({
  books,
  subscriptionTier,
  onToggleFavorite,
  className,
}: BooksGridProps) {
  return (
    <div
      className={cn(
        "mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        className,
      )}
    >
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          subscriptionTier={subscriptionTier}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
