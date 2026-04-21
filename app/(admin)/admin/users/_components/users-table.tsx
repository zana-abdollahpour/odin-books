import { cn } from "@/utils/tailwind";

import { UsersTableHeader } from "./users-table-header";
import { UserRow } from "./user-row";
import { EmptyUsersState } from "./empty-users-state";

import type { User } from "./users-types";

interface UsersTableProps {
  users: User[];
  className?: string;
}

export function UsersTable({ users, className }: UsersTableProps) {
  if (users.length === 0) {
    return <EmptyUsersState />;
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm",
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <UsersTableHeader />
          <tbody className="divide-y divide-gray-200">
            {users.map((user) => (
              <UserRow key={user.id} user={user} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
