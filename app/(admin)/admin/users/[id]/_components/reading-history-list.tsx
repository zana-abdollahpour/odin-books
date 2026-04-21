import Link from "next/link";
import { cn } from "@/utils/tailwind";

interface ReadingHistory {
  id: number;
  completionPercentage: number;
  book: {
    id: number;
    title: string;
    author: string;
    coverImageUrl: string | null;
  };
}

interface ReadingHistoryListProps {
  readingHistory: ReadingHistory[];
  className?: string;
}

export function ReadingHistoryList({
  readingHistory,
  className,
}: ReadingHistoryListProps) {
  if (!readingHistory || readingHistory.length === 0) return null;

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h3 className="mb-4 text-lg font-bold text-gray-900">Reading History</h3>
      <div className="space-y-3">
        {readingHistory.map((history) => (
          <div
            key={history.id}
            className="flex items-center space-x-3 rounded-lg border border-gray-200 p-3"
          >
            {history.book.coverImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={history.book.coverImageUrl}
                alt={history.book.title}
                className="h-16 w-12 rounded object-cover"
              />
            )}
            <div className="flex-1">
              <Link
                href={`/admin/books/${history.book.id}/details`}
                className="font-semibold text-gray-900 transition-colors hover:text-indigo-600"
              >
                {history.book.title}
              </Link>
              <p className="text-sm text-gray-600">{history.book.author}</p>
              <div className="mt-1 flex items-center space-x-3">
                <div className="h-2 flex-1 rounded-full bg-gray-200">
                  <div
                    className="h-2 rounded-full bg-indigo-600"
                    style={{ width: `${history.completionPercentage}%` }}
                  />
                </div>
                <span className="text-xs text-gray-600">
                  {history.completionPercentage}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
