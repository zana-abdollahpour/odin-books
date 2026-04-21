// app/books/[id]/page.tsx
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";

import toast from "react-hot-toast";

import { LoadingSpinner } from "./_components/loading-spinner";
import { NavigationHeader } from "./_components/navigation-header";
import { LeftColumn } from "./_components/left-column";
import { BookDescription } from "./_components/book-description";
import { AudioPlayer } from "./_components/audio-player";
import { ChaptersList } from "./_components/chapters-list";
import { ReviewsSection } from "./_components/reviews-section";

import type {
  Book,
  User,
  ReviewFormData,
} from "./_components/book-details-types";

interface BookDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function BookDetailsPage({ params }: BookDetailsPageProps) {
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement>(null);

  const [resolvedParams, setResolvedParams] = useState<{ id: string } | null>(
    null,
  );
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);

  const fetchBook = useCallback(async () => {
    if (!resolvedParams) return;
    setLoading(true);

    try {
      const response = await fetch(`/api/books/${resolvedParams.id}`);
      if (response.ok) {
        const data = await response.json();
        setBook(data);
      } else if (response.status === 404) {
        toast.error("Book not found");
        router.push("/books");
      }
    } catch (error) {
      console.error("Failed to fetch book", error);
      toast.error("Failed to load book");
    } finally {
      setLoading(false);
    }
  }, [resolvedParams, router]);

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
      toast.error("Failed to update favorites");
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

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.load();
    }
  };

  const handleNextChapter = () => {
    if (!book) return;
    const chaptersWithAudio = book.chapters.filter((ch) => ch.audioUrl);
    if (currentChapterIndex < chaptersWithAudio.length - 1) {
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

  const handleSeek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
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

  const handleSubmitReview = async (reviewData: ReviewFormData) => {
    if (!user) {
      toast.error("Please log in to submit a review");
      router.push("/login");
      return;
    }

    if (reviewData.comment.trim().length < 10) {
      toast.error("Your review must be at least 10 characters long");
      return;
    }

    if (reviewData.comment.trim().length > 1000) {
      toast.error(
        "Your review is too long. Please keep it under 1000 characters",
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
        toast.success("Review submitted! It will appear after admin approval.");
        fetchBook();
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to submit review");
      }
    } catch (error) {
      console.error("Failed to submit review", error);
      toast.error("Failed to submit review");
    }
  };

  const handleSignOut = async () => {
    try {
      const response = await fetch("/api/auth/signout", { method: "POST" });
      if (response.ok) {
        window.location.href = "/";
      }
    } catch (error) {
      console.error("Sign out error", error);
    }
  };

  if (loading || !book) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const chaptersWithAudio = book.chapters.filter((ch) => ch.audioUrl);
  const isPremiumUser = user?.subscriptionTier !== "FREE";

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader user={user} onSignOut={handleSignOut} />

      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <LeftColumn
            coverImageUrl={book.coverImageUrl}
            title={book.title}
            categoryIcon={book.category.icon}
            categoryName={book.category.name}
            author={book.author}
            averageRating={book.averageRating}
            reviewsCount={book._count.reviews}
            isFavorite={book.isFavorite}
            isPremiumUser={isPremiumUser}
            onToggleFavorite={handleToggleFavorite}
            onDownloadPDF={handleDownloadPDF}
          />

          <div className="space-y-6 lg:col-span-2">
            <BookDescription description={book.description} />

            {chaptersWithAudio.length > 0 && (
              <AudioPlayer
                chapters={chaptersWithAudio}
                currentChapterIndex={currentChapterIndex}
                isPremiumUser={isPremiumUser}
                onPlayPause={handlePlayPause}
                onChapterChange={handleChapterChange}
                onNextChapter={handleNextChapter}
                onPreviousChapter={handlePreviousChapter}
                onSeek={handleSeek}
                isPlaying={isPlaying}
                currentTime={currentTime}
                duration={duration}
              />
            )}

            <audio
              ref={audioRef}
              src={chaptersWithAudio[currentChapterIndex]?.audioUrl || ""}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadMetadata}
              onEnded={handleNextChapter}
              key={currentChapterIndex}
            />

            <ChaptersList chapters={book.chapters} />

            <ReviewsSection
              reviews={book.reviews}
              user={user}
              onSubmitReview={handleSubmitReview}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
