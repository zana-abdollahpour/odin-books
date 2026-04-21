import { cn } from "@/utils/tailwind";

interface UserActivityProps {
  favorites: number;
  reviews: number;
  className?: string;
}

export function UserActivity({
  favorites,
  reviews,
  className,
}: UserActivityProps) {
  return (
    <div className={cn("text-xs text-gray-600", className)}>
      <div>{favorites} favorites</div>
      <div>{reviews} reviews</div>
    </div>
  );
}
