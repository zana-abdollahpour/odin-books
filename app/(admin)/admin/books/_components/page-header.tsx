import Link from "next/link";

interface PageHeaderProps {
  title: string;
  description: string;
  onAddNew?: () => void;
  showAddButton?: boolean;
}

export function PageHeader({
  title,
  description,
  onAddNew,
  showAddButton = true,
}: PageHeaderProps) {
  return (
    <div className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        <p className="mt-2 text-gray-600">{description}</p>
      </div>
      {showAddButton && (
        <Link
          href="/admin/books/new"
          onClick={onAddNew}
          className="transform rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
        >
          + Add New Book
        </Link>
      )}
    </div>
  );
}
