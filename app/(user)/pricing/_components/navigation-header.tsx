"use client";

import Link from "next/link";
import { cn } from "@/utils/tailwind";

import { OdinBooksLogo } from "@/components/common/odin-books-logo";

import type { User } from "./pricing-types";

interface NavigationHeaderProps {
  user: User | null;
  isLoading: boolean;
  onSignOut: () => void;
  className?: string;
}

export function NavigationHeader({
  user,
  isLoading,
  onSignOut,
  className,
}: NavigationHeaderProps) {
  return (
    <nav
      className={cn(
        "sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-8">
            <OdinBooksLogo className="flex items-center space-x-2" />
            <div className="hidden items-center space-x-6 md:flex">
              <Link
                href="/dashboard"
                className="font-medium text-gray-600 transition-colors hover:text-gray-900"
              >
                Dashboard
              </Link>
              <Link
                href="/books"
                className="font-medium text-gray-600 transition-colors hover:text-indigo-700"
              >
                Browse Books
              </Link>
              <Link
                href="/favorites"
                className="font-medium text-gray-600 transition-colors hover:text-gray-900"
              >
                My Favorites
              </Link>
              <Link
                href="/pricing"
                className="font-medium text-indigo-600 transition-colors hover:text-gray-900"
              >
                Pricing
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {isLoading ? (
              <div className="text-sm text-gray-600">Loading...</div>
            ) : user ? (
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
                  onClick={onSignOut}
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
  );
}
