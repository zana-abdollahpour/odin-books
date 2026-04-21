import Link from "next/link";
import { cn } from "@/utils/tailwind";

interface UpgradePromptProps {
  className?: string;
}

export function UpgradePrompt({ className }: UpgradePromptProps) {
  return (
    <div
      className={cn(
        "mt-4 rounded-lg border border-yellow-200 bg-yellow-50 p-4",
        className,
      )}
    >
      <p className="mb-2 text-sm font-medium text-yellow-800">
        🔒 Limited Access
      </p>
      <p className="mb-3 text-xs text-yellow-700">
        You can only listen to 10 seconds of audio. Upgrade to premium for full
        access!
      </p>
      <Link
        href="/pricing"
        className="block w-full rounded-lg bg-yellow-600 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-yellow-700"
      >
        View Plans
      </Link>
    </div>
  );
}
