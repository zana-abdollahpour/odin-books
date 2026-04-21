import { cn } from "@/utils/tailwind";

import { Category } from "./book-information";

interface FormSelectProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  required?: boolean;
  options: Category[];
  error?: string;
  className?: string;
  selectClassName?: string;
  placeholder?: string;
}

export function FormSelect({
  label,
  name,
  value,
  onChange,
  required = false,
  options,
  error,
  className,
  selectClassName,
  placeholder = "Select a category",
}: FormSelectProps) {
  return (
    <div className={cn("", className)}>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && "*"}
      </label>
      <select
        title={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={cn(
          "w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500",
          error && "border-red-500 focus:ring-red-500",
          selectClassName,
        )}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
