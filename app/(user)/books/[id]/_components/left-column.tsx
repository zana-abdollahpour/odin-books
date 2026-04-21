import { cn } from "@/utils/tailwind";

import { BookCover } from "./book-cover";
import { CategoryBadge } from "./category-badge";
import { StarRating } from "./star-rating";
import { ActionButtons } from "./action-buttons";
import { UpgradePrompt } from "./upgrade-prompt";

interface LeftColumnProps {
  coverImageUrl: string | null;
  title: string;
  categoryIcon: string | null;
  categoryName: string;
  author: string;
  averageRating: number;
  reviewsCount: number;
  isFavorite: boolean;
  isPremiumUser: boolean;
  onToggleFavorite: () => void;
  onDownloadPDF: () => void;
  className?: string;
}

export function LeftColumn({
  coverImageUrl,
  title,
  categoryIcon,
  categoryName,
  author,
  averageRating,
  reviewsCount,
  isFavorite,
  isPremiumUser,
  onToggleFavorite,
  onDownloadPDF,
  className,
}: LeftColumnProps) {
  return (
    <div className={cn("lg:col-span-1", className)}>
      <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <BookCover coverImageUrl={coverImageUrl} title={title} />

        <div className="mb-4">
          <CategoryBadge icon={categoryIcon} name={categoryName} />
        </div>

        <h1 className="mb-2 text-2xl font-bold text-gray-900">{title}</h1>
        <p className="mb-4 text-lg text-gray-600">by {author}</p>

        <div className="mb-4 flex items-center justify-between">
          <StarRating rating={Math.round(averageRating)} />
          <span className="text-sm text-gray-600">{reviewsCount} reviews</span>
        </div>

        <ActionButtons
          isFavorite={isFavorite}
          isPremiumUser={isPremiumUser}
          onToggleFavorite={onToggleFavorite}
          onDownloadPDF={onDownloadPDF}
        />

        {!isPremiumUser && <UpgradePrompt />}
      </div>
    </div>
  );
}
