"use client";

import { cn } from "@/utils/tailwind";
import { FormInput } from "./form-input";
import { FormTextarea } from "./form-textarea";
import { FormSelect } from "./form-select";
import { CurrentCoverImage } from "./current-cover-image";
import type { Category, EditBookFormData } from "./edit-book-types";

interface BookInformationSectionProps {
  formData: EditBookFormData;
  categories: Category[];
  coverImageUrl: string | null;
  bookTitle: string;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  errors: Record<string, string>;
  className?: string;
}

export function BookInformationSection({
  formData,
  categories,
  coverImageUrl,
  bookTitle,
  onFormChange,
  errors,
  className,
}: BookInformationSectionProps) {
  return (
    <div className={cn("rounded-xl border border-gray-200 bg-white p-6 shadow-sm", className)}>
      <h2 className="mb-4 text-xl font-bold text-gray-900">📚 Book Information</h2>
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
        </div>

        {coverImageUrl && (
          <CurrentCoverImage coverImageUrl={coverImageUrl} title={bookTitle} />
        )}
      </div>
    </div>
  );
}
