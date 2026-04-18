"use client";

import { useRouter } from "next/navigation";

import { getTierBenefits } from "./helpers";

import { useUserProfile } from "./hooks/use-user-profile";
import { useOrders } from "./hooks/use-orders";

import { LoadingSpinner } from "./components/loading-spinner";
import { NavigationBar } from "./components/navigation-bar";
import { PendingOrderAlert } from "./components/pending-order-alert";
import { SubscriptionCard } from "./components/subscription-card";
import { PlanBenefits } from "./components/plan-benefits";
import { UpgradePrompt } from "./components/upgrade-prompt";
import { OrdersHistory } from "./components/orders-history";
import { QuickActions } from "./components/quick-actions";
import { StatsCard } from "./components/stats-card";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading } = useUserProfile();
  const { orders } = useOrders();

  const handleSignOut = async () => {
    try {
      const response = await fetch("/api/auth/signout", { method: "POST" });
      if (response.ok) {
        window.location.href = "/";
      }
    } catch (error) {
      console.error("Sign out error", error);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!user) {
    router.push("/login");
    return null;
  }

  const benefits = getTierBenefits(user.subscriptionTier);
  const pendingOrder = orders.find((o) => o.orderStatus === "PENDING");

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationBar user={user} onSignOut={handleSignOut} />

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
