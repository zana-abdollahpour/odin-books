import Link from "next/link";

interface ActionButtonsProps {
  bookId: string;
  onDelete?: (bookId: string) => void;
}

export function ActionButtons({ bookId, onDelete }: ActionButtonsProps) {
  const handleDelete = () => {
    if (onDelete) {
      onDelete(bookId);
    }
  };

  return (
    <div className="flex items-center justify-end space-x-2">
      <Link
        href={`/admin/books/${bookId}/details`}
        className="rounded-lg bg-blue-100 px-3 py-1.5 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-200"
      >
        View
      </Link>
      <Link
        href={`/admin/books/${bookId}/edit`}
        className="rounded-lg bg-indigo-100 px-3 py-1.5 text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-200"
      >
        Edit
      </Link>
      <button
        onClick={handleDelete}
        className="rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-200"
      >
        Delete
      </button>
    </div>
  );
}
