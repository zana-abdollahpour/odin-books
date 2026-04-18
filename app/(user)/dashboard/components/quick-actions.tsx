import Link from "next/link";

export function QuickActions() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Quick Actions</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link
          href="/books"
          className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-colors hover:border-indigo-500 hover:bg-indigo-50"
        >
          <div className="flex items-center">
            <span className="mr-3 text-3xl">📚</span>
            <span className="font-semibold text-gray-900">Browse Books</span>
          </div>
          <span className="text-gray-400">→</span>
        </Link>
        <Link
          href="/favorites"
          className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-colors hover:border-indigo-500 hover:bg-indigo-50"
        >
          <div className="flex items-center">
            <span className="mr-3 text-3xl">❤️</span>
            <span className="font-semibold text-gray-900">My Favorites</span>
          </div>
          <span className="text-gray-400">→</span>
        </Link>
      </div>
    </div>
  );
}
