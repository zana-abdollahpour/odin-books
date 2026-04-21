import Link from "next/link";

import { User } from "../_types";

interface UpgradePromptProps {
  user: User;
}

export function UpgradePrompt({ user }: UpgradePromptProps) {
  if (user.subscriptionTier !== "FREE") return null;

  return (
    <div className="mt-8 rounded-xl border border-indigo-200 bg-linear-to-r from-indigo-50 to-purple-50 p-6">
      <h3 className="mb-2 text-xl font-bold text-gray-900">
        Ready to Unlock Full Access?
      </h3>
      <p className="mb-4 text-gray-700">
        Upgrade to premium and get unlimited access to 10,000+ book summaries,
        full audio, and PDF downloads.
      </p>
      <Link
        href="/pricing"
        className="inline-block rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white hover:shadow-lg"
      >
        View Plans & Pricing
      </Link>
    </div>
  );
}
