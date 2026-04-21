import { cn } from "@/utils/tailwind";

interface CategoryBadgeProps {
  icon: string | null;
  name: string;
  className?: string;
}

export function CategoryBadge({ icon, name, className }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-indigo-100 px-2 py-1 text-xs font-semibold text-indigo-700",
        className,
      )}
    >
      {icon && <span className="mr-1">{icon}</span>}
      {name}
    </span>
  );
}
