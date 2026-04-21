import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

import { DashboardHeader } from "./_components/dashboard-header";
import { StatsGrid } from "./_components/stats-grid";
import { RecentActivityGrid } from "./_components/recent-activity-grid";
import { QuickActions } from "./_components/quick-actions";

import type { DashboardStats, User, Book } from "./_components/dashboard-types";

export default async function AdminDashboardPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const [
    totalBooks,
    totalUsers,
    totalCategories,
    paidSubscriptions,
    recentUsers,
    recentBooks,
  ] = await Promise.all([
    prisma.book.count(),
    prisma.user.count(),
    prisma.category.count(),
    prisma.user.count({
      where: {
        subscriptionTier: {
          in: ["MONTHLY", "YEARLY", "LIFETIME"],
        },
      },
    }),
    prisma.user.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        fullName: true,
        email: true,
        subscriptionTier: true,
        createdAt: true,
      },
    }),
    prisma.book.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        author: true,
        isPublished: true,
        createdAt: true,
      },
    }),
  ]);

  const stats: DashboardStats = {
    totalBooks,
    totalUsers,
    totalCategories,
    paidSubscriptions,
  };

  return (
    <div className="p-8">
      <DashboardHeader adminName={session?.user?.name || null} />

      <StatsGrid stats={stats} />

      <RecentActivityGrid
        recentUsers={recentUsers as User[]}
        recentBooks={recentBooks as Book[]}
      />

      <QuickActions />
    </div>
  );
}
