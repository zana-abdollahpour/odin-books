import { cn } from "@/utils/tailwind";

interface FormTextareaProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  rows?: number;
  placeholder?: string;
  error?: string;
  className?: string;
  textareaClassName?: string;
}

export function FormTextarea({
  label,
  name,
  value,
  onChange,
  required = false,
  rows = 4,
  placeholder = "",
  error,
  className,
  textareaClassName,
}: FormTextareaProps) {
  return (
    <div className={className}>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label} {required && "*"}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        placeholder={placeholder}
        className={cn(
          "w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-indigo-500",
          error && "border-red-500 focus:ring-red-500",
          textareaClassName,
        )}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
