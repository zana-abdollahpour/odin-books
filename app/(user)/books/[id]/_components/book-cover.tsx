"use client";

import Image from "next/image";
import { cn } from "@/utils/tailwind";

interface BookCoverProps {
  coverImageUrl: string | null;
  title: string;
  className?: string;
}

export function BookCover({ coverImageUrl, title, className }: BookCoverProps) {
  return (
    <div
      className={cn(
        "relative mb-4 h-96 overflow-hidden rounded-xl bg-gray-100",
        className,
      )}
    >
      {coverImageUrl ? (
        <Image src={coverImageUrl} alt={title} fill className="object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center text-gray-400">
          <span className="text-8xl">📖</span>
        </div>
      )}
    </div>
  );
}
