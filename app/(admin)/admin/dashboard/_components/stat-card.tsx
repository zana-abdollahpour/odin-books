import { cn } from "@/utils/tailwind";

interface StatCardProps {
  title: string;
  value: number;
  icon: string;
  iconBgColor: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  icon,
  iconBgColor,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-lg",
            iconBgColor,
          )}
        >
          <span className="text-2xl">{icon}</span>
        </div>
      </div>
    </div>
  );
}
