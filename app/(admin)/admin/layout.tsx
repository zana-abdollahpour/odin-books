import { redirect } from "next/navigation";
import Link from "next/link";

import { auth, signOut } from "@/lib/auth";
import { OdinBooksLogo } from "@/components/common/odin-books-logo";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <OdinBooksLogo
                href="/admin"
                text="OdinBooks Admin"
                className="mx-auto w-fit"
              />
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{session.user.name}</span>
              <Link
                href="/"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                View Site
              </Link>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/admin/login" });
                }}
              >
                <button
                  type="submit"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Sign Out
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-14.25 min-h-[calc(100vh-57px)] w-64 border-r border-gray-200 bg-white">
          <nav className="space-y-1 p-4">
            <Link
              href="/admin/dashboard"
              className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100"
            >
              <span className="text-xl">📊</span>
              <span className="font-medium">Dashboard</span>
            </Link>
            <Link
              href="/admin/books"
              className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100"
            >
              <span className="text-xl">📚</span>
              <span className="font-medium">Books</span>
            </Link>
            <Link
              href="/admin/books/new"
              className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100"
            >
              <span className="text-xl">➕</span>
              <span className="font-medium">Add New Book</span>
            </Link>
            <Link
              href="/admin/categories"
              className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100"
            >
              <span className="text-xl">🏷️</span>
              <span className="font-medium">Categories</span>
            </Link>
            <Link
              href="/admin/users"
              className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100"
            >
              <span className="text-xl">👥</span>
              <span className="font-medium">Users</span>
            </Link>
            <Link
              href="/admin/reviews"
              className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100"
            >
              <span className="text-xl">⭐</span>
              <span className="font-medium">Reviews</span>
            </Link>
            <Link
              href="/admin/subscriptions"
              className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100"
            >
              <span className="text-xl">💳</span>
              <span className="font-medium">Subscriptions</span>
            </Link>
            <Link
              href="/admin/settings"
              className="flex items-center space-x-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-100"
            >
              <span className="text-xl">⚙️</span>
              <span className="font-medium">Settings</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
