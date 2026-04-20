"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

interface Session {
  user: {
    id: string;
    email: string;
    fullName: string;
    subscriptionTier: string;
    subscriptionStatus: string;
  };
}

export default function PricingPage() {
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{
    subscriptionTier: string;
    subscriptionStatus: string;
    fullName: string;
  } | null>(null);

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
              console.log("User data", userData);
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
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch session:", error);
        setLoading(false);
      }
    }

    fetchSession();
  }, []);

  const handleSignOut = async () => {
    try {
      const response = await fetch("/api/auth/signout", {
        method: "POST",
      });
      if (response.ok) {
        window.location.href = "/";
      }
    } catch (error) {
      console.error("Sign out error", error);
    }
  };

  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      type: "FREE",
      description: "Perfect for exploring BookWise",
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

  const handleSelectPlan = (planType: string) => {
    if (!session) {
      router.push("/login?redirect=/pricing");
      return;
    }

    if (planType === "FREE") {
      return;
    }

    // Check fi user already has this plan or better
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

    // Redirect to payment page
    router.push(`/pricing/checkout?plan=${planType}`);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link href="/" className="flex items-center space-x-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-r from-indigo-600 to-purple-600">
                  <span className="text-xl font-bold text-white">B</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  BookWise
                </span>
              </Link>
              <div className="hidden items-center space-x-6 md:flex">
                <Link
                  href="/dashboard"
                  className="font-medium text-gray-600 hover:text-gray-900"
                >
                  Dashboard
                </Link>
                <Link
                  href="/books"
                  className="font-semibold text-gray-600 hover:text-indigo-700"
                >
                  Browse Books
                </Link>
                <Link
                  href="/favorites"
                  className="font-medium text-gray-600 hover:text-gray-900"
                >
                  My Favorites
                </Link>
                <Link
                  href="/pricing"
                  className="font-medium text-indigo-600 hover:text-gray-900"
                >
                  Pricing
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {loading && (
                <div className="mx-auto mb-12 w-fit rounded-2xl bg-linear-to-r from-indigo-600 to-purple-600 p-6 text-center text-white">
                  Loading...
                </div>
              )}

              {user ? (
                <>
                  <div className="hidden text-right md:block">
                    <p className="text-sm font-medium text-gray-900">
                      {user.fullName}
                    </p>
                    <p className="text-xs text-gray-600">
                      {user.subscriptionTier}
                    </p>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-5xl font-bold text-gray-900">
            Choose Your Plan
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-gray-600">
            Unlock unlimited access to thousands of book summaries and audio
            content
          </p>
        </div>

        {/* Current Plan Banner */}
        {loading && (
          <div className="mx-auto mb-12 w-fit rounded-2xl bg-linear-to-r from-indigo-600 to-purple-600 p-6 text-center text-white">
            Loading...
          </div>
        )}

        {session && session.user.subscriptionTier !== "FREE" && (
          <div className="mb-12 rounded-2xl bg-linear-to-r from-indigo-600 to-purple-600 p-6 text-center text-white">
            <p className="text-lg">
              Your current plan:{" "}
              <strong>{session.user.subscriptionTier}</strong> (
              {session.user.subscriptionStatus})
            </p>
          </div>
        )}

        {/* Plans Grid */}
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.type}
              className={`relative rounded-2xl border-2 bg-white shadow-xl transition-all hover:shadow-2xl ${
                plan.popular ? "scale-105 border-indigo-600" : "border-gray-200"
              } `}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform">
                  <span className="rounded-full bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-1 text-sm font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8">
                <h3 className="mb-2 text-2xl font-bold text-gray-900">
                  {plan.name}
                </h3>
                <p className="mb-6 text-sm text-gray-600">{plan.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-5xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-600">{plan.period}</p>
                  {plan.pricePerMonth && (
                    <p className="mt-1 font-semibold text-indigo-600">
                      {plan.pricePerMonth}
                    </p>
                  )}

                  {plan.savings && (
                    <p className="mt-1 text-sm font-semibold text-green-600">
                      {plan.savings}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => handleSelectPlan(plan.type)}
                  disabled={
                    plan.disabled ||
                    (session?.user.subscriptionTier === plan.type &&
                      session?.user.subscriptionStatus === "ACTIVE")
                  }
                  className={`mb-6 w-full rounded-lg py-3 font-semibold transition-all ${
                    plan.popular
                      ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg"
                      : plan.disabled
                        ? "cursor-not-allowed bg-gray-300 text-gray-600"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                  } `}
                >
                  {session?.user.subscriptionTier === plan.type &&
                  session?.user.subscriptionStatus === "ACTIVE"
                    ? "Current Plan"
                    : plan.buttonText}
                </button>

                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg
                        className="mt-0.5 mr-3 h-5 w-5 shrink-0 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                  {plan.limitations &&
                    plan.limitations.map((limitation, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          className="mt-0.5 mr-3 h-5 w-5 shrink-0 text-red-500"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                        <span className="text-sm text-gray-500">
                          {limitation}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mb-12 rounded-2xl bg-white p-12 shadow-xl">
          <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">
                How does the payment process work?
              </h3>
              <p className="text-gray-600">
                We currently accept bank transfer payments. After selecting a
                plan, you&apos;ll upload your payment proof, and our team will
                activate your subscription within 24 hours of verification.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">
                Can I cancel anytime?
              </h3>
              <p className="text-gray-600">
                Yes! Monthly and Yearly subscriptions can be cancelled anytime.
                Lifetime plans are one-time purchases with no recurring charges.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">
                What&apos;s included in all plans?
              </h3>
              <p className="text-gray-600">
                All paid plans include full access to 10,000+ book summaries,
                complete audio summaries, PDF downloads, and the ability to add
                books to favorites.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">
                How long does activation take?
              </h3>
              <p className="text-gray-600">
                Once you submit your payment proof, our team typically reviews
                and activates subscriptions within 24 hours during business
                days.
              </p>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="text-center">
          <p className="mb-4 text-gray-600">
            Trusted by thousands of learners worldwide
          </p>
          <div className="flex items-center justify-center space-x-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600">10,000+</div>
              <div className="text-sm text-gray-600">Book Summaries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600">50,000+</div>
              <div className="text-sm text-gray-600">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600">4.9/5</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
