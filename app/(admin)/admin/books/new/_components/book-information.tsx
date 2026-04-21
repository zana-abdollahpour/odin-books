"use client";

import React from "react";

import { cn } from "@/utils/tailwind";
import { FormInput } from "./form-input";
import { FormSelect } from "./form-select";
import { FormTextarea } from "./form-textarea";
import { FileUpload } from "./file-upload";

export interface Category {
  id: number;
  name: string;
}

export interface BookFormData {
  title: string;
  author: string;
  categoryId: string;
  description: string;
  publicationYear: string;
  isbn: string;
  tags: string;
  isFeatured: boolean;
  isPublished: boolean;
}

interface BookInformationSectionProps {
  formData: BookFormData;
  categories: Category[];
  coverImagePreview: string;
  pdfFile: File | null;
  onFormChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => void;
  onCoverImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPdfChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  errors: Record<string, string>;
  className?: string;
}

export function BookInformationSection({
  formData,
  categories,
  coverImagePreview,
  pdfFile,
  onFormChange,
  onCoverImageChange,
  onPdfChange,
  errors,
  className,
}: BookInformationSectionProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-4 text-xl font-bold text-gray-900">
        📚 Book Information
      </h2>
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormInput
            label="Title"
            name="title"
            value={formData.title}
            onChange={onFormChange}
            required
            placeholder="Enter book title"
            error={errors.title}
          />
          <FormInput
            label="Author"
            name="author"
            value={formData.author}
            onChange={onFormChange}
            required
            placeholder="Enter author name"
            error={errors.author}
          />
        </div>

        <FormSelect
          label="Category"
          name="categoryId"
          value={formData.categoryId}
          onChange={onFormChange}
          required
          options={categories}
          error={errors.categoryId}
        />

        <FormTextarea
          label="Description"
          name="description"
          value={formData.description}
          onChange={onFormChange}
          required
          rows={4}
          placeholder="Enter book description"
          error={errors.description}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FileUpload
            label="Upload Cover Image"
            accept="image/*"
            onChange={onCoverImageChange}
            previewUrl={coverImagePreview}
            previewAlt="Cover preview"
            required
          />
          <FileUpload
            label="Upload PDF File"
            accept=".pdf"
            onChange={onPdfChange}
            selectedFile={pdfFile}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FormInput
            label="Publication Year"
            name="publicationYear"
            type="number"
            value={formData.publicationYear}
            onChange={onFormChange}
            min={1900}
            max={new Date().getFullYear()}
            placeholder="2024"
            error={errors.publicationYear}
          />
          <FormInput
            label="ISBN"
            name="isbn"
            value={formData.isbn}
            onChange={onFormChange}
            placeholder="978-0-123456-78-9"
            error={errors.isbn}
          />
          <FormInput
            label="Tags"
            name="tags"
            value={formData.tags}
            onChange={onFormChange}
            placeholder="business, finance, tech"
            error={errors.tags}
          />
        </div>
      </div>
    </div>
  );
}
