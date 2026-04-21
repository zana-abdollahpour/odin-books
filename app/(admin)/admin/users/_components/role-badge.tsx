import { cn } from "@/utils/tailwind";

interface RoleBadgeProps {
  role: string;
  className?: string;
}

export function RoleBadge({ role, className }: RoleBadgeProps) {
  const isAdmin = role === "ADMIN";

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
        isAdmin ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700",
        className,
      )}
    >
      {role}
    </span>
  );
}
