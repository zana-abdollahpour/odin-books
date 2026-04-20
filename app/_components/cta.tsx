import { cn } from "@/utils/tailwind";

import Link from "next/link";

export function CTA() {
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
