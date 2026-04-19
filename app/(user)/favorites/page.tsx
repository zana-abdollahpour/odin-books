"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";

interface Favorite {
  id: number;
  bookId: number;
  createdAt: string;
  book: {
    id: number;
    title: string;
    author: string;
    description: string;
    coverImageUrl: string;
    category: {
      id: number;
      name: string;
      slug: string;
      icon: string;
    };
    averageRating: number;
    _count: {
      reviews: number;
      favorites: number;
    };
  };
}

export default function FavoritesPage() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{
    fullName: string;
    subscriptionTier: string;
  } | null>(null);

  const fetchFavorites = useCallback(
    async function fetchFavorites() {
      setLoading(true);
      try {
        const response = await fetch("/api/user/favorites");
        if (response.ok) {
          const data = await response.json();
          console.log("favorites data:", data);
          setFavorites(data);
        } else if (response.status === 401) {
          router.push("/login");
        }
      } catch (error) {
        console.error("Failed to fetch favorites", error);
      } finally {
        setLoading(false);
      }
    },
    [router],
  );

  useEffect(() => {
    fetchUser();
    fetchFavorites();
  }, [fetchFavorites]);

  async function fetchUser() {
    try {
      const response = await fetch("/api/user/profile");
      if (response.ok) {
        const data = await response.json();
        // console.log("user data:", data);
        setUser(data);
      }
    } catch (error) {
      console.error("Failed to fetch user", error);
    }
  }

  const handleRemoveFavorite = async (bookId: number) => {
    if (!confirm("Remove this book form your favorites?")) {
      return;
    }

    try {
      const response = await fetch(`/api/user/favorites/${bookId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setFavorites(favorites.filter((fav) => fav.bookId !== bookId));
        toast.success("Remove from favorites");
      } else {
        toast.error("Failed to remove favorites");
      }
    } catch (error) {
      console.error("Failed to remove favorites", error);
    }
  };

  const handleSignOut = async () => {
    try {
      const response = await fetch("/api/auth/signout", {
        method: "POST",
      });
      if (response.ok) {
        window.location.href = "/";
      }
    } catch (error) {
      console.error("Sign out error", error);
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={
              i < Math.round(rating) ? "text-yellow-400" : "text-gray-300"
            }
          >
            ★
          </span>
        ))}
        <span className="ml-2 text-sm text-gray-600">
          ({rating.toFixed(1)})
        </span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link href="/" className="flex items-center space-x-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-r from-indigo-600 to-purple-600">
                  <span className="text-xl font-bold text-white">B</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  BookWise
                </span>
              </Link>
              <div className="hidden items-center space-x-6 md:flex">
                <Link
                  href="/dashboard"
                  className="font-medium text-gray-600 hover:text-gray-900"
                >
                  Dashboard
                </Link>
                <Link
                  href="/books"
                  className="font-semibold text-gray-600 hover:text-indigo-700"
                >
                  Browse Books
                </Link>
                <Link
                  href="/favorites"
                  className="font-medium text-indigo-600 hover:text-gray-900"
                >
                  My Favorites
                </Link>
                <Link
                  href="/pricing"
                  className="font-medium text-gray-600 hover:text-gray-900"
                >
                  Pricing
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <div className="hidden text-right md:block">
                    <p className="text-sm font-medium text-gray-900">
                      {user.fullName}
                    </p>
                    <p className="text-xs text-gray-600">
                      {user.subscriptionTier}
                    </p>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">
            My Favorites
          </h1>
          <p className="text-gray-600">
            {loading
              ? "Loading.."
              : `${favorites.length} book${favorites.length !== 1 ? "s" : ""} saved `}
          </p>
        </div>

        {/* Favorites Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-xl text-gray-600">
              Loading your favorites...
            </div>
          </div>
        ) : favorites.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
            <div className="mb-4 text-6xl">❤️</div>
            <h3 className="mb-2 text-2xl font-bold text-gray-900">
              No favorites yet
            </h3>
            <p className="mb-6 text-gray-600">
              Start adding books to your favorites to keep track of the ones you
              love!
            </p>
            <Link
              href="/books"
              className="inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Browse Books
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.map((favorite) => (
              <div
                key={favorite.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-lg"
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
                      onClick={(e) => {
                        e.preventDefault();
                        handleRemoveFavorite(favorite.bookId);
                      }}
                      className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-colors hover:bg-gray-50"
                    >
                      <span className="text-xl">❤️</span>
                    </button>
                  </div>
                </Link>

                <div className="p-4">
                  <div className="mb-2">
                    <span className="inline-flex items-center rounded-full bg-indigo-100 px-2 py-1 text-xs font-semibold text-indigo-700">
                      {favorite.book.category.icon && (
                        <span className="mr-1">
                          {favorite.book.category.icon}
                        </span>
                      )}
                      {favorite.book.category.name}
                    </span>
                  </div>

                  <Link href={`/books/id`}>
                    <h3 className="mb-1 line-clamp-2 text-lg font-bold text-gray-900 hover:text-indigo-600">
                      {favorite.book.title}
                    </h3>
                  </Link>

                  <p className="mb-2 text-sm text-gray-600">
                    by {favorite.book.author}
                  </p>

                  <p className="mb-3 line-clamp-2 text-sm text-gray-700">
                    {favorite.book.description}
                  </p>

                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {renderStars(favorite.book.averageRating)}
                      <span className="text-xs text-gray-500">
                        {favorite.book._count.reviews} reviews
                      </span>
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
