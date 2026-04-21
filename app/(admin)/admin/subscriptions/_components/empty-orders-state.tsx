import { cn } from "@/utils/tailwind";

interface EmptyOrdersStateProps {
  className?: string;
}

export function EmptyOrdersState({ className }: EmptyOrdersStateProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-12 text-center shadow-sm",
        className,
      )}
    >
      <p className="text-gray-500">No subscription orders found.</p>
    </div>
  );
}
