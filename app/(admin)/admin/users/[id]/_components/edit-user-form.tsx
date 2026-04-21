"use client";

import { cn } from "@/utils/tailwind";

import { ErrorAlert } from "./error-alert";

import type { UserFormData } from "./user-details-types";

interface EditUserFormProps {
  formData: UserFormData;
  errors: Record<string, string>;
  isSaving: boolean;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  className?: string;
}

export function EditUserForm({
  formData,
  errors,
  isSaving,
  onChange,
  onSubmit,
  onCancel,
  className,
}: EditUserFormProps) {
  return (
    <form onSubmit={onSubmit} className={cn("space-y-6", className)}>
      <ErrorAlert message={errors.general} />

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-gray-900">
          Edit User Information
        </h2>
        <div className="space-y-4">
          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={onChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500"
            />
            {errors.fullName && (
              <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="roleSelection"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Role *
            </label>
            <select
              id="roleSelection"
              name="role"
              value={formData.role}
              onChange={onChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500"
            >
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="subscriptionTier"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Subscription Tier *
            </label>
            <select
              id="subscriptionTier"
              name="subscriptionTier"
              value={formData.subscriptionTier}
              onChange={onChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500"
            >
              <option value="FREE">Free</option>
              <option value="MONTHLY">Monthly</option>
              <option value="YEARLY">Yearly</option>
              <option value="LIFETIME">Lifetime</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="subscriptionStatus"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Subscription Status *
            </label>
            <select
              id="subscriptionStatus"
              name="subscriptionStatus"
              value={formData.subscriptionStatus}
              onChange={onChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500"
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="CANCELLED">Cancelled</option>
              <option value="EXPIRED">Expired</option>
            </select>
          </div>

          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="emailVerified"
              name="emailVerified"
              checked={formData.emailVerified}
              onChange={onChange}
              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500"
            />
            <label
              htmlFor="emailVerified"
              className="text-sm font-medium text-gray-700"
            >
              Email Verified
            </label>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end space-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50"
          disabled={isSaving}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg disabled:opacity-50"
          disabled={isSaving}
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
}
