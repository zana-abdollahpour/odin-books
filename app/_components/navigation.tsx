import Link from "next/link";

import { cn } from "@/utils/tailwind";
import { OdinBooksLogo } from "@/components/common/odin-books-logo";

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 md:p-4">
        <div className="flex items-center justify-between gap-4">
          <OdinBooksLogo className="h-8 w-auto md:h-10" />

          <div className="flex items-center gap-3 md:gap-6">
            <Link
              href="/login"
              className={cn(
                "rounded-lg px-4 py-2 text-sm transition-all hover:shadow-xs md:px-6 md:py-2.5 md:text-base",
                "bg-linear-to-r from-indigo-100 to-purple-100 font-semibold whitespace-nowrap text-gray-700",
              )}
            >
              Sign In
            </Link>

            <Link
              href="/register"
              className={cn(
                "hidden sm:block",
                "rounded-lg px-4 py-2 text-sm transition-all hover:scale-[99%] hover:shadow-lg md:px-6 md:py-2.5 md:text-base",
                "bg-linear-to-r from-indigo-600 to-purple-600 font-semibold whitespace-nowrap text-white",
              )}
            >
              Get Started FREE!
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
