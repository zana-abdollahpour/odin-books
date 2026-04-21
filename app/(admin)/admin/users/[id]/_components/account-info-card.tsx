import { cn } from "@/utils/tailwind";

interface AccountInfoCardProps {
  userId: string;
  createdAt: string;
  updatedAt: string;
  className?: string;
}

export function AccountInfoCard({
  userId,
  createdAt,
  updatedAt,
  className,
}: AccountInfoCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h3 className="mb-4 text-lg font-bold text-gray-900">Account Info</h3>
      <div className="space-y-3">
        <div>
          <p className="text-sm text-gray-600">User ID</p>
          <code className="rounded bg-gray-100 px-2 py-1 text-xs text-gray-900">
            {userId}
          </code>
        </div>
        <div>
          <p className="text-sm text-gray-600">Joined</p>
          <p className="font-semibold text-gray-900">
            {new Date(createdAt).toLocaleDateString()}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Last Updated</p>
          <p className="font-semibold text-gray-900">
            {new Date(updatedAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}
