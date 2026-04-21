"use client";

import Image from "next/image";
import { cn } from "@/utils/tailwind";

interface ImageModalProps {
  imageUrl: string | null;
  onClose: () => void;
  className?: string;
}

export function ImageModal({ imageUrl, onClose, className }: ImageModalProps) {
  if (!imageUrl) return null;

  return (
    <div
      className="bg-opacity-75 fixed inset-0 z-50 flex items-center justify-center bg-black p-4"
      onClick={onClose}
    >
      <div className={cn("relative max-h-full max-w-4xl", className)}>
        <Image
          src={imageUrl}
          alt="Payment proof"
          className="max-h-[90vh] max-w-full rounded-lg"
          unoptimized
          width={1200}
          height={800}
        />
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full bg-white p-2 text-gray-900 transition-colors hover:bg-gray-100"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
