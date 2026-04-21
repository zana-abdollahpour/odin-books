"use client";

import { cn } from "@/utils/tailwind";

interface StarRatingProps {
  rating: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function StarRating({
  rating,
  interactive = false,
  onRate,
  size = "md",
  className,
}: StarRatingProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };

  return (
    <div className={cn("flex items-center space-x-1", className)}>
      {[...Array(5)].map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => interactive && onRate && onRate(i + 1)}
          disabled={!interactive}
          className={cn(
            interactive
              ? "cursor-pointer transition-transform hover:scale-110"
              : "",
            i < rating ? "text-yellow-400" : "text-gray-300",
            sizeClasses[size],
          )}
        >
          ★
        </button>
      ))}
    </div>
  );
}
