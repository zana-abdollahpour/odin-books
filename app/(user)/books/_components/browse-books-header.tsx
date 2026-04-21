import { cn } from "@/utils/tailwind";

interface BrowseBooksHeaderProps {
  className?: string;
}

export function BrowseBooksHeader({ className }: BrowseBooksHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h1 className="mb-2 text-4xl font-bold text-gray-900">Browse Books</h1>
      <p className="text-gray-600">
        Discover 10,000+ professional book summaries
      </p>
    </div>
  );
}
