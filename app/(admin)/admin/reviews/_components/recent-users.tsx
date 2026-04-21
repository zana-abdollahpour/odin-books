"use client";

import { cn } from "@/utils/tailwind";

import type { User } from "./dashboard-types";

interface RecentUsersProps {
  users: User[];
  className?: string;
}

function getSubscriptionColor(tier: string): string {
  switch (tier) {
    case "LIFETIME":
      return "bg-purple-100 text-purple-700";
    case "YEARLY":
      return "bg-indigo-100 text-indigo-700";
    case "MONTHLY":
      return "bg-blue-100 text-blue-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export function RecentUsers({ users, className }: RecentUsersProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white shadow-sm",
        className,
      )}
    >
      <div className="border-b border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900">Recent Users</h2>
      </div>
      <div className="p-6">
        {users.length === 0 ? (
          <p className="py-8 text-center text-gray-500">No users yet</p>
        ) : (
          <div className="space-y-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between rounded-lg bg-gray-50 p-4 transition-colors hover:bg-gray-100"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">
                    {user.fullName || "No Name"}
                  </p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
                <div className="text-right">
                  <span
                    className={cn(
                      "inline-block rounded-full px-3 py-1 text-xs font-semibold",
                      getSubscriptionColor(user.subscriptionTier),
                    )}
                  >
                    {user.subscriptionTier}
                  </span>
                  <p className="mt-1 text-xs text-gray-500">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
