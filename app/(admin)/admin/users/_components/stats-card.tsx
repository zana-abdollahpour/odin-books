import { cn } from "@/utils/tailwind";

interface StatsCardProps {
  title: string;
  value: number;
  color?: "gray" | "indigo" | "green";
  className?: string;
}

export function StatsCard({
  title,
  value,
  color = "gray",
  className,
}: StatsCardProps) {
  const colorClasses = {
    gray: "text-gray-900",
    indigo: "text-indigo-600",
    green: "text-green-600",
  };

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <div className="mb-1 text-sm text-gray-600">{title}</div>
      <div className={cn("text-3xl font-bold", colorClasses[color])}>
        {value}
      </div>
    </div>
  );
}
