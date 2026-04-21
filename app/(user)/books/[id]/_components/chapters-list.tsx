import { cn } from "@/utils/tailwind";

import type { Chapter } from "./book-details-types";

interface ChaptersListProps {
  chapters: Chapter[];
  className?: string;
}

export function ChaptersList({ chapters, className }: ChaptersListProps) {
  if (!chapters || chapters.length === 0) return null;

  return (
    <div
      className={cn(
        "rounded-2xl border border-gray-200 bg-white p-8 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-6 text-2xl font-bold text-gray-900">
        Table of Contents
      </h2>
      <div className="space-y-4">
        {chapters.map((chapter, index) => (
          <div
            key={index}
            className="rounded-lg border border-gray-200 p-4 transition-colors hover:border-indigo-500"
          >
            <div className="mb-2 flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">
                  Chapter {chapter.chapterNumber}: {chapter.chapterTitle}
                </h3>
                {chapter.chapterSummary && (
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">
                    {chapter.chapterSummary}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
