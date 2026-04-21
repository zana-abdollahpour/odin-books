"use client";

import { cn } from "@/utils/tailwind";

interface ErrorAlertProps {
  message: string;
  className?: string;
}

export function ErrorAlert({ message, className }: ErrorAlertProps) {
  if (!message) return null;

  return (
    <div
      className={cn(
        "rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700",
        className,
      )}
    >
      {message}
    </div>
  );
}
