import Link from "next/link";

import { cn } from "@/utils/tailwind";
import { OdinBooksLogo } from "@/components/common/odin-books-logo";

// Types
type Feature = {
  icon: string;
  title: string;
  desc: string;
  borderColor: string;
  bgColor: string;
};

// Constants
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

// Sub-components
function Navigation() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 md:p-4">
        <div className="flex items-center justify-between gap-4">
          <OdinBooksLogo className="h-8 w-auto md:h-10" />

          <div className="flex items-center gap-3 md:gap-6">
            <Link
              href="/login"
              className={cn(
                "rounded-lg px-4 py-2 text-sm transition-all hover:shadow-xs md:px-6 md:py-2.5 md:text-base",
                "bg-linear-to-r from-indigo-100 to-purple-100 font-semibold whitespace-nowrap text-gray-700",
              )}
            >
              Sign In
            </Link>

            <Link
              href="/register"
              className={cn(
                "hidden sm:block",
                "rounded-lg px-4 py-2 text-sm transition-all hover:scale-[99%] hover:shadow-lg md:px-6 md:py-2.5 md:text-base",
                "bg-linear-to-r from-indigo-600 to-purple-600 font-semibold whitespace-nowrap text-white",
              )}
            >
              Get Started FREE!
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function HeroStat({
  number,
  label,
  color,
}: {
  number: string;
  label: string;
  color: string;
}) {
  const colorClasses = {
    indigo: "text-indigo-600",
    purple: "text-purple-600",
    pink: "text-pink-600",
  };

  return (
    <div className="text-center">
      <div
        className={`text-3xl font-black ${colorClasses[color as keyof typeof colorClasses]} md:text-4xl`}
      >
        {number}
      </div>
      <div className="text-sm font-medium text-gray-600 md:text-base">
        {label}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="bg-linear-to-br from-indigo-50 via-white to-purple-50 py-12 md:py-16 lg:py-24">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-4 inline-block rounded-full bg-indigo-100 px-3 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm md:mb-6 md:px-4 md:py-2 md:text-sm">
          📚 Over 1000+ Book Summaries Available
        </div>

        <h1 className="mb-6 text-3xl leading-tight font-extrabold text-gray-900 md:mb-8 md:text-5xl lg:text-6xl xl:text-7xl">
          Learn from the best books in
          <br />
          <span className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            just 15 minutes
          </span>
        </h1>

        <p className="mx-auto mb-8 max-w-3xl text-base leading-relaxed text-gray-600 md:mb-12 md:text-xl lg:text-2xl">
          Get key insights from bestselling books. Read or listen anytime,
          anywhere.
        </p>

        <div className="mb-12 flex flex-col gap-4 px-4 sm:flex-row sm:justify-center md:mb-16 md:gap-6">
          <Link
            href="/register"
            className={cn(
              "transform rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-2xl transition-all hover:scale-105 hover:shadow-indigo-500/50 md:px-8 md:py-4 md:text-base lg:px-10 lg:py-5 lg:text-lg",
              "w-full sm:w-auto",
            )}
          >
            Start Free Today
          </Link>
          <Link
            href="/books"
            className={cn(
              "border-gray-300 bg-white px-6 py-3 text-sm font-bold text-gray-900",
              "rounded-xl border-2 transition-all hover:border-indigo-400 hover:bg-gray-50 md:px-8 md:py-4 md:text-base lg:px-10 lg:py-5 lg:text-lg",
              "w-full sm:w-auto",
            )}
          >
            Browse Library
          </Link>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-3 gap-4 border-t-2 border-gray-200 pt-8 md:gap-12 md:pt-12">
          <HeroStat number="1000+" label="Summaries" color="indigo" />
          <HeroStat number="15min" label="Per Book" color="purple" />
          <HeroStat number="20+" label="Categories" color="pink" />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div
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
  );
}

function Features() {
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
            <FeatureCard key={i} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 text-center">
        <h2 className="mb-6 text-3xl font-bold text-white md:mb-8 md:text-4xl lg:text-5xl xl:text-6xl">
          Start Learning Today
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-indigo-100 md:mb-10 md:text-xl lg:mb-12 lg:text-2xl">
          Join thousands growing their knowledge daily
        </p>
        <Link
          href="/register"
          className={cn(
            "bg-white px-8 py-4 text-base font-bold text-indigo-600 shadow-2xl",
            "inline-block transform rounded-xl transition-all hover:scale-105 hover:shadow-white/30 md:px-10 md:py-5 md:text-lg lg:px-12 lg:py-6 lg:text-xl",
          )}
        >
          Get Started Free
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 py-12 text-gray-400 md:py-16">
      <div className="container mx-auto px-4 text-center">
        <OdinBooksLogo className="mx-auto mb-4 h-8 w-fit md:h-10" />
        <p className="mb-6 text-sm md:mb-8 md:text-base lg:text-lg">
          Learn from the world&apos;s best books in just 15 minutes.
        </p>
        <p className="text-xs md:text-sm">
          &copy; {new Date().getFullYear()} OdinBooks. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Main component
export default function HomePage() {
  return (
    <div className="min-h-dvh bg-white">
      <Navigation />
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
}
