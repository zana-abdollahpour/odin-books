import Link from "next/link";
import { cn } from "@/utils/tailwind";

import { UserAvatar } from "./user-avatar";
import { RoleBadge } from "./role-badge";
import { SubscriptionTierBadge } from "./subscription-tier-badge";
import { SubscriptionStatusBadge } from "./subscription-status-badge";
import { UserActivity } from "./user-activity";

import type { User } from "./users-types";

interface UserRowProps {
  user: User;
  className?: string;
}

export function UserRow({ user, className }: UserRowProps) {
  return (
    <tr className={cn("hover:bg-gray-50", className)}>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <UserAvatar name={user.fullName} />
          <div className="ml-3">
            <div className="font-semibold text-gray-900">{user.fullName}</div>
            {user.emailVerified && (
              <span className="text-xs text-green-600">✓ Verified</span>
            )}
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-600">{user.email}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <RoleBadge role={user.role} />
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <SubscriptionTierBadge tier={user.subscriptionTier} />
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <SubscriptionStatusBadge status={user.subscriptionStatus} />
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <UserActivity
          favorites={user._count?.favorites || 0}
          reviews={user._count?.reviews || 0}
        />
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-600">
          {new Date(user.createdAt).toLocaleDateString()}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <Link
          href={`/admin/users/${user.id}`}
          className="text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-900"
        >
          View Details
        </Link>
      </td>
    </tr>
  );
}
