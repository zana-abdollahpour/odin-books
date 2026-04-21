"use client";

import { cn } from "@/utils/tailwind";
import { FormInput } from "./form-input";
import { FormTextarea } from "./form-textarea";
import { IconInput } from "./icon-input";
import { Checkbox } from "./checkbox";
import type { NewCategoryFormData } from "./new-category-types";

interface CategoryInformationSectionProps {
  formData: NewCategoryFormData;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  errors: Record<string, string>;
  className?: string;
}

export function CategoryInformationSection({
  formData,
  onChange,
  errors,
  className,
}: CategoryInformationSectionProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-4 text-xl font-bold text-gray-900">
        Category Information
      </h2>
      <div className="space-y-4">
        <FormInput
          label="Name"
          name="name"
          value={formData.name}
          onChange={onChange}
          required
          placeholder="e.g., Business, Self-Help, Technology"
          error={errors.name}
        />

        <FormTextarea
          label="Description"
          name="description"
          value={formData.description}
          onChange={onChange}
          rows={3}
          placeholder="Brief description of this category"
          error={errors.description}
        />

        <IconInput
          label="Icon (Emoji or Text)"
          name="icon"
          value={formData.icon}
          onChange={onChange}
          error={errors.icon}
        />

        <FormInput
          label="Display Order"
          name="displayOrder"
          type="number"
          value={formData.displayOrder}
          onChange={onChange}
          min={0}
          error={errors.displayOrder}
        />
        <p className="-mt-2 text-xs text-gray-500">
          Lower numbers appear first
        </p>

        <Checkbox
          id="isActive"
          name="isActive"
          label="Active (Visible to users)"
          checked={formData.isActive}
          onChange={onChange}
        />
      </div>
    </div>
  );
}
