import { cn } from "@/utils/tailwind";

interface LoadingBannerProps {
  className?: string;
}

export function LoadingBanner({ className }: LoadingBannerProps) {
  return (
    <div
      className={cn(
        "mx-auto mb-12 w-fit rounded-2xl bg-linear-to-r from-indigo-600 to-purple-600 p-6 text-center text-white",
        className,
      )}
    >
      Loading...
    </div>
  );
}
