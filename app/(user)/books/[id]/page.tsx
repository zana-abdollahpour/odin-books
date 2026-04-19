"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  coverImageUrl: string;
  originalPdfUrl: string | null;
  summary: {
    id: number;
    mainSummary: string | null;
    keyTakeaways: string;
    fullSummary: string | null;
    tableOfContents: string;
  } | null;
  chapters: Array<{
    id: number;
    chapterNumber: number;
    chapterTitle: string;
    chapterSummary: string;
    audioUrl: string | null;
    audioDuration: number;
  }>;
  category: {
    id: number;
    name: string;
    slug: string;
    icon: string;
  };
  reviews: Review[];
  averageRating: number;
  isFavorite: boolean;
  userSubscriptionTier: string;
  _count: {
    reviews: number;
    favorites: number;
  };
}

interface Review {
  id: number;
  rating: number;
  reviewText: string | null;
  isVerifiedPurchase: boolean;
  createdAt: string;
  user: {
    id: string;
    fullName: string;
    email: string;
  };
}

export default function BookDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [resolvedParams, setResolvedParams] = useState<{ id: string } | null>(
    null,
  );
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{
    fullName: string;
    subscriptionTier: string;
  } | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: "" });

  const fetchBook = useCallback(
    async function fetchBook() {
      if (!resolvedParams) return;
      setLoading(true);

      try {
        const response = await fetch(`/api/books/${resolvedParams.id}`);
        if (response.ok) {
          const data = await response.json();
          console.log("user details:", data);
          setBook(data);
        } else if (response.status === 404) {
          toast.error("Book not found");
          router.push("/books");
        }
      } catch (error) {
        console.error("Failed to fetch book", error);
      } finally {
        setLoading(false);
      }
    },
    [resolvedParams, router],
  );

  useEffect(() => {
    params.then((p) => setResolvedParams(p));
  }, [params]);

  useEffect(() => {
    if (resolvedParams) {
      fetchUser();
      fetchBook();
    }
  }, [fetchBook, resolvedParams]);

  async function fetchUser() {
    try {
      const response = await fetch("/api/user/profile");
      if (response.ok) {
        const data = await response.json();
        //console.log("user data:", data);
        setUser(data);
      }
    } catch (error) {
      console.error("Failed to fetch user", error);
    }
  }

  const handleToggleFavorite = async () => {
    if (!user) {
      toast.error("Please log in to add favorites");
      router.push("/login");
      return;
    }

    if (!book) return;

    try {
      if (book.isFavorite) {
        await fetch(`/api/user/favorites/${book.id}`, { method: "DELETE" });
      } else {
        await fetch("/api/user/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookId: book.id }),
        });
      }
      fetchBook();
    } catch (error) {
      console.error("Failed to toggle favorites:", error);
    }
  };

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleChapterChange = (index: number) => {
    setCurrentChapterIndex(index);
    setCurrentTime(0);
    setIsPlaying(false);

    // Reset audio when chapter changes
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.load();
    }
  };

  const handleNextChapter = () => {
    if (!book) return;
    const chapterWithAudio = book.chapters.filter((ch) => ch.audioUrl);
    if (currentChapterIndex < chapterWithAudio.length - 1) {
      handleChapterChange(currentChapterIndex + 1);
    }
  };

  const handlePreviousChapter = () => {
    if (currentChapterIndex > 0) {
      handleChapterChange(currentChapterIndex - 1);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleDownloadPDF = () => {
    if (!user) {
      toast.error("Please log in to download PDFs");
      router.push("/login");
      return;
    }
    if (user.subscriptionTier === "FREE") {
      toast.error("Please upgrade to premium to download PDFs");
      router.push("/pricing");
      return;
    }

    if (book?.originalPdfUrl) {
      window.open(book.originalPdfUrl, "_blank");
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please log in to submit a review");
      router.push("/login");
    }
    /// Validation comment length
    if (reviewData.comment.trim().length < 10) {
      toast.error("Your review must be at least 10 characters long");
      return;
    }

    if (reviewData.comment.trim().length > 1000) {
      toast.error(
        "Your review is too long. Please keep in under 1000 characters",
      );
      return;
    }

    try {
      const response = await fetch("/api/user/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookId: book?.id,
          rating: reviewData.rating,
          comment: reviewData.comment.trim(),
        }),
      });
      if (response.ok) {
        toast.success("Review Submitted! It will appear after admin approval.");
        setShowReviewForm(false);
        setReviewData({ rating: 5, comment: "" });
        fetchBook();
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to submit review");
      }
    } catch (error) {
      console.error("Failed to submit review", error);
    }
  };

  const handleSignOut = async () => {
    try {
      const response = await fetch("/api/auth/signout", {
        method: "POST",
      });
      if (response.ok) {
        window.location.href = "/";
      }
    } catch (error) {
      console.error("Sign out error", error);
    }
  };

  const renderStars = (
    rating: number,
    interactive = false,
    onRate?: (rating: number) => void,
  ) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => interactive && onRate && onRate(i + 1)}
            disabled={!interactive}
            className={`${interactive ? "cursor-pointer hover:scale-110" : ""} ${i < rating ? "text-yellow-400" : "text-gray-300"} text-2xl`}
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  if (loading || !book) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-xl">Loading Book...</div>
      </div>
    );
  }

  const chapters = book.chapters || [];
  const chaptersWithAudio = chapters.filter((ch) => ch.audioUrl);
  const currentChapter = chaptersWithAudio[currentChapterIndex];
  const isPremiumUser = user?.subscriptionTier !== "FREE";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link href="/" className="flex items-center space-x-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-r from-indigo-600 to-purple-600">
                  <span className="text-xl font-bold text-white">B</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  BookWise
                </span>
              </Link>
              <div className="hidden items-center space-x-6 md:flex">
                <Link
                  href="/dashboard"
                  className="font-medium text-gray-600 hover:text-gray-900"
                >
                  Dashboard
                </Link>
                <Link
                  href="/books"
                  className="font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Browse Books
                </Link>
                <Link
                  href="/favorites"
                  className="font-medium text-gray-600 hover:text-gray-900"
                >
                  My Favorites
                </Link>
                <Link
                  href="/pricing"
                  className="font-medium text-gray-600 hover:text-gray-900"
                >
                  Pricing
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {user ? (
                <>
                  <div className="hidden text-right md:block">
                    <p className="text-sm font-medium text-gray-900">
                      {user.fullName}
                    </p>
                    <p className="text-xs text-gray-600">
                      {user.subscriptionTier}
                    </p>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column - Book Info */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="relative mb-4 h-96 overflow-hidden rounded-xl bg-gray-100">
                {book.coverImageUrl ? (
                  <Image
                    src={book.coverImageUrl}
                    alt={book.title}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gray-400">
                    <span className="text-8xl">📖</span>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
                  {book.category.icon && (
                    <span className="mr-1">{book.category.icon}</span>
                  )}
                  {book.category.name}
                </span>
              </div>

              <h1 className="mb-2 text-2xl font-bold text-gray-900">
                {book.title}
              </h1>
              <p className="mb-4 text-lg text-gray-600">by {book.author}</p>

              <div className="mb-4 flex items-center justify-between">
                {renderStars(Math.round(book.averageRating))}
                <span className="text-sm text-gray-600">
                  {book._count.reviews} reviews
                </span>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleToggleFavorite}
                  className={`w-full rounded-lg py-3 font-semibold transition-colors ${
                    book.isFavorite
                      ? "bg-red-100 text-red-700 hover:bg-red-200"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  } `}
                >
                  {book.isFavorite
                    ? "❤️ Remove from Favorites"
                    : "🤍 Add to Favorites"}
                </button>

                <button
                  onClick={handleDownloadPDF}
                  disabled={!isPremiumUser}
                  className={`w-full rounded-lg py-3 font-semibold transition-colors ${
                    isPremiumUser
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "cursor-not-allowed bg-gray-300 text-gray-500"
                  } `}
                >
                  {isPremiumUser ? "📥 Download PDF" : "🔒 Upgrade for PDF"}
                </button>
              </div>

              {!isPremiumUser && (
                <div className="mt-4 rounded-lg border border-yellow-200 bg-yellow-50 p-4">
                  <p className="mb-2 text-sm font-medium text-yellow-800">
                    🔒 Limited Access
                  </p>
                  <p className="mb-3 text-xs text-yellow-700">
                    You can only listen to 10 seconds of audio. Upgrade to
                    premium for full access!
                  </p>
                  <Link
                    href="/pricing"
                    className="block w-full rounded-lg bg-yellow-600 py-2 text-center text-sm font-semibold text-white hover:bg-yellow-700"
                  >
                    View Plans
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Summary & Audio */}
          <div className="space-y-6 lg:col-span-2">
            {/* Description */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                About This Book
              </h2>
              <p className="leading-relaxed text-gray-700">
                {book.description}
              </p>
            </div>

            {/* Audio Player */}
            {chaptersWithAudio.length > 0 && currentChapter && (
              <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                  Audio Summary
                </h2>

                <div className="rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 p-6 text-white">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-white/80">Now Playing</p>
                      <p className="font-semibold">{book.title}</p>
                      <p className="mt-1 text-sm text-white/90">
                        Chapter {currentChapter.chapterNumber}:{" "}
                        {currentChapter.chapterTitle}
                      </p>
                    </div>
                    <button
                      onClick={handlePlayPause}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-indigo-600 transition-colors hover:bg-gray-100"
                    >
                      <span className="text-2xl">
                        {" "}
                        {isPlaying ? "⏸️" : "▶️"}
                      </span>
                    </button>
                  </div>

                  {/* Chapter Navigation */}
                  <div className="mb-4 flex items-center justify-center space-x-4">
                    <button
                      onClick={handlePreviousChapter}
                      disabled={currentChapterIndex === 0}
                      className="rounded-lg bg-white/20 px-4 py-2 transition-colors hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      ⏮️ Previous
                    </button>
                    <span className="text-sm text-white/80">
                      Chapter {currentChapterIndex + 1} of{" "}
                      {chaptersWithAudio.length}
                    </span>
                    <button
                      onClick={handleNextChapter}
                      disabled={
                        currentChapterIndex === chaptersWithAudio.length - 1
                      }
                      className="rounded-lg bg-white/20 px-4 py-2 transition-colors hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Next ⏭️
                    </button>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max={duration || 0}
                      value={currentTime}
                      onChange={handleSeek}
                      className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/30"
                    />
                    <div className="flex justify-between text-sm text-white/80">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  <audio
                    ref={audioRef}
                    src={currentChapter?.audioUrl || ""}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadMetadata}
                    onEnded={handleNextChapter}
                    key={currentChapterIndex}
                  />

                  {!isPremiumUser && (
                    <div className="mt-4 rounded-lg bg-yellow-500 p-3">
                      <p className="text-sm font-medium text-white">
                        ⚠️ Free users can only listen to 10 seconds. Upgrade for
                        full access!
                      </p>
                    </div>
                  )}
                </div>

                {/* Chapter Selection */}
                {chaptersWithAudio.length > 1 && (
                  <div className="mt-4">
                    <p className="mb-3 text-sm font-semibold text-gray-700">
                      Select Chapter:
                    </p>
                    <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                      {chaptersWithAudio.map((chapter, index) => (
                        <button
                          key={chapter.id}
                          onClick={() => handleChapterChange(index)}
                          className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                            currentChapterIndex === index
                              ? "bg-indigo-600 text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          Ch. {chapter.chapterNumber}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Chapters */}
            {chapters.length > 0 && (
              <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                <h2 className="mb-6 text-2xl font-bold text-gray-900">
                  Table of Contents
                </h2>
                <div className="space-y-4">
                  {chapters.map((chapter, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-gray-200 p-4 transition-colors hover:border-indigo-500"
                    >
                      <div className="mb-2 flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900">
                            Chapter {chapter.chapterNumber}:{" "}
                            {chapter.chapterTitle}
                          </h3>
                          {chapter.chapterSummary && (
                            <p className="mt-2 text-sm leading-relaxed text-gray-700">
                              {chapter.chapterSummary}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews Section */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Reviews</h2>
                {user && (
                  <button
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
                  >
                    Write a Review
                  </button>
                )}
              </div>

              {showReviewForm && (
                <form
                  onSubmit={handleSubmitReview}
                  className="mb-8 rounded-xl bg-gray-50 p-6"
                >
                  <div className="mb-4">
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Your Rating
                    </label>
                    {renderStars(reviewData.rating, true, (rating) =>
                      setReviewData({ ...reviewData, rating }),
                    )}
                  </div>

                  <div className="mb-4">
                    <div className="mb-2 flex items-center justify-between">
                      <label className="block text-sm font-semibold text-gray-700">
                        Your Review
                      </label>
                      <span
                        className={`text-xs ${
                          reviewData.comment.length < 10
                            ? "text-red-600"
                            : reviewData.comment.length > 1000
                              ? "text-red-600"
                              : "text-gray-500"
                        } `}
                      >
                        {reviewData.comment.length}/1000 Characters
                        {reviewData.comment.length < 10 && "(min: 10)"}
                      </span>
                    </div>
                    <textarea
                      value={reviewData.comment}
                      onChange={(e) =>
                        setReviewData({
                          ...reviewData,
                          comment: e.target.value,
                        })
                      }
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
                      className="rounded-lg bg-indigo-600 px-6 py-2 font-semibold text-white hover:bg-indigo-700"
                    >
                      Submit Review
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="rounded-lg bg-gray-200 px-6 py-2 font-semibold text-gray-700 hover:bg-gray-300"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
              {book.reviews.length === 0 ? (
                <p className="py-8 text-center text-gray-600">
                  No reviews yet. Be the first to review this book!
                </p>
              ) : (
                <div className="space-y-6">
                  {book.reviews.map((review) => (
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
                            {renderStars(review.rating)}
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
                      <p className="leading-relaxed text-gray-700">
                        {review.reviewText}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
