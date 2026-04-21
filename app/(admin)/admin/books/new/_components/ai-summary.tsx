import { cn } from "@/utils/tailwind";

import { InfoBox } from "./info-box";

interface AISummarySectionProps {
  bookId: number | null;
  isGenerating: boolean;
  progress: string;
  onGenerate: () => void;
  className?: string;
  buttonClassName?: string;
}

export function AISummarySection({
  bookId,
  isGenerating,
  progress,
  onGenerate,
  className,
  buttonClassName,
}: AISummarySectionProps) {
  if (!bookId) return null;

  return (
    <div
      className={cn(
        "mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-4 text-xl font-bold text-gray-900">
        🤖 AI Summary Generation
      </h2>
      <div className="space-y-4">
        <p className="text-gray-600">
          Generate AI-powered summary using ChatGPT
        </p>

        {progress && <InfoBox type="info">{progress}</InfoBox>}

        <button
          onClick={onGenerate}
          disabled={isGenerating}
          className={cn(
            "rounded-lg bg-linear-to-r from-green-600 to-emerald-600 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg disabled:opacity-50",
            buttonClassName,
          )}
        >
          {isGenerating ? "Generating..." : "Generate Summary with ChatGPT"}
        </button>
      </div>
    </div>
  );
}
