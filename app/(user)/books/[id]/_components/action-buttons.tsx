"use client";

import { cn } from "@/utils/tailwind";

interface ActionButtonsProps {
  isFavorite: boolean;
  isPremiumUser: boolean;
  onToggleFavorite: () => void;
  onDownloadPDF: () => void;
  className?: string;
}

export function ActionButtons({
  isFavorite,
  isPremiumUser,
  onToggleFavorite,
  onDownloadPDF,
  className,
}: ActionButtonsProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <button
        onClick={onToggleFavorite}
        className={cn(
          "w-full rounded-lg py-3 font-semibold transition-colors",
          isFavorite
            ? "bg-red-100 text-red-700 hover:bg-red-200"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200",
        )}
      >
        {isFavorite ? "❤️ Remove from Favorites" : "🤍 Add to Favorites"}
      </button>

      <button
        onClick={onDownloadPDF}
        disabled={!isPremiumUser}
        className={cn(
          "w-full rounded-lg py-3 font-semibold transition-colors",
          isPremiumUser
            ? "bg-indigo-600 text-white hover:bg-indigo-700"
            : "cursor-not-allowed bg-gray-300 text-gray-500",
        )}
      >
        {isPremiumUser ? "📥 Download PDF" : "🔒 Upgrade for PDF"}
      </button>
    </div>
  );
}
