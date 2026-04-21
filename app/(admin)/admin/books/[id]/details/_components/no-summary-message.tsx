import Link from "next/link";

import { cn } from "@/utils/tailwind";

interface NoSummaryMessageProps {
  bookId: string;
  className?: string;
}

export function NoSummaryMessage({ bookId, className }: NoSummaryMessageProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-yellow-200 bg-yellow-50 p-8 text-center",
        className,
      )}
    >
      <div className="mb-4 text-6xl">📝</div>
      <h3 className="mb-2 text-xl font-bold text-gray-900">
        No Summary Generated Yet
      </h3>
      <p className="mb-6 text-gray-600">
        Generate an AI summary to see the book summary and chapters here
      </p>
      <Link
        href={`/admin/books/${bookId}/edit`}
        className="inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
      >
        Go to Edit Page to Generate Summary
      </Link>
    </div>
  );
}
