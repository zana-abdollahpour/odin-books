"use client";

import { cn } from "@/utils/tailwind";

interface AdditionalNotesInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  className?: string;
}

export function AdditionalNotesInput({
  value,
  onChange,
  className,
}: AdditionalNotesInputProps) {
  return (
    <div className={cn("", className)}>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Additional Notes
      </label>
      <textarea
        name="notes"
        value={value}
        onChange={onChange}
        rows={3}
        placeholder="Any additional information..."
        className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  );
}
