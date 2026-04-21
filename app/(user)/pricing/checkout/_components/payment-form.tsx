"use client";

import { cn } from "@/utils/tailwind";

import { PaymentProofUpload } from "./payment-proof-upload";
import { TransactionReferenceInput } from "./transaction-reference-input";
import { AdditionalNotesInput } from "./additional-notes-input";

import type { FormData } from "./checkout-types";

interface PaymentFormProps {
  formData: FormData;
  paymentProofPreview: string | null;
  isUploading: boolean;
  isSubmitting: boolean;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  className?: string;
}

export function PaymentForm({
  formData,
  paymentProofPreview,
  isUploading,
  isSubmitting,
  onFileChange,
  onInputChange,
  onSubmit,
  onCancel,
  className,
}: PaymentFormProps) {
  const isDisabled = isSubmitting || isUploading || !paymentProofPreview;

  return (
    <form onSubmit={onSubmit} className={cn("space-y-6", className)}>
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-gray-900">
          Step 2: Upload Payment Proof
        </h2>

        <PaymentProofUpload
          previewUrl={paymentProofPreview}
          onFileChange={onFileChange}
        />

        <TransactionReferenceInput
          value={formData.transactionReference}
          onChange={onInputChange}
        />

        <AdditionalNotesInput value={formData.notes} onChange={onInputChange} />
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50 disabled:opacity-50"
          disabled={isSubmitting || isUploading}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isDisabled}
          className="rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-8 py-3 font-semibold text-white transition-all hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isUploading
            ? "Uploading..."
            : isSubmitting
              ? "Submitting..."
              : "Submit Payment"}
        </button>
      </div>
    </form>
  );
}
