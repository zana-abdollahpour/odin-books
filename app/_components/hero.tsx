import { cn } from "@/utils/tailwind";
import Link from "next/link";

interface HeroStat {
  number: string;
  label: string;
  textColor: string;
}

const heroStats: HeroStat[] = [
  { number: "1000+", label: "Summaries", textColor: "text-indigo-600" },
  { number: "15min", label: "Per Book", textColor: "text-purple-600" },
  { number: "20+", label: "Categories", textColor: "text-pink-600" },
];

export function Hero() {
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
          {heroStats.map((heroStat, i) => (
            <div key={i} className="text-center">
              <div
                className={cn(
                  "text-3xl font-black md:text-4xl",
                  heroStat.textColor,
                )}
              >
                {heroStat.number}
              </div>
              <div className="text-sm font-medium text-gray-600 md:text-base">
                {heroStat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
