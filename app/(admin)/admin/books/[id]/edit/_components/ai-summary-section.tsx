"use client";

import { cn } from "@/utils/tailwind";
import { InfoBox } from "./info-box";

interface AISummarySectionProps {
  summaryGenerated: boolean;
  isGenerating: boolean;
  progress: string;
  onGenerate: () => void;
  className?: string;
}

export function AISummarySection({
  summaryGenerated,
  isGenerating,
  progress,
  onGenerate,
  className,
}: AISummarySectionProps) {
  return (
    <div className={cn("mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm", className)}>
      <h2 className="mb-4 text-xl font-bold text-gray-900">🤖 AI Summary Generation</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600">
              {summaryGenerated
                ? "Summary Already Generated"
                : "Generate AI-Powered summary from PDF"}
            </p>
          </div>
          <button
            onClick={onGenerate}
            disabled={isGenerating}
            className="rounded-lg bg-linear-to-r from-green-600 to-emerald-600 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg disabled:opacity-50"
          >
            {isGenerating
              ? "Generating..."
              : summaryGenerated
                ? "Regenerate Summary"
                : "Generate Summary"}
          </button>
        </div>
        {progress && (
          <InfoBox type="info">
            {progress}
          </InfoBox>
        )}
      </div>
    </div>
  );
}
