import { cn } from "@/utils/tailwind";

type Feature = {
  icon: string;
  title: string;
  desc: string;
  borderColor: string;
  bgColor: string;
};

const features: readonly Feature[] = [
  {
    icon: "📖",
    title: "Expert Summaries",
    desc: "Professional summaries capturing key insights from each book",
    borderColor: "border-indigo-200",
    bgColor: "bg-indigo-100",
  },
  {
    icon: "🎧",
    title: "Audio Narration",
    desc: "Listen on-the-go with high-quality AI-powered audio",
    borderColor: "border-purple-200",
    bgColor: "bg-purple-100",
  },
  {
    icon: "⚡",
    title: "Save Hours",
    desc: "Learn in 15 minutes what takes hours to read",
    borderColor: "border-pink-200",
    bgColor: "bg-pink-100",
  },
  {
    icon: "💡",
    title: "Key Insights",
    desc: "Actionable takeaways highlighted for quick reference",
    borderColor: "border-indigo-200",
    bgColor: "bg-indigo-100",
  },
  {
    icon: "📱",
    title: "Any Device",
    desc: "Seamless experience across web, mobile, and tablet",
    borderColor: "border-purple-200",
    bgColor: "bg-purple-100",
  },
  {
    icon: "⭐",
    title: "Best Selection",
    desc: "Curated collection of top-rated bestsellers",
    borderColor: "border-pink-200",
    bgColor: "bg-pink-100",
  },
];

export function Features() {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center md:mb-16 lg:mb-20">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:mb-6 md:text-4xl lg:text-5xl">
            Why Choose OdinBooks?
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-600 md:text-lg lg:text-xl">
            Everything you need to accelerate your learning journey
          </p>
        </div>
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {features.map((feature, i) => (
            <div
              key={i}
              className={cn(
                feature.borderColor,
                "rounded-2xl border-2 border-gray-100 p-6 transition-all duration-300 hover:shadow-xl md:p-8",
              )}
            >
              <div
                className={cn(
                  feature.bgColor,
                  "mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-2xl md:mb-6 md:h-16 md:w-16 md:text-3xl",
                )}
              >
                {feature.icon}
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-900 md:mb-4 md:text-2xl">
                {feature.title}
              </h3>
              <p className="text-base leading-relaxed text-gray-600 md:text-lg">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
