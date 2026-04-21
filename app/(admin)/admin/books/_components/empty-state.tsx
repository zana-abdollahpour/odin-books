import Link from "next/link";

interface EmptyStateProps {
  onAddNew?: () => void;
}

export function EmptyState({ onAddNew }: EmptyStateProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="p-12 text-center">
        <div className="mb-4 text-6xl">📚</div>
        <h3 className="mb-2 text-xl font-semibold text-gray-900">
          No books yet
        </h3>
        <p className="mb-6 text-gray-600">
          Get started by adding your first book
        </p>
        <Link
          href="/admin/books/new"
          onClick={onAddNew}
          className="inline-block transform rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
        >
          + Add New Book
        </Link>
      </div>
    </div>
  );
}
