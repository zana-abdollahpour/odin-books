import { cn } from "@/utils/tailwind";

interface FormActionButtonsProps {
  onCancel: () => void;
  isLoading: boolean;
  submitLabel?: string;
  loadingLabel?: string;
  className?: string;
  cancelClassName?: string;
  submitClassName?: string;
}

export function FormActionButtons({
  onCancel,
  isLoading,
  submitLabel = "Create Book",
  loadingLabel = "Creating...",
  className,
  cancelClassName,
  submitClassName,
}: FormActionButtonsProps) {
  return (
    <div className={cn("flex items-center justify-end space-x-4", className)}>
      <button
        type="button"
        onClick={onCancel}
        className={cn(
          "rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50",
          cancelClassName,
        )}
        disabled={isLoading}
      >
        Cancel
      </button>
      <button
        type="submit"
        className={cn(
          "rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg disabled:opacity-50",
          submitClassName,
        )}
        disabled={isLoading}
      >
        {isLoading ? loadingLabel : submitLabel}
      </button>
    </div>
  );
}
