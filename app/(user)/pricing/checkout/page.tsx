// app/pricing/checkout/page.tsx
"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import toast from "react-hot-toast";

import { LoadingSpinner } from "./_components/loading-spinner";
import { CheckoutPageHeader } from "./_components/checkout-page-header";
import { OrderSummary } from "./_components/order-summary";
import { BankDetails } from "./_components/bank-details";
import { PaymentForm } from "./_components/payment-form";

import type {
  PlanDetails,
  FormData,
  PlanType,
} from "./_components/checkout-types";

const PlanDetailsMap: Record<PlanType, PlanDetails> = {
  MONTHLY: { name: "Monthly Plan", price: "$9.99/month", amount: 9.99 },
  YEARLY: { name: "Yearly Plan", price: "$60/year ($5/mo)", amount: 60.0 },
  LIFETIME: {
    name: "Lifetime Plan",
    price: "$129.99 one-time",
    amount: 129.99,
  },
};

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planType = searchParams.get("plan") as PlanType | null;

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [paymentProofFile, setPaymentProofFile] = useState<File | null>(null);
  const [paymentProofPreview, setPaymentProofPreview] = useState<string | null>(
    null,
  );
  const [formData, setFormData] = useState<FormData>({
    transactionReference: "",
    notes: "",
  });

  const selectedPlan = planType ? PlanDetailsMap[planType] : null;

  useEffect(() => {
    if (!planType || !selectedPlan) {
      router.push("/pricing");
    }
  }, [planType, selectedPlan, router]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB");
        return;
      }

      if (!file.type.startsWith("image/")) {
        toast.error("Please upload an image file");
        return;
      }

      setPaymentProofFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPaymentProofPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!paymentProofFile) {
      toast.error("Please upload payment proof");
      return;
    }

    setSubmitting(true);

    try {
      setUploading(true);
      const uploadFormData = new FormData();
      uploadFormData.append("file", paymentProofFile);
      uploadFormData.append("type", "payment_proof");

      const uploadResponse = await fetch("/api/admin/upload", {
        method: "POST",
        body: uploadFormData,
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to upload payment proof");
      }

      const uploadData = await uploadResponse.json();
      setUploading(false);

      const orderResponse = await fetch("/api/subscription/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planType: planType,
          amount: selectedPlan?.amount,
          paymentProofUrl: uploadData.url,
          transactionReference: formData.transactionReference,
          notes: formData.notes,
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.error || "Failed to create order");
      }

      toast.success(
        "Payment submitted successfully! Our team will review and activate your subscription",
      );
      router.push("/dashboard");
    } catch (error) {
      console.error("Checkout error", error);
      toast.error("Failed to submit payment. Please try again.");
      setSubmitting(false);
      setUploading(false);
    }
  };

  const handleCancel = () => {
    router.push("/pricing");
  };

  if (!selectedPlan) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-4xl px-4">
        <CheckoutPageHeader />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <OrderSummary selectedPlan={selectedPlan} />
          </div>

          <div className="lg:col-span-2">
            <BankDetails amount={selectedPlan.amount} />

            <PaymentForm
              formData={formData}
              paymentProofPreview={paymentProofPreview}
              isUploading={uploading}
              isSubmitting={submitting}
              onFileChange={handleFileChange}
              onInputChange={handleInputChange}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
          <LoadingSpinner size="lg" />
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
