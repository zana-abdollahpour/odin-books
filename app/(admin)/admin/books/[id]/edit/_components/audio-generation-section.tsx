"use client";

import { cn } from "@/utils/tailwind";
import { InfoBox } from "./info-box";

interface AudioGenerationSectionProps {
  summaryGenerated: boolean;
  audioGenerated: boolean;
  isGenerating: boolean;
  progress: string;
  onGenerate: () => void;
  className?: string;
}

export function AudioGenerationSection({
  summaryGenerated,
  audioGenerated,
  isGenerating,
  progress,
  onGenerate,
  className,
}: AudioGenerationSectionProps) {
  return (
    <div className={cn("mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm", className)}>
      <h2 className="mb-4 text-xl font-bold text-gray-900">🎧 Audio Generation</h2>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600">
              {audioGenerated
                ? "Audio Already Generated"
                : summaryGenerated
                  ? "Generate audio from summary"
                  : "Please generate summary first"}
            </p>
          </div>
          <button
            onClick={onGenerate}
            disabled={isGenerating || !summaryGenerated}
            className="rounded-lg bg-linear-to-r from-purple-600 to-pink-600 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg disabled:opacity-50"
          >
            {isGenerating
              ? "Generating..."
              : audioGenerated
                ? "Regenerate Audio"
                : "🎧 Generate Audio"}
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
