import Link from "next/link";

import { cn } from "@/utils/tailwind";

const features: {
  icon: string;
  title: string;
  desc: string;
  borderColor: string;
  bgColor: string;
}[] = [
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
    desc: "Action able takeaways highlighted for quick reference",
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
] as const;

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-white">
      {/* Navigation  */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
        <div className="container mx-auto p-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center space-x-2 text-[1.25rem]"
            >
              <div
                className={cn(
                  "flex size-10 items-center justify-center rounded-xl shadow-lg",
                  "bg-linear-to-r from-indigo-600 to-purple-600",
                )}
              >
                <span className="font-bold text-white">OB</span>
              </div>
              <div>
                <span
                  className={cn(
                    "bg-clip-text font-bold text-transparent",
                    "bg-linear-to-r from-indigo-600 to-purple-600",
                  )}
                >
                  OdinBooks
                </span>
              </div>
            </Link>

            <div className="flex items-center space-x-6">
              <Link
                href="/login"
                className="font-medium text-gray-700 transition-colors hover:text-indigo-600"
              >
                Sign In
              </Link>

              <Link
                href="/register"
                className={cn(
                  "rounded-lg px-6 py-2.5 transition-all hover:scale-[99%] hover:shadow-lg",
                  "bg-linear-to-r from-indigo-600 to-purple-600 font-semibold text-white",
                )}
              >
                Get Started FREE!
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-linear-to-br from-indigo-50 via-white to-purple-50 py-24">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <div className="mb-6 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
            📚 Over 1000+ Book Summaries Available
          </div>
          <h1 className="mb-8 text-6xl leading-tight font-extrabold text-gray-900 md:text-7xl">
            Learn from the best books in
            <br />
            <span className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              just 15 minutes
            </span>
          </h1>
          <p className="mx-auto mb-12 max-w-3xl text-2xl leading-relaxed text-gray-600">
            Get key insights from bestselling books. Read or listen anytime,
            anywhere.
          </p>
          <div className="mb-16 flex justify-center gap-4">
            <Link
              href="/register"
              className={cn(
                "transform rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 px-10 py-5",
                "text-lg font-bold text-white shadow-2xl transition-all hover:scale-105 hover:shadow-indigo-500/50",
              )}
            >
              Start Free Today
            </Link>
            <Link
              href="/books"
              className={cn(
                "border-gray-300 bg-white px-10 py-5 text-lg font-bold text-gray-900",
                "rounded-xl border-2 transition-all hover:border-indigo-400 hover:bg-gray-50",
              )}
            >
              Browse Library
            </Link>
          </div>
          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-12 border-t-2 border-gray-200 pt-12">
            <div>
              <div className="text-4xl font-black text-indigo-600">1000+</div>
              <div className="font-medium text-gray-600">Summaries</div>
            </div>
            <div>
              <div className="text-4xl font-black text-purple-600">15min</div>
              <div className="font-medium text-gray-600">Per Book</div>
            </div>
            <div>
              <div className="text-4xl font-black text-pink-600">20+</div>
              <div className="font-medium text-gray-600">Categories</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="mb-20 text-center">
            <h2 className="mb-6 text-5xl font-bold text-gray-900">
              Why Choose BookWise?
            </h2>
            <p className="mx-auto max-w-2xl text-xl text-gray-600">
              Everything you need to accelerate your learning journey
            </p>
          </div>
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
            {features.map((feature, i) => (
              <div
                key={i}
                className={cn(
                  feature.borderColor,
                  "rounded-2xl border-2 border-gray-100 p-8 transition-all duration-300 hover:shadow-xl",
                )}
              >
                <div
                  className={cn(
                    feature.bgColor,
                    "mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl",
                  )}
                >
                  {feature.icon}
                </div>
                <h3 className="mb-4 text-2xl font-bold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-lg leading-relaxed text-gray-600">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 py-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-8 text-5xl font-bold text-white md:text-6xl">
            Start Learning Today
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-2xl text-indigo-100">
            Join thousands growing their knowledge daily
          </p>
          <Link
            href="/register"
            className={cn(
              "bg-white px-12 py-6 text-xl font-bold text-indigo-600 shadow-2xl",
              "inline-block transform rounded-xl transition-all hover:scale-105 hover:shadow-white/30",
            )}
          >
            Get Started Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-16 text-gray-400">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6 flex items-center justify-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-r from-indigo-600 to-purple-600">
              <span className="text-xl font-bold text-white">B</span>
            </div>
            <span className="text-2xl font-bold text-white">BookWise</span>
          </div>
          <p className="mb-8 text-lg">
            Learn from the world&apos;s best books in just 15 minutes.
          </p>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} BookWise. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
