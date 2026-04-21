"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { NewCategoryPageHeader } from "./_components/new-category-page-header";
import { ErrorAlert } from "./_components/error-alert";
import { CategoryInformationSection } from "./_components/category-information-section";
import { FormActionButtons } from "./_components/form-action-buttons";

import type { NewCategoryFormData } from "./_components/new-category-types";

export default function NewCategoryPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState<NewCategoryFormData>({
    name: "",
    description: "",
    icon: "",
    displayOrder: 0,
    isActive: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
            ? parseInt(value) || 0
            : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    try {
      const response = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          description: formData.description || null,
          icon: formData.icon || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setErrors({ general: data.error || "Failed to create category" });
        }
        setSaving(false);
        return;
      }

      toast.success("Category created successfully!");
      router.push("/admin/categories");
    } catch (err) {
      setErrors({ general: "An error occurred while creating the category" });
      toast.error("An error occurred while creating the category");
      console.error(err);
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl p-4">
      <NewCategoryPageHeader />

      <form onSubmit={handleSubmit} className="space-y-6">
        <ErrorAlert message={errors.general} />

        <CategoryInformationSection
          formData={formData}
          onChange={handleChange}
          errors={errors}
        />

        <FormActionButtons onCancel={() => router.back()} isLoading={saving} />
      </form>
    </div>
  );
}
