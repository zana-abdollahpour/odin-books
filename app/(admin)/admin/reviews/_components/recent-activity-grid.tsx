import { cn } from "@/utils/tailwind";

import { RecentUsers } from "./recent-users";
import { RecentBooks } from "./recent-books";

import type { User, Book } from "./dashboard-types";

interface RecentActivityGridProps {
  recentUsers: User[];
  recentBooks: Book[];
  className?: string;
}

export function RecentActivityGrid({
  recentUsers,
  recentBooks,
  className,
}: RecentActivityGridProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-6 lg:grid-cols-2", className)}>
      <RecentUsers users={recentUsers} />
      <RecentBooks books={recentBooks} />
    </div>
  );
}
