// app/pricing/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import toast from "react-hot-toast";

import { NavigationHeader } from "./_components/navigation-header";
import { PricingPageHeader } from "./_components/pricing-page-header";
import { CurrentPlanBanner } from "./_components/current-plan-banner";
import { LoadingBanner } from "./_components/loading-banner";
import { PlansGrid } from "./_components/plans-grid";
import { FaqSection } from "./_components/faq-section";
import { TrustBadges } from "./_components/trust-badges";

import type { Session, User, Plan } from "./_components/pricing-types";

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    type: "FREE",
    description: "OdinBooks",
    features: [
      "Browse all books catalog",
      "Read book descriptions",
      "View table of contents",
      "Listen to ONLY 10 seconds of audio",
      "Add reviews and ratings",
      "Limited access",
    ],
    limitations: [
      "Cannot listen to full audio",
      "Cannot download PDFs",
      "No favorites feature",
    ],
    buttonText: "Current Plan",
    popular: false,
    disabled: true,
  },
  {
    name: "Monthly",
    price: "$9.99",
    period: "per month",
    type: "MONTHLY",
    description: "Full access with monthly flexibility",
    features: [
      "Full access to 10,000+ book summaries",
      "Read complete summaries online",
      "Listen to full audio summaries",
      "Download PDFs",
      "Add books to favorites",
      "Unlimited access",
      "Cancel anytime",
    ],
    buttonText: "Get Started",
    popular: false,
    disabled: false,
  },
  {
    name: "Yearly",
    price: "$60",
    period: "per year",
    type: "YEARLY",
    savings: "Save $59.88 vs Monthly",
    description: "Best value for serious learners",
    pricePerMonth: "$5.00/mo",
    features: [
      "Full access to 10,000+ book summaries",
      "Read complete summaries online",
      "Listen to full audio summaries",
      "Download PDFs",
      "Add books to favorites",
      "Unlimited access",
      "Priority support",
    ],
    buttonText: "Get Started",
    popular: true,
    disabled: false,
  },
  {
    name: "Lifetime",
    price: "$129.99",
    period: "one-time payment",
    type: "LIFETIME",
    savings: "Best long-term value",
    description: "Pay once, access forever",
    features: [
      "Full access to 10,000+ book summaries",
      "Read complete summaries online",
      "Listen to full audio summaries",
      "Download PDFs",
      "Add books to favorites",
      "Unlimited access",
      "Lifetime updates",
      "VIP support",
      "All future features included",
    ],
    buttonText: "Get Lifetime Access",
    popular: false,
    disabled: false,
  },
];

export default function PricingPage() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function fetchSession() {
      try {
        const sessionResponse = await fetch("/api/auth/session");
        if (sessionResponse.ok) {
          const sessionData = await sessionResponse.json();
          if (sessionData) {
            const profileResponse = await fetch("/api/user/profile");
            if (profileResponse.ok) {
              const userData = await profileResponse.json();
              setUser(userData);
              setSession({
                ...sessionData,
                user: {
                  ...sessionData.user,
                  subscriptionTier: userData.subscriptionTier,
                  subscriptionStatus: userData.subscriptionStatus,
                },
              });
            } else {
              setSession(sessionData);
            }
          } else {
            setSession(sessionData);
          }
        }
      } catch (error) {
        console.error("Failed to fetch session:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSession();
  }, []);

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

  const handleSelectPlan = (planType: string) => {
    if (!session) {
      router.push("/login?redirect=/pricing");
      return;
    }

    if (planType === "FREE") {
      return;
    }

    if (
      session.user.subscriptionTier === planType &&
      session.user.subscriptionStatus === "ACTIVE"
    ) {
      toast.error("You already have this plan active");
      return;
    }

    if (session.user.subscriptionTier === "LIFETIME") {
      toast.error("You already have lifetime access!");
      return;
    }

    router.push(`/pricing/checkout?plan=${planType}`);
  };

  const currentSubscriptionTier = session?.user.subscriptionTier || "FREE";
  const currentSubscriptionStatus =
    session?.user.subscriptionStatus || "ACTIVE";

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50">
      <NavigationHeader
        user={user}
        isLoading={loading}
        onSignOut={handleSignOut}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        <PricingPageHeader />

        {loading ? (
          <LoadingBanner />
        ) : (
          session &&
          session.user.subscriptionTier !== "FREE" && (
            <CurrentPlanBanner
              subscriptionTier={currentSubscriptionTier}
              subscriptionStatus={currentSubscriptionStatus}
            />
          )
        )}

        <PlansGrid
          plans={plans}
          currentSubscriptionTier={currentSubscriptionTier}
          currentSubscriptionStatus={currentSubscriptionStatus}
          onSelectPlan={handleSelectPlan}
        />

        <FaqSection />
        <TrustBadges />
      </div>
    </div>
  );
}
