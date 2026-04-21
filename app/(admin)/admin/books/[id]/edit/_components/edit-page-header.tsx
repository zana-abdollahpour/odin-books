"use client";

import { cn } from "@/utils/tailwind";

interface EditPageHeaderProps {
  title: string;
  description: string;
  className?: string;
}

export function EditPageHeader({ title, description, className }: EditPageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  );
}
