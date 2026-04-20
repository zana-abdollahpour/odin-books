"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import Image from "next/image";

interface Review {
  id: number;
  rating: number;
  reviewTitle: string | null;
  reviewText: string | null;
  isVerifiedPurchase: boolean;
  isApproved: boolean;
  helpfulCount: number;
  createdAt: string;
  book: {
    id: number;
    title: string;
    author: string;
    coverImageUrl: string | null;
  };
  user: {
    id: string;
    fullName: string;
    email: string;
  };
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [updating, setUpdating] = useState<number | null>(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  async function fetchReviews() {
    try {
      const response = await fetch("/api/admin/reviews");
      if (response.ok) {
        const data = await response.json();
        // console.log("review all data", data);
        setReviews(data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch reviews", error);
      setLoading(false);
    }
  }

  async function handleToggleApproval(
    reviewId: number,
    currentStatus: boolean,
  ) {
    setUpdating(reviewId);

    try {
      const response = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isApproved: !currentStatus }),
      });
      if (response.ok) {
        toast.success("Review Updated successfully!");
        fetchReviews();
      } else {
        toast.error("Failed to update review");
      }
    } catch (err) {
      console.error(err);

      toast.error("An error occurred while updating the review");
    } finally {
      setUpdating(null);
    }
  }

  async function handleDelete(reviewId: number) {
    if (!confirm("Are you sure you want to delete this review?")) {
      return;
    }
    setUpdating(reviewId);

    try {
      const response = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "DELETE",
      });
      if (response.ok) {
        toast.success("Review deleted successfully!");
        fetchReviews();
      } else {
        toast.error("Failed to deleting review");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while deleting the review");
    } finally {
      setUpdating(null);
    }
  }

  const filteredReviews = reviews.filter((review) => {
    if (filter === "all") return true;
    if (filter === "approved") return review.isApproved;
    if (filter === "pending") return !review.isApproved;
    if (filter === "verified") return review.isVerifiedPurchase;
    return true;
  });

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        ).toFixed(1)
      : 0;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Reviews</h1>
        <p className="mt-2 text-gray-600">
          Manage user book reviews and ratings
        </p>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-4 gap-6">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-1 text-sm text-gray-600">Total Reviews</div>
          <div className="text-3xl font-bold text-gray-900">
            {reviews.length}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-1 text-sm text-gray-600">Average Rating</div>
          <div className="text-3xl font-bold text-yellow-600">
            {averageRating} ★
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-1 text-sm text-gray-600">Approved</div>
          <div className="text-3xl font-bold text-green-600">
            {reviews.filter((r) => r.isApproved).length}
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-1 text-sm text-gray-600">Pending</div>
          <div className="text-3xl font-bold text-orange-600">
            {reviews.filter((r) => !r.isApproved).length}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex items-center space-x-3">
        <span className="text-sm font-medium text-gray-700">Filter:</span>
        <button
          onClick={() => setFilter("all")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            filter === "all"
              ? "bg-indigo-600 text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          } `}
        >
          All Reviews
        </button>
        <button
          onClick={() => setFilter("approved")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            filter === "approved"
              ? "bg-indigo-600 text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          } `}
        >
          Approved
        </button>
        <button
          onClick={() => setFilter("pending")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            filter === "pending"
              ? "bg-indigo-600 text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          } `}
        >
          Pending
        </button>
        <button
          onClick={() => setFilter("verified")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold ${
            filter === "verified"
              ? "bg-indigo-600 text-white"
              : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          } `}
        >
          Verified Purchase
        </button>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-12 text-center shadow-sm">
            <p className="text-gray-500">No reviews found.</p>
          </div>
        ) : (
          filteredReviews.map((review) => (
            <div
              key={review.id}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start space-x-4">
                {/* Book Cover */}
                {review.book.coverImageUrl && (
                  <Image
                    src={review.book.coverImageUrl}
                    alt={review.book.title}
                    className="h-28 w-20 rounded-lg object-cover"
                    unoptimized
                  />
                )}

                {/* Review Content */}
                <div className="flex-1">
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <Link
                        href={`/admin/books/${review.book.id}/details`}
                        className="text-lg font-bold text-gray-900 hover:text-indigo-600"
                      >
                        {review.book.title}
                      </Link>
                      <p className="text-sm text-gray-600">
                        {" "}
                        {review.book.author}
                      </p>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-xl ${
                            i < review.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          } `}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Review Title */}
                  {review.reviewTitle && (
                    <h3 className="mb-2 font-semibold text-gray-900">
                      {review.reviewTitle}
                    </h3>
                  )}

                  {/* Review Text */}
                  {review.reviewText && (
                    <p className="mb-3 text-gray-700">{review.reviewText}</p>
                  )}

                  {/* Review Meta */}
                  <div className="mb-3 flex items-center space-x-4 text-sm text-gray-600">
                    <Link
                      href={`/admin/users/${review.user.id}`}
                      className="font-medium hover:text-indigo-600"
                    >
                      {review.user.fullName}
                    </Link>
                    <span>•</span>
                    <span>
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                    {review.isVerifiedPurchase && (
                      <>
                        <span>•</span>
                        <span className="font-medium text-green-600">
                          ✓ Verified Purchase
                        </span>
                      </>
                    )}
                    <span>•</span>
                    <span> {review.helpfulCount} found helpful</span>
                  </div>

                  {/* Status Badges */}
                  <div className="mb-3 flex items-center space-x-2">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        review.isApproved
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      } `}
                    >
                      {review.isApproved ? "Approved" : "Pending Approval"}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() =>
                        handleToggleApproval(review.id, review.isApproved)
                      }
                      disabled={updating === review.id}
                      className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                        review.isApproved
                          ? "bg-orange-100 text-orange-700 disabled:opacity-50"
                          : "bg-green-100 text-green-700 hover:bg-green-200"
                      } disabled:opacity-50`}
                    >
                      {updating === review.id
                        ? "Updating..."
                        : review.isApproved
                          ? "Unapproved"
                          : "Approved"}
                    </button>
                    <button
                      onClick={() => handleDelete(review.id)}
                      disabled={updating === review.id}
                      className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-200 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
