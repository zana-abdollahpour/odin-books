"use client";

import Image from "next/image";
import { cn } from "@/utils/tailwind";

interface PaymentProofUploadProps {
  previewUrl: string | null;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export function PaymentProofUpload({
  previewUrl,
  onFileChange,
  className,
}: PaymentProofUploadProps) {
  return (
    <div className={cn("mb-4", className)}>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        Payment Screenshot/Receipt *
      </label>
      <div className="rounded-lg border-2 border-dashed border-gray-300 p-6 text-center transition-colors hover:border-indigo-500">
        <input
          type="file"
          accept="image/*"
          onChange={onFileChange}
          className="hidden"
          id="payment-proof"
          required
        />
        <label htmlFor="payment-proof" className="cursor-pointer">
          {previewUrl ? (
            <div>
              <Image
                src={previewUrl}
                alt="Payment proof"
                className="mx-auto mb-3 max-h-64 rounded-lg"
                unoptimized
                width={400}
                height={300}
              />
              <p className="text-sm text-gray-600">Click to change image</p>
            </div>
          ) : (
            <div>
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 48 48"
              >
                <path
                  d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="mt-2 text-sm text-gray-600">
                Click to upload payment proof
              </p>
              <p className="text-xs text-gray-500">PNG, JPG up to 5MB</p>
            </div>
          )}
        </label>
      </div>
    </div>
  );
}
