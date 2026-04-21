"use client";

import { cn } from "@/utils/tailwind";

interface InfoBoxProps {
  type: "info" | "warning" | "success" | "error";
  children: React.ReactNode;
  className?: string;
}

export function InfoBox({ type, children, className }: InfoBoxProps) {
  const styles = {
    info: "border-blue-200 bg-blue-50 text-blue-800",
    warning: "border-yellow-200 bg-yellow-50 text-yellow-800",
    success: "border-green-200 bg-green-50 text-green-800",
    error: "border-red-200 bg-red-50 text-red-800",
  };

  return (
    <div className={cn("rounded-lg border p-4", styles[type], className)}>
      <p className="text-sm">{children}</p>
    </div>
  );
}
