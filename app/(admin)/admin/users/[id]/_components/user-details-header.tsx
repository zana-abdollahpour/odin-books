"use client";

import { cn } from "@/utils/tailwind";

interface UserDetailsHeaderProps {
  email: string;
  onBack: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  isEditing: boolean;
  isDeleting?: boolean;
  className?: string;
}

export function UserDetailsHeader({
  email,
  onBack,
  onEdit,
  onDelete,
  isEditing,
  isDeleting,
  className,
}: UserDetailsHeaderProps) {
  return (
    <div className={cn("mb-8 flex items-center justify-between", className)}>
      <div>
        <h1 className="text-3xl font-bold text-gray-900">User Details</h1>
        <p className="mt-2 text-gray-600">{email}</p>
      </div>
      <div className="flex items-center space-x-3">
        {!isEditing && (
          <>
            {onEdit && (
              <button
                onClick={onEdit}
                className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Edit User
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                disabled={isDeleting}
                className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Delete User"}
              </button>
            )}
          </>
        )}
        <button
          onClick={onBack}
          className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
        >
          Back to Users
        </button>
      </div>
    </div>
  );
}
