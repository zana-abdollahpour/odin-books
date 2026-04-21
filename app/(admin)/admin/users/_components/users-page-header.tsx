import { cn } from "@/utils/tailwind";

interface UsersPageHeaderProps {
  className?: string;
}

export function UsersPageHeader({ className }: UsersPageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <h1 className="text-3xl font-bold text-gray-900">Users</h1>
      <p className="mt-2 text-gray-600">
        Manage user accounts and subscriptions
      </p>
    </div>
  );
}
