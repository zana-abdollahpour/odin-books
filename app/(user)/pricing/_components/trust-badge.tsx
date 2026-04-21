import { cn } from "@/utils/tailwind";

interface TrustBadgeProps {
  value: string;
  label: string;
  className?: string;
}

export function TrustBadge({ value, label, className }: TrustBadgeProps) {
  return (
    <div className={cn("text-center", className)}>
      <div className="text-3xl font-bold text-indigo-600">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}
