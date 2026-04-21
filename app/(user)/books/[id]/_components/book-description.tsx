import { cn } from "@/utils/tailwind";

interface BookDescriptionProps {
  description: string;
  className?: string;
}

export function BookDescription({
  description,
  className,
}: BookDescriptionProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-gray-200 bg-white p-8 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-4 text-2xl font-bold text-gray-900">About This Book</h2>
      <p className="leading-relaxed text-gray-700">{description}</p>
    </div>
  );
}
