import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/admin/login");
  }

  // Fetch data from database
  const [
    totalBooks,
    totalUsers,
    totalCategories,
    paidSubscriptions,
    recentUsers,
    recentBooks,
  ] = await Promise.all([
    prisma.book.count(),
    prisma.user.count(),
    prisma.category.count(),
    prisma.user.count({
      where: {
        subscriptionTier: {
          in: ["MONTHLY", "YEARLY", "LIFETIME"],
        },
      },
    }),
    prisma.user.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        fullName: true,
        email: true,
        subscriptionTier: true,
        createdAt: true,
      },
    }),
    prisma.book.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        author: true,
        isPublished: true,
        createdAt: true,
      },
    }),
  ]);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Welcome back, {session.user.name || "Admin"}
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Books */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Books</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {totalBooks}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100">
              <span className="text-2xl">📚</span>
            </div>
          </div>
        </div>

        {/* Total Users */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {totalUsers}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
              <span className="text-2xl">👥</span>
            </div>
          </div>
        </div>

        {/* Paid Subscriptions */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Paid Subscribers
              </p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {paidSubscriptions}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
              <span className="text-2xl">💎</span>
            </div>
          </div>
        </div>

        {/* Total Categories */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Categories</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {totalCategories}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-pink-100">
              <span className="text-2xl">🏷️</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Users */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Users</h2>
          </div>
          <div className="p-6">
            {recentUsers.length === 0 ? (
              <p className="py-8 text-center text-gray-500">No users yet</p>
            ) : (
              <div className="space-y-4">
                {recentUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">
                        {user.fullName || "No Name"}
                      </p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          user.subscriptionTier === "LIFETIME"
                            ? "bg-purple-100 text-purple-700"
                            : user.subscriptionTier === "YEARLY"
                              ? "bg-indigo-100 text-indigo-700"
                              : user.subscriptionTier === "MONTHLY"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {user.subscriptionTier}
                      </span>
                      <p className="mt-1 text-xs text-gray-500">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Books */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Books</h2>
          </div>
          <div className="p-6">
            {recentBooks.length === 0 ? (
              <p className="py-8 text-center text-gray-500">No books yet</p>
            ) : (
              <div className="space-y-4">
                {recentBooks.map((book) => (
                  <div
                    key={book.id}
                    className="flex items-center justify-between rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">
                        {book.title}
                      </p>
                      <p className="text-sm text-gray-600">{book.author}</p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          book.isPublished
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        } `}
                      >
                        {book.isPublished ? "PUBLISHED" : "DRAFT"}
                      </span>
                      <p className="mt-1 text-xs text-gray-500">
                        {new Date(book.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 p-8 text-white">
        <h2 className="mb-4 text-2xl font-bold">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <a
            href="/admin/books/new"
            className="flex items-center space-x-3 rounded-lg bg-white/10 p-4 backdrop-blur-sm transition-all hover:bg-white/20"
          >
            <span className="text-2xl">➕</span>
            <span className="font-semibold">Add New Book</span>
          </a>
          <a
            href="/admin/books"
            className="flex items-center space-x-3 rounded-lg bg-white/10 p-4 backdrop-blur-sm transition-all hover:bg-white/20"
          >
            <span className="text-2xl">📖</span>
            <span className="font-semibold">Manage Books</span>
          </a>
          <a
            href="/admin/users"
            className="flex items-center space-x-3 rounded-lg bg-white/10 p-4 backdrop-blur-sm transition-all hover:bg-white/20"
          >
            <span className="text-2xl">👤</span>
            <span className="font-semibold">Manage Users</span>
          </a>
        </div>
      </div>
    </div>
  );
}
