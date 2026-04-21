import Link from "next/link";
import { cn } from "@/utils/tailwind";

interface Favorite {
  id: number;
  book: {
    id: number;
    title: string;
    author: string;
    coverImageUrl: string | null;
  };
}

interface FavoritesListProps {
  favorites: Favorite[];
  className?: string;
}

export function FavoritesList({ favorites, className }: FavoritesListProps) {
  if (!favorites || favorites.length === 0) return null;

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h3 className="mb-4 text-lg font-bold text-gray-900">Recent Favorites</h3>
      <div className="space-y-3">
        {favorites.map((fav) => (
          <div
            key={fav.id}
            className="flex items-center space-x-3 rounded-lg border border-gray-200 p-3"
          >
            {fav.book.coverImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={fav.book.coverImageUrl}
                alt={fav.book.title}
                className="h-16 w-12 rounded object-cover"
              />
            )}
            <div className="flex-1">
              <Link
                href={`/admin/books/${fav.book.id}/details`}
                className="font-semibold text-gray-900 transition-colors hover:text-indigo-600"
              >
                {fav.book.title}
              </Link>
              <p className="text-sm text-gray-600">{fav.book.author}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
