"use client";

import { cn } from "@/utils/tailwind";

interface AISummaryCardProps {
  summary: string;
  className?: string;
}

export function AISummaryCard({ summary, className }: AISummaryCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-indigo-200 bg-linear-to-br from-indigo-50 to-purple-50 p-6 shadow-sm",
        className,
      )}
    >
      <div className="mb-4 flex items-center space-x-2">
        <span className="text-2xl">🤖</span>
        <h2 className="text-xl font-bold text-gray-900">
          AI-Generated Summary
        </h2>
      </div>
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <p className="leading-relaxed whitespace-pre-wrap text-gray-700">
          {summary}
        </p>
      </div>
    </div>
  );
}
