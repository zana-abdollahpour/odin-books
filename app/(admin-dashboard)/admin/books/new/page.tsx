"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";

interface Category {
  id: number;
  name: string;
}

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

  const [formData, setFormData] = useState({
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

  /// Fetch categories
  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch("/api/admin/categories");
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        }
      } catch (error) {
        console.error("Failed to fetch categories", error);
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

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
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
      setPdfFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      /// Upload Files first
      let coverImageUrl = "";
      let pdfUrl = "";

      if (coverImageFile) {
        const formData = new FormData();
        formData.append("file", coverImageFile);
        formData.append("type", "cover");

        const uploadResponse = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        if (uploadResponse.ok) {
          const data = await uploadResponse.json();
          coverImageUrl = data.url;
        }
      }

      if (pdfFile) {
        const formData = new FormData();
        formData.append("file", pdfFile);
        formData.append("type", "pdf");

        const uploadResponse = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        if (uploadResponse.ok) {
          const data = await uploadResponse.json();
          pdfUrl = data.url;
        }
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
          tags: formData.tags || null,
          coverImageUrl: coverImageUrl || null,
          pdfUrl: pdfUrl || null,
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
    } catch (err) {
      setErrors({ general: "Failed to create book" });
      console.error(err);
      setLoading(false);
    }
  };

  /// Function for generate book summary by chatgpt api
  const handleGenerateSummary = async () => {
    if (!bookId) {
      toast.error("Please save the book first before generating summary");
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
                // Refresh book data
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

  /// Function for generate book summary Audio by chatgpt api

  const handleGenerateAudio = async () => {
    if (!bookId) {
      toast.error("Please save the book first before generating summary");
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
                // Refresh book data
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
      toast.error("Failed to generate Audio");
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Add New Book</h1>
        <p className="mt-2 text-gray-600">
          Create a new book entry with AI-generated summary and audio
        </p>
      </div>

      <div>
        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.general && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
              {errors.general}
            </div>
          )}

          {/* Book Information */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              📚 Book Information
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500"
                    placeholder="Enter book title"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Author *
                  </label>
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500"
                    placeholder="Enter author name"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Category *
                </label>
                <select
                  title="categoryId"
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500"
                  placeholder="Enter book description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="coverInput"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Upload Cover Image *
                  </label>
                  <input
                    id="coverInput"
                    type="file"
                    accept="image/*"
                    onChange={handleCoverImageChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2"
                  />
                  {coverImagePreview && (
                    <Image
                      src={coverImagePreview}
                      alt="Cover preview"
                      className="mt-2 h-48 w-32 rounded-lg border object-cover"
                      unoptimized
                    />
                  )}
                </div>

                <div>
                  <label
                    htmlFor="fileInput"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Upload PDF File *
                  </label>
                  <input
                    id="fileInput"
                    type="file"
                    accept=".pdf"
                    onChange={handlePdfChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2"
                  />
                  {pdfFile && (
                    <p className="mt-2 text-sm text-green-600">
                      ✓ {pdfFile.name}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Publication Year
                  </label>
                  <input
                    type="number"
                    name="publicationYear"
                    value={formData.publicationYear}
                    onChange={handleChange}
                    min="1900"
                    max={new Date().getFullYear()}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2"
                    placeholder="2024"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    ISBN
                  </label>
                  <input
                    type="text"
                    name="isbn"
                    value={formData.isbn}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2"
                    placeholder="978-0-123456-78-9"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Tags
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2"
                    placeholder="business, finance"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Publishing Options */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              🚀 Publishing Options
            </h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="isFeatured"
                  name="isFeatured"
                  checked={formData.isFeatured}
                  onChange={handleChange}
                  className="h-4 w-4 text-indigo-600"
                />
                <label
                  htmlFor="isFeatured"
                  className="text-sm font-medium text-gray-700"
                >
                  Featured Book (Show on homepage)
                </label>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="isPublished"
                  name="isPublished"
                  checked={formData.isPublished}
                  onChange={handleChange}
                  className="h-4 w-4 text-indigo-600"
                />
                <label
                  htmlFor="isPublished"
                  className="text-sm font-medium text-gray-700"
                >
                  Publish Book (Make visible to users)
                </label>
              </div>

              <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
                <p className="text-sm text-yellow-800">
                  💡 Keep unpublished while generating summary and audio
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white hover:shadow-lg disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Book"}
            </button>
          </div>
        </form>

        {/* AI Summary Generation */}
        {bookId && (
          <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              🤖 AI Summary Generation
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                Generate AI-powered summary using ChatGPT
              </p>

              {summaryProgress && (
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                  <p className="text-sm text-blue-800">{summaryProgress}</p>
                </div>
              )}

              <button
                onClick={handleGenerateSummary}
                disabled={generatingSummary}
                className="rounded-lg bg-linear-to-r from-green-600 to-emerald-600 px-6 py-3 font-semibold text-white hover:shadow-lg disabled:opacity-50"
              >
                {generatingSummary
                  ? "Generating..."
                  : "Generate Summary with ChatGPT"}
              </button>
            </div>
          </div>
        )}

        {/* Audio Generation */}
        {bookId && (
          <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              🎧 Audio Generation
            </h2>
            <div className="space-y-4">
              <p className="text-gray-600">
                Generate audio using Text-to-Speech
              </p>

              {audioProgress && (
                <div className="rounded-lg border border-purple-200 bg-purple-50 p-4">
                  <p className="text-sm text-purple-800">{audioProgress}</p>
                </div>
              )}

              <button
                onClick={handleGenerateAudio}
                disabled={generatingAudio}
                className="rounded-lg bg-linear-to-r from-purple-600 to-pink-600 px-6 py-3 font-semibold text-white hover:shadow-lg disabled:opacity-50"
              >
                {generatingAudio ? "Generating" : "🎧 Generate Audio"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
