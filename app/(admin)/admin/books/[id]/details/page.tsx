"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

interface Chapter {
  id: number;
  chapterNumber: number;
  chapterTitle: string;
  chapterSummary: string;
  audioUrl: string | null;
  audioDuration: number;
}

interface Summary {
  mainSummary: string;
  tableOfContents: unknown;
}

interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  publicationYear: number | null;
  isbn: string | null;
  coverImageUrl: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  summaryGenerated: boolean;
  audioGenerated: boolean;
  category: {
    name: string;
  };
  summary: Summary | null;
  chapters: Chapter[];
}

export default function BookDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const bookId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [book, setBook] = useState<Book | null>(null);
  const [currentAudio, setCurrentAudio] = useState<number | null>(null);

  useEffect(() => {
    async function fetchBook() {
      try {
        const response = await fetch(`/api/admin/books/${bookId}/details`);
        if (response.ok) {
          const data = await response.json();
          //console.log("book data:", data);
          setBook(data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch book details", error);
        setLoading(false);
      }
    }
    fetchBook();
  }, [bookId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-xl">Book not found</div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
          <p className="mt-2 text-gray-600">by {book.author}</p>
        </div>
        <div className="flex space-x-3">
          <Link
            href={`/admin/books/${bookId}/edit`}
            className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            ✏️ Edit Book
          </Link>
          <button
            onClick={() => router.push("/admin/books")}
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
          >
            ← Back to Books
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Book Info */}
        <div className="col-span-1 space-y-6">
          {/* Cover Image */}
          {book.coverImageUrl && (
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <Image
                src={book.coverImageUrl}
                alt={book.title}
                className="w-full rounded-lg shadow-lg"
                unoptimized
              />
            </div>
          )}

          {/* Book Details */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-900">
              Book Details
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Category</p>
                <p className="font-semibold text-gray-900">
                  {book.category.name}
                </p>
              </div>
              {book.publicationYear && (
                <div>
                  <p className="text-sm text-gray-600">Publication Year</p>
                  <p className="font-semibold text-gray-900">
                    {book.publicationYear}
                  </p>
                </div>
              )}
              {book.isbn && (
                <div>
                  <p className="text-sm text-gray-600">ISBN</p>
                  <p className="font-semibold text-gray-900">{book.isbn}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                    book.isPublished
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {book.isPublished ? "Published" : "Draft"}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Featured</p>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${
                    book.isFeatured
                      ? "bg-purple-100 text-purple-700"
                      : "bg-gray-100 text-gray-700"
                  } `}
                >
                  {book.isFeatured ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </div>

          {/* Generation Status */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-900">
              AI Generation Status
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Summary</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    book.summaryGenerated
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  } `}
                >
                  {book.summaryGenerated ? "✓ Generated" : "✗ Not Generated"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Audio</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    book.audioGenerated
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  } `}
                >
                  {book.audioGenerated ? "✓ Generated" : "✗ Not Generated"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Summary & Chapters */}
        <div className="col-span-2 space-y-6">
          {/* Description */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              Description
            </h2>
            <p className="leading-relaxed text-gray-700">{book.description}</p>
          </div>

          {/* AI Summary */}
          {book.summary && (
            <div className="rounded-xl border border-indigo-200 bg-linear-to-br from-indigo-50 to-purple-50 p-6 shadow-sm">
              <div className="mb-4 flex items-center space-x-2">
                <span className="text-2xl">🤖</span>
                <h2 className="text-xl font-bold text-gray-900">
                  AI-Generated Summary
                </h2>
              </div>
              <div className="rounded-lg bg-white p-6 shadow-sm">
                <p className="leading-relaxed whitespace-pre-wrap text-gray-700">
                  {book.summary.mainSummary}
                </p>
              </div>
            </div>
          )}

          {/* Chapters with Audio */}
          {book.chapters && book.chapters.length > 0 && (
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center space-x-2">
                <span className="text-2xl">📚</span>
                <h2 className="text-xl font-bold text-gray-900">Chapters</h2>
              </div>
              <div className="space-y-4">
                {book.chapters.map((chapter) => (
                  <div
                    key={chapter.id}
                    className="rounded-lg border border-gray-200 p-5 transition-shadow hover:shadow-md"
                  >
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          Chapter {chapter.chapterNumber} :{" "}
                          {chapter.chapterTitle}
                        </h3>
                        {chapter.audioDuration > 0 && (
                          <p className="mt-1 text-sm text-gray-500">
                            Duration: {Math.floor(chapter.audioDuration / 60)}{" "}
                            min {chapter.audioDuration % 60} sec
                          </p>
                        )}
                      </div>
                      {chapter.audioUrl && (
                        <button
                          onClick={() =>
                            setCurrentAudio(
                              currentAudio === chapter.id ? null : chapter.id,
                            )
                          }
                          className={`rounded-lg px-4 py-2 font-semibold transition-colors ${
                            currentAudio === chapter.id
                              ? "bg-red-600 text-white hover:bg-red-700"
                              : "bg-purple-600 text-white hover:bg-purple-700"
                          } `}
                        >
                          {currentAudio === chapter.id
                            ? "⏸ Pause"
                            : "▶ Play Audio"}
                        </button>
                      )}
                    </div>

                    <p className="mb-4 leading-relaxed text-gray-700">
                      {chapter.chapterSummary}
                    </p>

                    {/* Audio Player */}
                    {chapter.audioUrl && currentAudio === chapter.id && (
                      <div className="mt-4 rounded-lg border border-purple-200 bg-purple-50 p-4">
                        <audio
                          controls
                          autoPlay
                          className="w-full"
                          src={chapter.audioUrl}
                          onEnded={() => setCurrentAudio(null)}
                        >
                          Your browser does not support the audio element.
                        </audio>
                      </div>
                    )}

                    {!chapter.audioUrl && (
                      <div className="mt-4 rounded-lg border border-yellow-200 bg-yellow-50 p-3">
                        <p className="text-sm text-yellow-800">
                          ⚠️ Audio not generated for this chapter
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Summary Message */}
          {!book.summary && (
            <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-8 text-center">
              <div className="mb-4 text-6xl">📝</div>
              <h3 className="mb-2 text-xl font-bold text-gray-900">
                No Summary Generated Yet
              </h3>
              <p className="mb-6 text-gray-600">
                Generate an AI summary to see the book summary and chapters here
              </p>
              <Link
                href={`/admin/books/${bookId}/edit`}
                className="inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                Go to Edit Page to Generate Summary
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
