import type { TierBenefits } from "../_types";

interface PlanBenefitsProps {
  benefits: TierBenefits;
}

export function PlanBenefits({ benefits }: PlanBenefitsProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">
        Your Plan Includes
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {benefits.features.map((feature: string, index: number) => (
          <div key={index} className="flex items-start">
            <svg
              className="mt-0.5 mr-3 h-6 w-6 shrink-0 text-green-600"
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
            <span className="text-gray-700">{feature}</span>
          </div>
        ))}

        {benefits.limitations.map((limitation: string, index: number) => (
          <div key={index} className="flex items-start">
            <svg
              className="mt-0.5 mr-3 h-6 w-6 shrink-0 text-red-500"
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
            <span className="text-gray-500">{limitation}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
