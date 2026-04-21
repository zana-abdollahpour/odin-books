"use client";

import { cn } from "@/utils/tailwind";

interface TransactionReferenceInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export function TransactionReferenceInput({
  value,
  onChange,
  className,
}: TransactionReferenceInputProps) {
  return (
    <div className={cn("mb-4", className)}>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Transaction Reference Number
      </label>
      <input
        type="text"
        name="transactionReference"
        value={value}
        onChange={onChange}
        placeholder="e.g., TXN123456789"
        className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500"
      />
      <p className="mt-1 text-xs text-gray-500">
        Optional: Reference number from your bank transfer
      </p>
    </div>
  );
}
