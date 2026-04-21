"use client";

import Image from "next/image";
import { cn } from "@/utils/tailwind";

interface CurrentCoverImageProps {
  coverImageUrl: string;
  title: string;
  className?: string;
}

export function CurrentCoverImage({ coverImageUrl, title, className }: CurrentCoverImageProps) {
  return (
    <div className={cn("", className)}>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Current Cover Image
      </label>
      <Image
        src={coverImageUrl}
        alt={title}
        className="h-48 w-32 rounded-lg border object-cover"
        unoptimized
        width={128}
        height={192}
      />
    </div>
  );
}
