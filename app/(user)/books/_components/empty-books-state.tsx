import { cn } from "@/utils/tailwind";

interface EmptyBooksStateProps {
  className?: string;
}

export function EmptyBooksState({ className }: EmptyBooksStateProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-gray-200 bg-white p-12 text-center",
        className,
      )}
    >
      <div className="mb-4 text-6xl">📚</div>
      <h3 className="mb-2 text-2xl font-bold text-gray-900">No books found</h3>
      <p className="text-gray-600">Try adjusting your search or filters</p>
    </div>
  );
}
