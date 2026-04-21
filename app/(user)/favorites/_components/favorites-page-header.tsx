import { cn } from "@/utils/tailwind";

interface FavoritesPageHeaderProps {
  favoritesCount: number;
  isLoading: boolean;
  className?: string;
}

export function FavoritesPageHeader({
  favoritesCount,
  isLoading,
  className,
}: FavoritesPageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h1 className="mb-2 text-4xl font-bold text-gray-900">My Favorites</h1>
      <p className="text-gray-600">
        {isLoading
          ? "Loading..."
          : `${favoritesCount} book${favoritesCount !== 1 ? "s" : ""} saved`}
      </p>
    </div>
  );
}
