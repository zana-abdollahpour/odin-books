import Link from "next/link";

import { cn } from "@/utils/tailwind";

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-white">
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
        <div className="container mx-auto p-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center space-x-2 text-[1.25rem]"
            >
              <div
                className={cn(
                  "flex size-10 items-center justify-center rounded-xl shadow-lg",
                  "bg-[linear-gradient(to_right,var(--color-indigo-600),var(--color-purple-600))]",
                )}
              >
                <span className="font-bold text-white">OB</span>
              </div>
              <div>
                <span
                  className={cn(
                    "bg-clip-text font-bold text-transparent",
                    "bg-[linear-gradient(to_right,var(--color-indigo-600),var(--color-purple-600))]",
                  )}
                >
                  OdinBooks
                </span>
              </div>
            </Link>

            <div className="flex items-center space-x-6">
              <Link
                href="/login"
                className="font-medium text-gray-700 transition-colors hover:text-indigo-600"
              >
                Sign In
              </Link>

              <Link
                href="/register"
                className={cn(
                  "rounded-lg px-6 py-2.5 font-semibold text-white transition-all hover:scale-[99%] hover:shadow-lg",
                  "bg-[linear-gradient(to_right,var(--color-indigo-600),var(--color-purple-600))]",
                )}
              >
                Get Started FREE!
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
