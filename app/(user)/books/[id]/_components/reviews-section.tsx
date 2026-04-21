"use client";

import { useState } from "react";
import { cn } from "@/utils/tailwind";

import { ReviewForm } from "./review-form";
import { ReviewList } from "./review-list";

import type { Review, ReviewFormData, User } from "./book-details-types";

interface ReviewsSectionProps {
  reviews: Review[];
  user: User | null;
  onSubmitReview: (reviewData: ReviewFormData) => Promise<void>;
  className?: string;
}

export function ReviewsSection({
  reviews,
  user,
  onSubmitReview,
  className,
}: ReviewsSectionProps) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewData, setReviewData] = useState<ReviewFormData>({
    rating: 5,
    comment: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmitReview(reviewData);
    setShowReviewForm(false);
    setReviewData({ rating: 5, comment: "" });
  };

  return (
    <div
      className={cn(
        "rounded-2xl border border-gray-200 bg-white p-8 shadow-sm",
        className,
      )}
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Reviews</h2>
        {user && (
          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Write a Review
          </button>
        )}
      </div>

      {showReviewForm && (
        <ReviewForm
          reviewData={reviewData}
          onSubmit={handleSubmit}
          onCancel={() => setShowReviewForm(false)}
          onRatingChange={(rating) => setReviewData({ ...reviewData, rating })}
          onCommentChange={(comment) =>
            setReviewData({ ...reviewData, comment })
          }
        />
      )}

      <ReviewList reviews={reviews} />
    </div>
  );
}
