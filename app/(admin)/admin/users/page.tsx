"use client";

import { useState, useEffect } from "react";

import { LoadingSpinner } from "./_components/loading-spinner";
import { UsersPageHeader } from "./_components/users-page-header";
import { UsersStatsGrid } from "./_components/users-stats-grid";
import { UserFilterButtons } from "./_components/user-filter-buttons";
import { UsersTable } from "./_components/users-table";

import type { User, UserFilter } from "./_components/users-types";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<UserFilter>("all");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch("/api/admin/users");
        if (response.ok) {
          const data = await response.json();
          setUsers(data);
        }
      } catch (error) {
        console.error("Failed to fetch users", error);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    if (filter === "all") return true;
    if (filter === "admin") return user.role === "ADMIN";
    if (filter === "premium") return user.subscriptionTier !== "FREE";
    if (filter === "free") return user.subscriptionTier === "FREE";
    return true;
  });

  if (loading) {
    return <LoadingSpinner size="lg" className="min-h-screen" />;
  }

  return (
    <div className="p-4">
      <UsersPageHeader />

      <UsersStatsGrid users={users} />

      <UserFilterButtons currentFilter={filter} onFilterChange={setFilter} />

      <UsersTable users={filteredUsers} />
    </div>
  );
}
