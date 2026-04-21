"use client";

import { cn } from "@/utils/tailwind";

interface IconInputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  maxLength?: number;
  error?: string;
  className?: string;
}

export function IconInput({
  label,
  name,
  value,
  onChange,
  maxLength = 10,
  error,
  className,
}: IconInputProps) {
  return (
    <div className={cn("", className)}>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="flex items-center space-x-3">
        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          placeholder="📚"
          maxLength={maxLength}
          className={cn(
            "w-24 rounded-lg border border-gray-300 px-4 py-2 text-center text-2xl focus:border-transparent focus:ring-2 focus:ring-indigo-500",
            error && "border-red-500 focus:ring-red-500"
          )}
        />
        {value && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Preview:</span>
            <span className="text-3xl">{value}</span>
          </div>
        )}
      </div>
      <p className="mt-1 text-xs text-gray-500">
        Enter an emoji or short text (e.g., 📚, 💼, 🧠)
      </p>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
