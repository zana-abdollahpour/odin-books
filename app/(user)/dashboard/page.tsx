"use client";

import { useRouter } from "next/navigation";

import { getTierBenefits } from "./_helpers";

import { useUserProfile } from "./_hooks/use-user-profile";
import { useOrders } from "./_hooks/use-orders";

import { LoadingSpinner } from "./_components/loading-spinner";
import { NavigationBar } from "./_components/navigation-bar";
import { PendingOrderAlert } from "./_components/pending-order-alert";
import { SubscriptionCard } from "./_components/subscription-card";
import { PlanBenefits } from "./_components/plan-benefits";
import { UpgradePrompt } from "./_components/upgrade-prompt";
import { OrdersHistory } from "./_components/orders-history";
import { QuickActions } from "./_components/quick-actions";
import { StatsCard } from "./_components/stats-card";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useUserProfile();
  const { orders } = useOrders();

  if (loading) return <LoadingSpinner />;

  if (!user) {
    router.push("/login");
    return null;
  }

  const benefits = getTierBenefits(user.subscriptionTier);
  const pendingOrder = orders.find((o) => o.orderStatus === "PENDING");

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationBar user={user} />

      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Welcome back, {user.fullName}!
          </h1>
          <p className="mt-2 text-gray-600">
            Manage your subscription and track your learning progress
          </p>
        </div>

        <PendingOrderAlert pendingOrder={pendingOrder} />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <SubscriptionCard user={user} benefits={benefits} />
            <StatsCard user={user} />
          </div>

          <div className="space-y-6 lg:col-span-2">
            <PlanBenefits benefits={benefits} />
            <UpgradePrompt user={user} />
            <OrdersHistory orders={orders} />
            <QuickActions />
          </div>
        </div>
      </div>
    </div>
  );
}
