"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";

import { LoadingSpinner } from "./_components/loading-spinner";
import { CategoriesPageHeader } from "./_components/categories-page-header";
import { CategoriesTable } from "./_components/categories-table";
import { CategoriesStats } from "./_components/categories-stats";

import type { Category } from "./_components/categories-types";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    try {
      const response = await fetch("/api/admin/categories");
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (error) {
      console.error("Failed to fetch categories", error);
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number, name: string) {
    if (
      !confirm(
        `Are you sure you want to delete "${name}"? This action cannot be undone`,
      )
    ) {
      return;
    }

    setDeletingId(id);

    try {
      const response = await fetch(`/api/admin/categories/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Failed to delete category");
        setDeletingId(null);
        return;
      }

      toast.success("Category deleted successfully");
      fetchCategories();
    } catch (err) {
      toast.error("An error occurred while deleting the category");
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) {
    return <LoadingSpinner size="lg" className="min-h-screen" />;
  }

  const activeCount = categories.filter((c) => c.isActive).length;
  const totalBooks = categories.reduce(
    (sum, c) => sum + (c._count?.books || 0),
    0,
  );

  return (
    <div className="p-4">
      <CategoriesPageHeader />

      <CategoriesTable
        categories={categories}
        deletingId={deletingId}
        onDelete={handleDelete}
      />

      <CategoriesStats
        totalCategories={categories.length}
        activeCategories={activeCount}
        totalBooks={totalBooks}
      />
    </div>
  );
}
