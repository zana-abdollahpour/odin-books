"use client";

import { useState, useEffect, Suspense, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";

interface Book {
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
  isFavorite: boolean;
  _count: {
    reviews: number;
    favorites: number;
  };
}

interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
}

function BooksContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [books, setBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || "",
  );
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "",
  );
  const [currentPage, setCurrentPage] = useState(
    parseInt(searchParams.get("page") || "1"),
  );
  const [totalPages, setTotalPages] = useState(1);
  const [user, setUser] = useState<{
    fullName: string;
    subscriptionTier: string;
  } | null>(null);

  const fetchBooks = useCallback(
    async function fetchBooks() {
      setLoading(true);

      try {
        const params = new URLSearchParams({
          page: currentPage.toString(),
          limit: "12",
        });

        if (searchQuery) params.append("search", searchQuery);
        if (selectedCategory) params.append("category", selectedCategory);

        const response = await fetch(`/api/books?${params}`);
        if (response.ok) {
          const data = await response.json();
          //console.log("book data:", data);
          setBooks(data.books);
          setTotalPages(data.pagination.totalPages);
        }
      } catch (error) {
        console.error("Failed to fetch books data", error);
      } finally {
        setLoading(false);
      }
    },
    [currentPage, searchQuery, selectedCategory],
  );

  useEffect(() => {
    fetchUser();
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [searchQuery, selectedCategory, currentPage, fetchBooks]);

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

  async function fetchCategories() {
    try {
      const response = await fetch("/api/user/categories");
      if (response.ok) {
        const data = await response.json();
        // console.log("category data:", data);
        setCategories(data);
      }
    } catch (error) {
      console.error("Failed to fetch Categories", error);
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    updateURL();
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  const updateURL = () => {
    const params = new URLSearchParams();
    if (searchQuery) params.append("search", searchQuery);
    if (selectedCategory) params.append("category", selectedCategory);
    if (currentPage > 1) params.append("page", currentPage.toString());
    router.push(`/books?${params}`);
  };

  const handleToggleFavorite = async (bookId: number, isFavorite: boolean) => {
    if (!user) {
      toast.error("Please log in to add favorites");
      router.push("/login");
      return;
    }

    try {
      if (isFavorite) {
        await fetch(`/api/user/favorites/${bookId}`, { method: "DELETE" });
      } else {
        await fetch("/api/user/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookId }),
        });
      }
      fetchBooks();
    } catch (error) {
      console.error("Failed to toggle favorites:", error);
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
                  className="font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Browse Books
                </Link>
                <Link
                  href="/favorites"
                  className="font-medium text-gray-600 hover:text-gray-900"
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
            Browse Books
          </h1>
          <p className="text-gray-600">
            Discover 10,000+ professional book summaries
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Search books by title, author, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Search
              </button>
            </div>
          </form>

          {/* Category Filter */}
          <div>
            <p className="mb-3 text-sm font-semibold text-gray-700">
              Filter by Category:
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleCategoryChange("")}
                className={`rounded-lg px-4 py-2 font-medium transition-colors ${
                  selectedCategory === ""
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                All Categories
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id.toString())}
                  className={`rounded-lg px-4 py-2 font-medium transition-colors ${
                    selectedCategory === category.id.toString()
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  } `}
                >
                  {category.icon && (
                    <span className="mr-2">{category.icon}</span>
                  )}
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Books Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-xl text-gray-600">Loading books...</div>
          </div>
        ) : books.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
            <div className="mb-4 text-6xl">📚</div>
            <h3 className="mb-2 text-2xl font-bold text-gray-900">
              No books found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <>
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-lg"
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
                          handleToggleFavorite(book.id, book.isFavorite);
                        }}
                        className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-colors hover:bg-gray-50"
                      >
                        <span className="text-xl">
                          {" "}
                          {book.isFavorite ? "❤️" : "🤍"}{" "}
                        </span>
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
                      <h3 className="mb-1 line-clamp-2 text-lg font-bold text-gray-900 hover:text-indigo-600">
                        {book.title}
                      </h3>
                    </Link>

                    <p className="mb-2 text-sm text-gray-600">
                      by {book.author}
                    </p>

                    <p className="mb-3 line-clamp-2 text-sm text-gray-700">
                      {book.description}
                    </p>

                    <div className="flex items-center justify-between">
                      {renderStars(book.averageRating)}
                      <span className="text-xs text-gray-500">
                        {book._count.reviews} reviews
                      </span>
                    </div>

                    {user?.subscriptionTier === "FREE" && (
                      <div className="mt-3 border-t border-gray-200 pt-3">
                        <Link
                          href="/pricing"
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                        >
                          🔒 Upgrade to unlock full audio & PDF
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center space-x-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>

                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`rounded-lg px-4 py-2 font-medium ${
                      currentPage === i + 1
                        ? "bg-indigo-600 text-white"
                        : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                    } `}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function BooksPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
          <div className="text-xl text-gray-600">Loading...</div>
        </div>
      }
    >
      <BooksContent />
    </Suspense>
  );
}
