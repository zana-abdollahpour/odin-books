import { cn } from "@/utils/tailwind";

interface UserAvatarProps {
  name: string;
  className?: string;
}

export function UserAvatar({ name, className }: UserAvatarProps) {
  const initial = name?.charAt(0).toUpperCase() || "?";

  return (
    <div
      className={cn(
        "flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-r from-indigo-600 to-purple-600 font-bold text-white",
        className,
      )}
    >
      {initial}
    </div>
  );
}
