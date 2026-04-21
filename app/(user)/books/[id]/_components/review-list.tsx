import { cn } from "@/utils/tailwind";

import { StarRating } from "./star-rating";

import type { Review } from "./book-details-types";

interface ReviewListProps {
  reviews: Review[];
  className?: string;
}

export function ReviewList({ reviews, className }: ReviewListProps) {
  if (reviews.length === 0) {
    return (
      <p className="py-8 text-center text-gray-600">
        No reviews yet. Be the first to review this book!
      </p>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {reviews.map((review) => (
        <div
          key={review.id}
          className="border-b border-gray-200 pb-6 last:border-0"
        >
          <div className="mb-2 flex items-start justify-between">
            <div>
              <p className="font-semibold text-gray-900">
                {review.user.fullName}
              </p>
              <div className="mt-1 flex items-center space-x-2">
                <StarRating rating={review.rating} size="sm" />
                {review.isVerifiedPurchase && (
                  <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                    ✓ Verified Purchase
                  </span>
                )}
              </div>
            </div>
            <span className="text-sm text-gray-500">
              {new Date(review.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="leading-relaxed text-gray-700">{review.reviewText}</p>
        </div>
      ))}
    </div>
  );
}
