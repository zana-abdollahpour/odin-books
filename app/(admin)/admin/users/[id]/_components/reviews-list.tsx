import Link from "next/link";
import { cn } from "@/utils/tailwind";

interface Review {
  id: number;
  rating: number;
  reviewTitle: string | null;
  reviewText: string | null;
  createdAt: string;
  book: {
    id: number;
    title: string;
    author: string;
  };
}

interface ReviewsListProps {
  reviews: Review[];
  className?: string;
}

export function ReviewsList({ reviews, className }: ReviewsListProps) {
  if (!reviews || reviews.length === 0) return null;

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h3 className="mb-4 text-lg font-bold text-gray-900">Recent Reviews</h3>
      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="rounded-lg border border-gray-200 p-4"
          >
            <div className="mb-2 flex items-start justify-between">
              <div>
                <Link
                  href={`/admin/books/${review.book.id}/details`}
                  className="font-semibold text-gray-900 transition-colors hover:text-indigo-600"
                >
                  {review.book.title}
                </Link>
                <p className="text-sm text-gray-600">{review.book.author}</p>
              </div>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < review.rating ? "text-yellow-400" : "text-gray-300"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
            {review.reviewTitle && (
              <h4 className="mb-1 font-semibold text-gray-900">
                {review.reviewTitle}
              </h4>
            )}
            {review.reviewText && (
              <p className="text-sm text-gray-700">{review.reviewText}</p>
            )}
            <p className="mt-2 text-xs text-gray-500">
              {new Date(review.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
