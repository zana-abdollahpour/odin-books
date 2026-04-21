import { cn } from "@/utils/tailwind";

import { FavoriteCard } from "./favorite-card";

import type { Favorite } from "./favorites-types";

interface FavoritesGridProps {
  favorites: Favorite[];
  onRemove: (bookId: number) => void;
  className?: string;
}

export function FavoritesGrid({
  favorites,
  onRemove,
  className,
}: FavoritesGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        className,
      )}
    >
      {favorites.map((favorite) => (
        <FavoriteCard
          key={favorite.id}
          favorite={favorite}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}
