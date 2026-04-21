"use client";

import { useState } from "react";

import { cn } from "@/utils/tailwind";
import type { Chapter } from "./types";

interface ChapterCardProps {
  chapter: Chapter;
  className?: string;
}

export function ChapterCard({ chapter, className }: ChapterCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAudio = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div
      className={cn(
        "rounded-lg border border-gray-200 p-5 transition-shadow hover:shadow-md",
        className,
      )}
    >
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Chapter {chapter.chapterNumber} : {chapter.chapterTitle}
          </h3>
          {chapter.audioDuration > 0 && (
            <p className="mt-1 text-sm text-gray-500">
              Duration: {Math.floor(chapter.audioDuration / 60)} min{" "}
              {chapter.audioDuration % 60} sec
            </p>
          )}
        </div>
        {chapter.audioUrl && (
          <button
            onClick={toggleAudio}
            className={cn(
              "rounded-lg px-4 py-2 font-semibold transition-colors",
              isPlaying
                ? "bg-red-600 text-white hover:bg-red-700"
                : "bg-purple-600 text-white hover:bg-purple-700",
            )}
          >
            {isPlaying ? "⏸ Pause" : "▶ Play Audio"}
          </button>
        )}
      </div>

      <p className="mb-4 leading-relaxed text-gray-700">
        {chapter.chapterSummary}
      </p>

      {/* Audio Player */}
      {chapter.audioUrl && isPlaying && (
        <div className="mt-4 rounded-lg border border-purple-200 bg-purple-50 p-4">
          <audio
            controls
            autoPlay
            className="w-full"
            src={chapter.audioUrl}
            onEnded={() => setIsPlaying(false)}
          >
            Your browser does not support the audio element.
          </audio>
        </div>
      )}

      {!chapter.audioUrl && (
        <div className="mt-4 rounded-lg border border-yellow-200 bg-yellow-50 p-3">
          <p className="text-sm text-yellow-800">
            ⚠️ Audio not generated for this chapter
          </p>
        </div>
      )}
    </div>
  );
}
