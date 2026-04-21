export interface PlanDetails {
  name: string;
  price: string;
  amount: number;
}

export interface FormData {
  transactionReference: string;
  notes: string;
}

export type PlanType = "MONTHLY" | "YEARLY" | "LIFETIME";
