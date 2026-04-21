"use client";

import Image from "next/image";
import { cn } from "@/utils/tailwind";

interface PaymentProofProps {
  paymentProofUrl: string | null;
  onImageClick: (url: string) => void;
  className?: string;
}

export function PaymentProof({
  paymentProofUrl,
  onImageClick,
  className,
}: PaymentProofProps) {
  if (!paymentProofUrl) return null;

  return (
    <div className={cn("rounded-lg bg-gray-50 p-4", className)}>
      <h4 className="mb-2 font-semibold text-gray-900">Payment Proof</h4>
      <Image
        src={paymentProofUrl}
        alt="Payment proof"
        className="h-32 w-full cursor-pointer rounded-lg object-cover transition-opacity hover:opacity-90"
        onClick={() => onImageClick(paymentProofUrl)}
        unoptimized
        width={400}
        height={200}
      />
      <button
        onClick={() => window.open(paymentProofUrl, "_blank")}
        className="mt-2 text-xs text-indigo-600 transition-colors hover:text-indigo-800"
      >
        View Full Size →
      </button>
    </div>
  );
}
