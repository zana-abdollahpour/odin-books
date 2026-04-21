"use client";

import Image from "next/image";
import { cn } from "@/utils/tailwind";

interface CoverImageProps {
  coverImageUrl: string | null;
  title: string;
  className?: string;
}

export function CoverImage({
  coverImageUrl,
  title,
  className,
}: CoverImageProps) {
  if (!coverImageUrl) return null;

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <Image
        src={coverImageUrl}
        alt={title}
        className="w-full rounded-lg shadow-lg"
        unoptimized
        width={300}
        height={450}
      />
    </div>
  );
}
