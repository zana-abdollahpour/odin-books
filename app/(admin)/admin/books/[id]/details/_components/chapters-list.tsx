"use client";

import { cn } from "@/utils/tailwind";
import { ChapterCard } from "./chapter-card";
import type { Chapter } from "./types";

interface ChaptersListProps {
  chapters: Chapter[];
  className?: string;
}

export function ChaptersList({ chapters, className }: ChaptersListProps) {
  if (!chapters || chapters.length === 0) return null;

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <div className="mb-6 flex items-center space-x-2">
        <span className="text-2xl">📚</span>
        <h2 className="text-xl font-bold text-gray-900">Chapters</h2>
      </div>
      <div className="space-y-4">
        {chapters.map((chapter) => (
          <ChapterCard key={chapter.id} chapter={chapter} />
        ))}
      </div>
    </div>
  );
}
