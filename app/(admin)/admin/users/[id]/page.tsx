"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import toast from "react-hot-toast";

import { LoadingSpinner } from "./_components/loading-spinner";
import { UserDetailsHeader } from "./_components/user-details-header";
import { ProfileCard } from "./_components/profile-card";
import { SubscriptionInfoCard } from "./_components/subscription-info-card";
import { ActivityStatsCard } from "./_components/activity-stats-card";
import { AccountInfoCard } from "./_components/account-info-card";
import { EditUserForm } from "./_components/edit-user-form";
import { FavoritesList } from "./_components/favorites-list";
import { ReadingHistoryList } from "./_components/reading-history-list";
import { ReviewsList } from "./_components/reviews-list";

import type { User, UserFormData } from "./_components/user-details-types";

export default function UserDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const userId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState<UserFormData>({
    fullName: "",
    role: "USER",
    subscriptionTier: "FREE",
    subscriptionStatus: "INACTIVE",
    emailVerified: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const fetchUser = useCallback(
    async function fetchUser() {
      try {
        const response = await fetch(`/api/admin/users/${userId}`);
        if (response.ok) {
          const data = await response.json();
          setUser(data);
          setFormData({
            fullName: data.fullName,
            role: data.role,
            subscriptionTier: data.subscriptionTier,
            subscriptionStatus: data.subscriptionStatus,
            emailVerified: data.emailVerified,
          });
        }
      } catch (error) {
        console.error("Failed to fetch user:", error);
        toast.error("Failed to load user data");
      } finally {
        setLoading(false);
      }
    },
    [userId],
  );

  useEffect(() => {
    fetchUser();
  }, [fetchUser, userId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setErrors({ general: data.error || "Failed to update user" });
        }
        setSaving(false);
        return;
      }

      toast.success("User updated successfully!");
      setEditing(false);
      fetchUser();
    } catch (err) {
      console.error(err);
      setErrors({ general: "An error occurred while updating the user" });
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (
      !confirm(
        "Are you sure you want to delete this user account? This action cannot be undone and will delete all their data including favorites, reading history, and reviews.",
      )
    ) {
      return;
    }

    setDeleting(true);
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Failed to delete user");
        setDeleting(false);
        return;
      }

      toast.success("User deleted successfully!");
      router.push("/admin/users");
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while deleting the user");
      setDeleting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner size="lg" className="min-h-screen" />;
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 text-6xl">👤</div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            User not found
          </h2>
          <p className="text-gray-600">
            The user you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl p-4">
      <UserDetailsHeader
        email={user.email}
        onBack={() => router.push("/admin/users")}
        onEdit={() => setEditing(true)}
        onDelete={handleDelete}
        isEditing={editing}
        isDeleting={deleting}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column */}
        <div className="space-y-6">
          <ProfileCard
            fullName={user.fullName}
            email={user.email}
            role={user.role}
            emailVerified={user.emailVerified}
          />
          <SubscriptionInfoCard
            subscriptionTier={user.subscriptionTier}
            subscriptionStatus={user.subscriptionStatus}
            subscriptionStartDate={user.subscriptionStartDate}
            subscriptionEndDate={user.subscriptionEndDate}
          />
          <ActivityStatsCard
            favorites={user._count.favorites}
            reviews={user._count.reviews}
            readingHistory={user._count.readingHistory}
            audioListenTime={user.audioListenTime}
          />
          <AccountInfoCard
            userId={user.id}
            createdAt={user.createdAt}
            updatedAt={user.updatedAt}
          />
        </div>

        {/* Right Column */}
        <div className="space-y-6 lg:col-span-2">
          {editing ? (
            <EditUserForm
              formData={formData}
              errors={errors}
              isSaving={saving}
              onChange={handleChange}
              onSubmit={handleSubmit}
              onCancel={() => {
                setEditing(false);
                setFormData({
                  fullName: user.fullName,
                  role: user.role,
                  subscriptionTier: user.subscriptionTier,
                  subscriptionStatus: user.subscriptionStatus,
                  emailVerified: user.emailVerified,
                });
              }}
            />
          ) : (
            <>
              <FavoritesList favorites={user.favorites} />
              <ReadingHistoryList readingHistory={user.readingHistory} />
              <ReviewsList reviews={user.reviews} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
