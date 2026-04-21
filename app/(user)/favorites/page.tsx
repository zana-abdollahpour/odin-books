// app/favorites/page.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

import toast from "react-hot-toast";

import { LoadingSpinner } from "./_components/loading-spinner";
import { NavigationHeader } from "./_components/navigation-header";
import { FavoritesPageHeader } from "./_components/favorites-page-header";
import { FavoritesGrid } from "./_components/favorites-grid";
import { EmptyFavoritesState } from "./_components/empty-favorites-state";

import type { Favorite, User } from "./_components/favorites-types";

export default function FavoritesPage() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  const fetchFavorites = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/user/favorites");
      if (response.ok) {
        const data = await response.json();
        setFavorites(data);
      } else if (response.status === 401) {
        router.push("/login");
      }
    } catch (error) {
      console.error("Failed to fetch favorites", error);
      toast.error("Failed to load favorites");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchUser();
    fetchFavorites();
  }, [fetchFavorites]);

  async function fetchUser() {
    try {
      const response = await fetch("/api/user/profile");
      if (response.ok) {
        const data = await response.json();
        setUser(data);
      }
    } catch (error) {
      console.error("Failed to fetch user", error);
    }
  }

  const handleRemoveFavorite = async (bookId: number) => {
    if (!confirm("Remove this book from your favorites?")) {
      return;
    }

    try {
      const response = await fetch(`/api/user/favorites/${bookId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setFavorites(favorites.filter((fav) => fav.bookId !== bookId));
        toast.success("Removed from favorites");
      } else {
        toast.error("Failed to remove from favorites");
      }
    } catch (error) {
      console.error("Failed to remove favorite", error);
      toast.error("Failed to remove from favorites");
    }
  };

  const handleSignOut = async () => {
    try {
      const response = await fetch("/api/auth/signout", { method: "POST" });
      if (response.ok) {
        window.location.href = "/";
      }
    } catch (error) {
      console.error("Sign out error", error);
    }
  };

  if (loading && favorites.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavigationHeader user={user} onSignOut={handleSignOut} />
        <div className="flex items-center justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader user={user} onSignOut={handleSignOut} />

      <div className="mx-auto max-w-7xl px-4 py-12">
        <FavoritesPageHeader
          favoritesCount={favorites.length}
          isLoading={loading}
        />

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : favorites.length === 0 ? (
          <EmptyFavoritesState />
        ) : (
          <FavoritesGrid
            favorites={favorites}
            onRemove={handleRemoveFavorite}
          />
        )}
      </div>
    </div>
  );
}
