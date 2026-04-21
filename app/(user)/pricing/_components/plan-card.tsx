"use client";

import { cn } from "@/utils/tailwind";

import type { Plan } from "./pricing-types";

interface PlanCardProps {
  plan: Plan;
  isCurrentPlan: boolean;
  onSelectPlan: (planType: string) => void;
  className?: string;
}

export function PlanCard({
  plan,
  isCurrentPlan,
  onSelectPlan,
  className,
}: PlanCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border-2 bg-white shadow-xl transition-all hover:shadow-2xl",
        plan.popular ? "scale-105 border-indigo-600" : "border-gray-200",
        className,
      )}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform">
          <span className="rounded-full bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-1 text-sm font-semibold text-white">
            Most Popular
          </span>
        </div>
      )}

      <div className="p-8">
        <h3 className="mb-2 text-2xl font-bold text-gray-900">{plan.name}</h3>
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
          onClick={() => onSelectPlan(plan.type)}
          disabled={plan.disabled || isCurrentPlan}
          className={cn(
            "mb-6 w-full rounded-lg py-3 font-semibold transition-all",
            plan.popular
              ? "bg-linear-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg"
              : plan.disabled || isCurrentPlan
                ? "cursor-not-allowed bg-gray-300 text-gray-600"
                : "bg-gray-900 text-white hover:bg-gray-800",
          )}
        >
          {isCurrentPlan ? "Current Plan" : plan.buttonText}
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
                <span className="text-sm text-gray-500">{limitation}</span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
