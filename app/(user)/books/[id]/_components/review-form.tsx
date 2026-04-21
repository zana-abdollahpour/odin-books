"use client";

import { cn } from "@/utils/tailwind";

import { StarRating } from "./star-rating";

import type { ReviewFormData } from "./book-details-types";

interface ReviewFormProps {
  reviewData: ReviewFormData;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  onRatingChange: (rating: number) => void;
  onCommentChange: (comment: string) => void;
  className?: string;
}

export function ReviewForm({
  reviewData,
  onSubmit,
  onCancel,
  onRatingChange,
  onCommentChange,
  className,
}: ReviewFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className={cn("mb-8 rounded-xl bg-gray-50 p-6", className)}
    >
      <div className="mb-4">
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Your Rating
        </label>
        <StarRating
          rating={reviewData.rating}
          interactive
          onRate={onRatingChange}
          size="lg"
        />
      </div>

      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <label className="block text-sm font-semibold text-gray-700">
            Your Review
          </label>
          <span
            className={cn(
              "text-xs",
              reviewData.comment.length < 10
                ? "text-red-600"
                : reviewData.comment.length > 1000
                  ? "text-red-600"
                  : "text-gray-500",
            )}
          >
            {reviewData.comment.length}/1000 Characters
            {reviewData.comment.length < 10 && " (min: 10)"}
          </span>
        </div>
        <textarea
          value={reviewData.comment}
          onChange={(e) => onCommentChange(e.target.value)}
          required
          rows={4}
          maxLength={1000}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          placeholder="Share your thoughts about this book (minimum 10 characters)..."
        />
      </div>

      <div className="flex space-x-3">
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          Submit Review
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg bg-gray-200 px-6 py-2 font-semibold text-gray-700 transition-colors hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
