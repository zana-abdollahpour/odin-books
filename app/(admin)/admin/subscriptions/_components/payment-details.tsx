import { cn } from "@/utils/tailwind";

interface PaymentDetailsProps {
  paymentMethod: string;
  transactionReference: string | null;
  className?: string;
}

export function PaymentDetails({
  paymentMethod,
  transactionReference,
  className,
}: PaymentDetailsProps) {
  return (
    <div className={cn("rounded-lg bg-gray-50 p-4", className)}>
      <h4 className="mb-2 font-semibold text-gray-900">Payment Details</h4>
      <div className="space-y-1 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Method:</span>
          <span className="font-medium">{paymentMethod}</span>
        </div>
        {transactionReference && (
          <div className="flex justify-between">
            <span className="text-gray-600">Reference:</span>
            <code className="rounded bg-white px-2 py-1 text-xs">
              {transactionReference}
            </code>
          </div>
        )}
      </div>
    </div>
  );
}
