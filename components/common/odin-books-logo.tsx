import Link from "next/link";

import { cn } from "@/utils/tailwind";

type OdinBooksLogoProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href?: string;
  text?: string;
};

export function OdinBooksLogo({
  className,
  href,
  text = "OdinBooks",
  ...props
}: OdinBooksLogoProps) {
  return (
    <Link
      href={href || "/"}
      className={cn("flex items-center space-x-2 text-[1.25rem]", className)}
      {...props}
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
          {text}
        </span>
      </div>
    </Link>
  );
}
