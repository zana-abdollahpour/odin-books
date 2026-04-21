import { cn } from "@/utils/tailwind";

interface ActivityStatsCardProps {
  favorites: number;
  reviews: number;
  readingHistory: number;
  audioListenTime: number;
  className?: string;
}

export function ActivityStatsCard({
  favorites,
  reviews,
  readingHistory,
  audioListenTime,
  className,
}: ActivityStatsCardProps) {
  const formatListenTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h3 className="mb-4 text-lg font-bold text-gray-900">Activity</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Favorites</span>
          <span className="font-semibold text-gray-900">{favorites}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Reviews</span>
          <span className="font-semibold text-gray-900">{reviews}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Books Read</span>
          <span className="font-semibold text-gray-900">{readingHistory}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Listen Time</span>
          <span className="font-semibold text-gray-900">
            {formatListenTime(audioListenTime)}
          </span>
        </div>
      </div>
    </div>
  );
}
