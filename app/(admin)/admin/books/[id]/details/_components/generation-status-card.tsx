"use client";

import { cn } from "@/utils/tailwind";

interface GenerationStatusCardProps {
  summaryGenerated: boolean;
  audioGenerated: boolean;
  className?: string;
}

export function GenerationStatusCard({
  summaryGenerated,
  audioGenerated,
  className,
}: GenerationStatusCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-4 text-lg font-bold text-gray-900">
        AI Generation Status
      </h2>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Summary</span>
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold",
              summaryGenerated
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700",
            )}
          >
            {summaryGenerated ? "✓ Generated" : "✗ Not Generated"}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Audio</span>
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold",
              audioGenerated
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700",
            )}
          >
            {audioGenerated ? "✓ Generated" : "✗ Not Generated"}
          </span>
        </div>
      </div>
    </div>
  );
}
