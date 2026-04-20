import { OdinBooksLogo } from "@/components/common/odin-books-logo";

export function Footer() {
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
