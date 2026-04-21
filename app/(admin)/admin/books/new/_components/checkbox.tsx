import { cn } from "@/utils/tailwind";

interface CheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  description?: string;
  className?: string;
  labelClassName?: string;
}

export function Checkbox({
  id,
  label,
  checked,
  onChange,
  description,
  className,
  labelClassName,
}: CheckboxProps) {
  return (
    <div className={cn("flex items-center space-x-3", className)}>
      <input
        type="checkbox"
        id={id}
        name={id}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
      />
      <label
        htmlFor={id}
        className={cn("text-sm font-medium text-gray-700", labelClassName)}
      >
        {label}
      </label>
      {description && (
        <span className="text-xs text-gray-500">{description}</span>
      )}
    </div>
  );
}
