import { cn } from "@/utils/tailwind";

interface BankDetailsProps {
  amount: number;
  className?: string;
}

export function BankDetails({ amount, className }: BankDetailsProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-6 shadow-sm",
        className,
      )}
    >
      <h2 className="mb-4 text-xl font-bold text-gray-900">
        Step 1: Bank Transfer Details
      </h2>
      <div className="space-y-3 rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 p-6 text-white">
        <div className="flex justify-between">
          <span className="font-semibold">Bank Name:</span>
          <span>OdinBooks International Bank</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Account Name:</span>
          <span>OdinBooks LLC</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Account Number:</span>
          <span className="font-mono">1234567890</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Routing Number:</span>
          <span className="font-mono">987654321</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">SWIFT Code:</span>
          <span className="font-mono">BKWSUS33</span>
        </div>
        <div className="flex justify-between border-t border-white/20 pt-3">
          <span className="font-semibold">Amount to Transfer:</span>
          <span className="text-2xl font-bold">${amount} USD</span>
        </div>
      </div>
      <p className="mt-4 text-sm text-gray-600">
        Please make the transfer and keep the receipt/screenshot for upload in
        the next step.
      </p>
    </div>
  );
}
