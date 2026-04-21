"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import toast from "react-hot-toast";

import { LoadingSpinner } from "./_components/loading-spinner";
import { EditPageHeader } from "./_components/edit-page-header";
import { ErrorAlert } from "./_components/error-alert";
import { BookInformationSection } from "./_components/book-information-section-edit";
import { PublishingOptionsSection } from "./_components/publishing-options-section-edit";
import { FormActionButtons } from "./_components/form-action-buttons";
import { AISummarySection } from "./_components/ai-summary-section";
import { AudioGenerationSection } from "./_components/audio-generation-section";

import type {
  Category,
  Book,
  EditBookFormData,
} from "./_components/edit-book-types";

export default function EditBookPage() {
  const router = useRouter();
  const params = useParams();
  const bookId = params.id as string;

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [book, setBook] = useState<Book | null>(null);

  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [generatingAudio, setGeneratingAudio] = useState(false);
  const [summaryProgress, setSummaryProgress] = useState("");
  const [audioProgress, setAudioProgress] = useState("");

  const [formData, setFormData] = useState<EditBookFormData>({
    title: "",
    author: "",
    categoryId: "",
    description: "",
    publicationYear: "",
    isbn: "",
    isFeatured: false,
    isPublished: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    async function fetchData() {
      try {
        const [bookResponse, categoriesResponse] = await Promise.all([
          fetch(`/api/admin/books/${bookId}`),
          fetch("/api/admin/categories"),
        ]);

        if (bookResponse.ok) {
          const bookData = await bookResponse.json();
          setBook(bookData);
          setFormData({
            title: bookData.title,
            author: bookData.author,
            categoryId: bookData.categoryId.toString(),
            description: bookData.description,
            publicationYear: bookData.publicationYear?.toString() || "",
            isbn: bookData.isbn || "",
            isFeatured: bookData.isFeatured,
            isPublished: bookData.isPublished,
          });
        }

        if (categoriesResponse.ok) {
          const categoriesData = await categoriesResponse.json();
          setCategories(categoriesData);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
        toast.error("Failed to load book data");
      } finally {
        setInitialLoading(false);
      }
    }

    fetchData();
  }, [bookId]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const response = await fetch(`/api/admin/books/${bookId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          categoryId: parseInt(formData.categoryId),
          publicationYear: formData.publicationYear
            ? parseInt(formData.publicationYear)
            : null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setErrors({ general: data.error || "Failed to update book" });
        }
        setLoading(false);
        return;
      }

      toast.success("Book updated successfully");
      router.push("/admin/books");
    } catch (err) {
      setErrors({ general: "An error occurred while updating the book" });
      console.error(err);
      setLoading(false);
    }
  };

  const handleGenerateSummary = async () => {
    setGeneratingSummary(true);
    setSummaryProgress("Extracting text from PDF...");

    try {
      const response = await fetch("/api/admin/books/generate-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId: parseInt(bookId) }),
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data:")) {
              const data = JSON.parse(line.slice(6));
              setSummaryProgress(data.message);

              if (data.completed) {
                setGeneratingSummary(false);
                toast.success("Summary generated successfully");
                window.location.reload();
                break;
              }
            }
          }
        }
      }
    } catch (err) {
      setGeneratingSummary(false);
      setSummaryProgress("");
      console.error(err);
      toast.error("Failed to generate summary");
    }
  };

  const handleGenerateAudio = async () => {
    setGeneratingAudio(true);
    setAudioProgress("Generating audio from summary...");

    try {
      const response = await fetch("/api/admin/books/generate-audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookId: parseInt(bookId) }),
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data:")) {
              const data = JSON.parse(line.slice(6));
              setAudioProgress(data.message);

              if (data.completed) {
                setGeneratingAudio(false);
                toast.success("Audio generated successfully");
                window.location.reload();
                break;
              }
            }
          }
        }
      }
    } catch (err) {
      setGeneratingAudio(false);
      setAudioProgress("");
      console.error(err);
      toast.error("Failed to generate audio");
    }
  };

  if (initialLoading) {
    return <LoadingSpinner size="lg" className="min-h-screen" />;
  }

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
    <div className="mx-auto max-w-5xl p-4">
      <EditPageHeader
        title="Edit Book"
        description="Update book details and manage content"
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <ErrorAlert message={errors.general} />

        <BookInformationSection
          formData={formData}
          categories={categories}
          coverImageUrl={book.coverImageUrl}
          bookTitle={book.title}
          onFormChange={handleChange}
          errors={errors}
        />

        <PublishingOptionsSection formData={formData} onChange={handleChange} />

        <FormActionButtons onCancel={() => router.back()} isLoading={loading} />
      </form>

      <AISummarySection
        summaryGenerated={book.summaryGenerated}
        isGenerating={generatingSummary}
        progress={summaryProgress}
        onGenerate={handleGenerateSummary}
      />

      <AudioGenerationSection
        summaryGenerated={book.summaryGenerated}
        audioGenerated={book.audioGenerated}
        isGenerating={generatingAudio}
        progress={audioProgress}
        onGenerate={handleGenerateAudio}
      />
    </div>
  );
}
