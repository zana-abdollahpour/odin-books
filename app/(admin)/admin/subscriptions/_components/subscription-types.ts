export interface SubscriptionOrder {
  id: number;
  planType: string;
  amount: string;
  currency: string;
  paymentMethod: string;
  paymentProofUrl: string | null;
  transactionReference: string | null;
  orderStatus: string;
  approvedBy: string | null;
  approvedAt: string | null;
  rejectedReason: string | null;
  notes: string | null;
  createdAt: string;
  user: {
    id: string;
    email: string;
    fullName: string;
    subscriptionTier: string;
    subscriptionStatus: string;
  };
}

export type FilterStatus = "ALL" | "PENDING" | "APPROVED" | "REJECTED";
