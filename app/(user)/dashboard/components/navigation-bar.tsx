import Link from "next/link";

import { User } from "../types";

interface NavigationBarProps {
  user: User;
}

export function NavigationBar({ user }: NavigationBarProps) {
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

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-r from-indigo-600 to-purple-600">
                <span className="text-xl font-bold text-white">B</span>
              </div>
              <span className="text-xl font-bold text-gray-900">BookWise</span>
            </Link>
            <div className="hidden items-center space-x-6 md:flex">
              <Link
                href="/dashboard"
                className="font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Dashboard
              </Link>
              <Link
                href="/books"
                className="font-medium text-gray-600 hover:text-gray-900"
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
            <div className="hidden text-right md:block">
              <p className="text-sm font-medium text-gray-900">
                {user.fullName}
              </p>
              <p className="text-xs text-gray-600">{user.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
