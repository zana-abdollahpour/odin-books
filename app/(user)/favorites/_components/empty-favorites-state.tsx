import Link from "next/link";
import { cn } from "@/utils/tailwind";

interface EmptyFavoritesStateProps {
  className?: string;
}

export function EmptyFavoritesState({ className }: EmptyFavoritesStateProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-gray-200 bg-white p-12 text-center",
        className,
      )}
    >
      <div className="mb-4 text-6xl">❤️</div>
      <h3 className="mb-2 text-2xl font-bold text-gray-900">
        No favorites yet
      </h3>
      <p className="mb-6 text-gray-600">
        Start adding books to your favorites to keep track of the ones you love!
      </p>
      <Link
        href="/books"
        className="inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
      >
        Browse Books
      </Link>
    </div>
  );
}
