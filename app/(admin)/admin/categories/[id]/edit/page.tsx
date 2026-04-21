"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import toast from "react-hot-toast";

import { LoadingSpinner } from "./_components/loading-spinner";
import { EditCategoryPageHeader } from "./_components/edit-category-page-header";
import { ErrorAlert } from "./_components/error-alert";
import { CategoryInformationSection } from "./_components/category-information-section";
import { FormActionButtons } from "./_components/form-action-buttons";

import type {
  Category,
  EditCategoryFormData,
} from "./_components/edit-category-types";

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams();
  const categoryId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [category, setCategory] = useState<Category | null>(null);

  const [formData, setFormData] = useState<EditCategoryFormData>({
    name: "",
    description: "",
    icon: "",
    displayOrder: 0,
    isActive: true,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    async function fetchCategory() {
      try {
        const response = await fetch(`/api/admin/categories/${categoryId}`);
        if (response.ok) {
          const data = await response.json();
          setCategory(data);
          setFormData({
            name: data.name,
            description: data.description || "",
            icon: data.icon || "",
            displayOrder: data.displayOrder,
            isActive: data.isActive,
          });
        }
      } catch (error) {
        console.error("Failed to fetch category", error);
        toast.error("Failed to load category");
      } finally {
        setLoading(false);
      }
    }
    fetchCategory();
  }, [categoryId]);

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
      const response = await fetch(`/api/admin/categories/${categoryId}`, {
        method: "PUT",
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
          setErrors({ general: data.error || "Failed to update category" });
        }
        setSaving(false);
        return;
      }

      toast.success("Category updated successfully!");
      router.push("/admin/categories");
    } catch (err) {
      setErrors({ general: "An error occurred while updating the category" });
      toast.error("An error occurred while updating the category");
      console.error(err);
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingSpinner size="lg" className="min-h-screen" />;
  }

  if (!category) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 text-6xl">🔍</div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            Category not found
          </h2>
          <p className="text-gray-600">
            The category you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl p-4">
      <EditCategoryPageHeader />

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
