"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

import { LoadingSpinner } from "./_components/loading-spinner";
import { PageHeader } from "./_components/page-header";
import { CoverImage } from "./_components/cover-image";
import { BookDetailsCard } from "./_components/book-details-card";
import { GenerationStatusCard } from "./_components/generation-status-card";
import { DescriptionCard } from "./_components/description-card";
import { AISummaryCard } from "./_components/ai-summary-card";
import { ChaptersList } from "./_components/chapters-list";
import { NoSummaryMessage } from "./_components/no-summary-message";
import type { Book } from "./_components/types";

export default function BookDetailsPage() {
  const params = useParams();
  const bookId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    async function fetchBook() {
      try {
        const response = await fetch(`/api/admin/books/${bookId}/details`);
        if (response.ok) {
          const data = await response.json();
          setBook(data);
        } else {
          console.error("Failed to fetch book details");
        }
      } catch (error) {
        console.error("Error fetching book details:", error);
      } finally {
        setLoading(false);
      }
    }

    if (bookId) {
      fetchBook();
    }
  }, [bookId]);

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Book not found
  if (!book) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 text-6xl">📖</div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            Book Not Found
          </h2>
          <p className="text-gray-600">
            The book you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-4">
      <PageHeader title={book.title} author={book.author} bookId={bookId} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          <CoverImage coverImageUrl={book.coverImageUrl} title={book.title} />
          <BookDetailsCard
            category={book.category.name}
            publicationYear={book.publicationYear}
            isbn={book.isbn}
            isPublished={book.isPublished}
            isFeatured={book.isFeatured}
          />
          <GenerationStatusCard
            summaryGenerated={book.summaryGenerated}
            audioGenerated={book.audioGenerated}
          />
        </div>

        <div className="space-y-6 lg:col-span-2">
          <DescriptionCard description={book.description} />

          {book.summary && <AISummaryCard summary={book.summary.mainSummary} />}

          {book.chapters && book.chapters.length > 0 && (
            <ChaptersList chapters={book.chapters} />
          )}

          {!book.summary && <NoSummaryMessage bookId={bookId} />}
        </div>
      </div>
    </div>
  );
}
