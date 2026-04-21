"use client";

import { cn } from "@/utils/tailwind";

interface DescriptionCardProps {
  description: string;
  className?: string;
}

export function DescriptionCard({
  description,
  className,
}: DescriptionCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-4 text-xl font-bold text-gray-900">Description</h2>
      <p className="leading-relaxed text-gray-700">{description}</p>
    </div>
  );
}
