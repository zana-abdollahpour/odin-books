import { formatListenTime } from "../_helpers";
import type { User } from "../_types";

interface StatsCardProps {
  user: User;
}

export function StatsCard({ user }: StatsCardProps) {
  return (
    <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-bold text-gray-900">Your Stats</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Total Listen Time</span>
          <span className="font-semibold text-gray-900">
            {formatListenTime(user.audioListenTime)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Member Since</span>
          <span className="font-semibold text-gray-900">
            {new Date(user.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
}
