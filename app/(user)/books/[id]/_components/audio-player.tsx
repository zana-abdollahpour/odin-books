"use client";

import { cn } from "@/utils/tailwind";

import type { Chapter } from "./book-details-types";

interface AudioPlayerProps {
  chapters: Chapter[];
  currentChapterIndex: number;
  isPremiumUser: boolean;
  onPlayPause: () => void;
  onChapterChange: (index: number) => void;
  onNextChapter: () => void;
  onPreviousChapter: () => void;
  onSeek: (time: number) => void;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  className?: string;
}

export function AudioPlayer({
  chapters,
  currentChapterIndex,
  isPremiumUser,
  onPlayPause,
  onChapterChange,
  onNextChapter,
  onPreviousChapter,
  onSeek,
  isPlaying,
  currentTime,
  duration,
  className,
}: AudioPlayerProps) {
  const currentChapter = chapters[currentChapterIndex];
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!currentChapter) return null;

  return (
    <div
      className={cn(
        "rounded-2xl border border-gray-200 bg-white p-8 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Audio Summary</h2>

      <div className="rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 p-6 text-white">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm text-white/80">Now Playing</p>
            <p className="font-semibold">{currentChapter.chapterTitle}</p>
            <p className="mt-1 text-sm text-white/90">
              Chapter {currentChapter.chapterNumber}
            </p>
          </div>
          <button
            onClick={onPlayPause}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-indigo-600 transition-colors hover:bg-gray-100"
          >
            <span className="text-2xl">{isPlaying ? "⏸️" : "▶️"}</span>
          </button>
        </div>

        <div className="mb-4 flex items-center justify-center space-x-4">
          <button
            onClick={onPreviousChapter}
            disabled={currentChapterIndex === 0}
            className="rounded-lg bg-white/20 px-4 py-2 transition-colors hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50"
          >
            ⏮️ Previous
          </button>
          <span className="text-sm text-white/80">
            Chapter {currentChapterIndex + 1} of {chapters.length}
          </span>
          <button
            onClick={onNextChapter}
            disabled={currentChapterIndex === chapters.length - 1}
            className="rounded-lg bg-white/20 px-4 py-2 transition-colors hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next ⏭️
          </button>
        </div>

        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={(e) => onSeek(parseFloat(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/30"
          />
          <div className="flex justify-between text-sm text-white/80">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {!isPremiumUser && (
          <div className="mt-4 rounded-lg bg-yellow-500 p-3">
            <p className="text-sm font-medium text-white">
              ⚠️ Free users can only listen to 10 seconds. Upgrade for full
              access!
            </p>
          </div>
        )}
      </div>

      {chapters.length > 1 && (
        <div className="mt-4">
          <p className="mb-3 text-sm font-semibold text-gray-700">
            Select Chapter:
          </p>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
            {chapters.map((chapter, index) => (
              <button
                key={chapter.id}
                onClick={() => onChapterChange(index)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  currentChapterIndex === index
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200",
                )}
              >
                Ch. {chapter.chapterNumber}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
