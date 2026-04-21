import { ActionButtons } from "./action-buttons";
import { AudioIndicator } from "./audio-indicator";
import { CategoryBadge } from "./category-badge";
import { CoverImage } from "./cover-image";
import { StatusBadge } from "./stat";

interface Book {
  id: string;
  title: string;
  author: string;
  coverImageUrl: string | null;
  isPublished: boolean;
  audioGenerated: boolean;
  createdAt: Date;
  category: { name: string } | null;
  _count: { reviews: number };
}

interface BookRowProps {
  book: Book;
  onDelete?: (bookId: string) => void;
}

function BookRow({ book, onDelete }: BookRowProps) {
  return (
    <tr className="transition-colors hover:bg-gray-50">
      <td className="px-6 py-4">
        <div className="flex items-center space-x-3">
          <CoverImage coverImageUrl={book.coverImageUrl} title={book.title} />
          <div>
            <p className="font-semibold text-gray-900">{book.title}</p>
            <p className="text-sm text-gray-600">{book.author}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <CategoryBadge name={book.category?.name} />
      </td>
      <td className="px-6 py-4">
        <StatusBadge isPublished={book.isPublished} />
      </td>
      <td className="px-6 py-4">
        <AudioIndicator isGenerated={book.audioGenerated} />
      </td>
      <td className="px-6 py-4">
        <span className="font-medium text-gray-700">{book._count.reviews}</span>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">
        {new Date(book.createdAt).toLocaleDateString()}
      </td>
      <td className="px-6 py-4 text-right">
        <ActionButtons bookId={book.id} onDelete={onDelete} />
      </td>
    </tr>
  );
}

interface BooksTableProps {
  books: Book[];
  onDelete?: (bookId: string) => void;
}

export function BooksTable({ books, onDelete }: BooksTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full">
        <thead className="border-b border-gray-200 bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
              Book
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
              Category
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
              Status
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
              Audio
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
              Reviews
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-600 uppercase">
              Created
            </th>
            <th className="px-6 py-4 text-right text-xs font-semibold tracking-wider text-gray-600 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {books.map((book) => (
            <BookRow key={book.id} book={book} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
