import { cn } from "@/utils/tailwind";

interface DashboardHeaderProps {
  adminName: string | null;
  className?: string;
}

export function DashboardHeader({
  adminName,
  className,
}: DashboardHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      <p className="mt-2 text-gray-600">Welcome back, {adminName || "Admin"}</p>
    </div>
  );
}
