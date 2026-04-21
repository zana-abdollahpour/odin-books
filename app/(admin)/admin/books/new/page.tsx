"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { LoadingSpinner } from "./_components/loading-spinner";
import { PageHeader } from "./_components/page-header";
import { ErrorAlert } from "./_components/error-alert";
import { PublishingOptionsSection } from "./_components/publishing-options";
import { FormActionButtons } from "./_components/form-actions";
import { AISummarySection } from "./_components/ai-summary";
import { AudioGenerationSection } from "./_components/audio-generation";
import { BookInformationSection } from "./_components/book-information";
import type { Category, BookFormData } from "./_components/book-information";

export default function AddNewBookPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [coverImagePreview, setCoverImagePreview] = useState<string>("");
  const [generatingSummary, setGeneratingSummary] = useState(false);
  const [generatingAudio, setGeneratingAudio] = useState(false);
  const [summaryProgress, setSummaryProgress] = useState("");
  const [audioProgress, setAudioProgress] = useState("");
  const [bookId, setBookId] = useState<number | null>(null);

  const [formData, setFormData] = useState<BookFormData>({
    title: "",
    author: "",
    categoryId: "",
    description: "",
    publicationYear: "",
    isbn: "",
    tags: "",
    isFeatured: false,
    isPublished: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch categories on component mount
  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch("/api/admin/categories");
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        } else {
          console.error("Failed to fetch categories");
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
        toast.error("Failed to load categories");
      }
    }
    fetchCategories();
  }, []);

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

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Cover image must be less than 5MB");
        return;
      }

      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload a valid image file");
        return;
      }

      setCoverImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 50MB)
      if (file.size > 50 * 1024 * 1024) {
        toast.error("PDF file must be less than 50MB");
        return;
      }

      // Validate file type
      if (file.type !== "application/pdf") {
        toast.error("Please upload a valid PDF file");
        return;
      }

      setPdfFile(file);
    }
  };

  const uploadFile = async (
    file: File,
    type: "cover" | "pdf",
  ): Promise<string | null> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);

    try {
      const uploadResponse = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      if (uploadResponse.ok) {
        const data = await uploadResponse.json();
        return data.url;
      } else {
        const error = await uploadResponse.json();
        throw new Error(error.message || `Failed to upload ${type}`);
      }
    } catch (error) {
      console.error(`Error uploading ${type}:`, error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    // Validate required fields
    if (!formData.title) {
      setErrors((prev) => ({ ...prev, title: "Title is required" }));
      setLoading(false);
      return;
    }

    if (!formData.author) {
      setErrors((prev) => ({ ...prev, author: "Author is required" }));
      setLoading(false);
      return;
    }

    if (!formData.categoryId) {
      setErrors((prev) => ({ ...prev, categoryId: "Category is required" }));
      setLoading(false);
      return;
    }

    if (!formData.description) {
      setErrors((prev) => ({
        ...prev,
        description: "Description is required",
      }));
      setLoading(false);
      return;
    }

    if (!coverImageFile) {
      toast.error("Please upload a cover image");
      setLoading(false);
      return;
    }

    if (!pdfFile) {
      toast.error("Please upload a PDF file");
      setLoading(false);
      return;
    }

    try {
      // Upload files in parallel
      const [coverImageUrl, pdfUrl] = await Promise.all([
        uploadFile(coverImageFile, "cover"),
        uploadFile(pdfFile, "pdf"),
      ]);

      if (!coverImageUrl || !pdfUrl) {
        throw new Error("Failed to upload files");
      }

      // Create book
      const response = await fetch("/api/admin/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          author: formData.author,
          categoryId: parseInt(formData.categoryId),
          description: formData.description,
          publicationYear: formData.publicationYear
            ? parseInt(formData.publicationYear)
            : null,
          isbn: formData.isbn || null,
          tags: formData.tags
            ? formData.tags.split(",").map((tag) => tag.trim())
            : null,
          coverImageUrl: coverImageUrl,
          pdfUrl: pdfUrl,
          isFeatured: formData.isFeatured,
          isPublished: formData.isPublished,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setErrors({ general: data.error || "Failed to create book" });
        }
        setLoading(false);
        return;
      }

      // Save book id for summary and audio generation
      setBookId(data.id);
      setLoading(false);

      // Show success message
      toast.success(
        "Book created successfully! You can now generate summary and audio",
      );

      // Scroll to AI sections
      setTimeout(() => {
        document.getElementById("ai-summary-section")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    } catch (err) {
      console.error("Error creating book:", err);
      setErrors({ general: "Failed to create book. Please try again." });
      setLoading(false);
      toast.error("Failed to create book");
    }
  };

  const handleGenerateSummary = async () => {
    if (!bookId) {
      toast.error("Please save the book first before generating summary");
      return;
    }

    setGeneratingSummary(true);
    setSummaryProgress("Extracting text from PDF...");

    try {
      const response = await fetch("/api/admin/books/generate-summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ bookId }),
      });

      if (!response.body) {
        throw new Error("No response body");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data:")) {
            try {
              const data = JSON.parse(line.slice(6));
              setSummaryProgress(data.message);

              if (data.completed) {
                setGeneratingSummary(false);
                toast.success("Summary generated successfully!");
                setSummaryProgress("");
                // Optionally refresh or update UI
                break;
              }
            } catch (parseError) {
              console.error("Error parsing SSE data:", parseError);
            }
          }
        }
      }
    } catch (err) {
      console.error("Error generating summary:", err);
      setGeneratingSummary(false);
      setSummaryProgress("");
      toast.error("Failed to generate summary. Please try again.");
    }
  };

  const handleGenerateAudio = async () => {
    if (!bookId) {
      toast.error("Please save the book first before generating audio");
      return;
    }

    setGeneratingAudio(true);
    setAudioProgress("Generating audio from summary...");

    try {
      const response = await fetch("/api/admin/books/generate-audio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ bookId }),
      });

      if (!response.body) {
        throw new Error("No response body");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data:")) {
            try {
              const data = JSON.parse(line.slice(6));
              setAudioProgress(data.message);

              if (data.completed) {
                setGeneratingAudio(false);
                toast.success("Audio generated successfully!");
                setAudioProgress("");
                break;
              }
            } catch (parseError) {
              console.error("Error parsing SSE data:", parseError);
            }
          }
        }
      }
    } catch (err) {
      console.error("Error generating audio:", err);
      setGeneratingAudio(false);
      setAudioProgress("");
      toast.error("Failed to generate audio. Please try again.");
    }
  };

  // Show loading spinner while fetching categories
  if (categories.length === 0 && !loading) {
    return <LoadingSpinner size="lg" className="mt-20" />;
  }

  return (
    <div className="mx-auto max-w-5xl p-4">
      <PageHeader
        title="Add New Book"
        description="Create a new book entry with AI-generated summary and audio"
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        <ErrorAlert message={errors.general} />

        <BookInformationSection
          formData={formData}
          categories={categories}
          coverImagePreview={coverImagePreview}
          pdfFile={pdfFile}
          onFormChange={handleChange}
          onCoverImageChange={handleCoverImageChange}
          onPdfChange={handlePdfChange}
          errors={errors}
        />

        <PublishingOptionsSection formData={formData} onChange={handleChange} />

        <FormActionButtons
          onCancel={() => router.back()}
          isLoading={loading}
          submitLabel="Create Book"
          loadingLabel="Creating Book..."
        />
      </form>

      <div id="ai-summary-section">
        <AISummarySection
          bookId={bookId}
          isGenerating={generatingSummary}
          progress={summaryProgress}
          onGenerate={handleGenerateSummary}
        />
      </div>

      <AudioGenerationSection
        bookId={bookId}
        isGenerating={generatingAudio}
        progress={audioProgress}
        onGenerate={handleGenerateAudio}
      />
    </div>
  );
}
