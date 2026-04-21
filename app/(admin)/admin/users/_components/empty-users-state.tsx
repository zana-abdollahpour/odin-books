import { cn } from "@/utils/tailwind";

interface EmptyUsersStateProps {
  className?: string;
}

export function EmptyUsersState({ className }: EmptyUsersStateProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm",
        className,
      )}
    >
      <div className="px-6 py-12 text-center">
        <p className="text-gray-500">No users found.</p>
      </div>
    </div>
  );
}
