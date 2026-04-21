import Link from "next/link";

import { getTierColor } from "../_helpers";
import type { TierBenefits, User } from "../_types";

interface SubscriptionCardProps {
  user: User;
  benefits: TierBenefits;
}

export function SubscriptionCard({ user, benefits }: SubscriptionCardProps) {
  return (
    <div
      className={`bg-linear-to-br ${getTierColor(user.subscriptionTier)} rounded-2xl p-8 text-white shadow-xl`}
    >
      <div className="mb-6">
        <p className="mb-2 text-sm text-white/80">Current Plan</p>
        <h2 className="text-3xl font-bold">{benefits.title}</h2>
      </div>

      <div className="mb-6 border-b border-white/20 pb-6">
        <p className="mb-1 text-sm text-white/80">Status</p>
        <p className="text-xl font-semibold">
          {user.subscriptionStatus === "ACTIVE"
            ? "✓ Active"
            : user.subscriptionStatus}
        </p>
      </div>

      {user.subscriptionEndDate && user.subscriptionTier !== "LIFETIME" && (
        <div className="mb-6 border-b border-white/20 pb-6">
          <p className="mb-1 text-sm text-white/80">Renews On</p>
          <p className="text-lg font-semibold">
            {new Date(user.subscriptionEndDate).toLocaleDateString()}
          </p>
        </div>
      )}

      {user.subscriptionTier === "FREE" && (
        <Link
          href="/pricing"
          className="block w-full rounded-lg bg-white py-3 text-center font-bold text-indigo-600 transition-colors hover:bg-gray-100"
        >
          Upgrade to Premium
        </Link>
      )}

      {user.subscriptionTier !== "FREE" &&
        user.subscriptionTier !== "LIFETIME" && (
          <Link
            href="/pricing"
            className="block w-full rounded-lg bg-white/20 py-3 text-center font-bold text-white transition-colors hover:bg-white/30"
          >
            Change Plan
          </Link>
        )}
    </div>
  );
}
