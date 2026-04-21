import { cn } from "@/utils/tailwind";

interface ProfileCardProps {
  fullName: string;
  email: string;
  role: string;
  emailVerified: boolean;
  className?: string;
}

export function ProfileCard({
  fullName,
  email,
  role,
  emailVerified,
  className,
}: ProfileCardProps) {
  const initial = fullName?.charAt(0).toUpperCase() || "?";

  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <div className="flex flex-col items-center">
        <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-r from-indigo-600 to-purple-600 text-4xl font-bold text-white">
          {initial}
        </div>
        <h2 className="text-center text-xl font-bold text-gray-900">
          {fullName}
        </h2>
        <p className="mt-1 text-sm text-gray-600">{email}</p>
        <div className="mt-4 flex flex-col items-center space-y-2">
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold",
              role === "ADMIN"
                ? "bg-red-100 text-red-700"
                : "bg-blue-100 text-blue-700",
            )}
          >
            {role}
          </span>
          {emailVerified && (
            <span className="text-xs text-green-600">✓ Email Verified</span>
          )}
        </div>
      </div>
    </div>
  );
}
