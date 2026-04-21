export interface User {
  id: string;
  email: string;
  fullName: string;
  subscriptionTier: string;
  subscriptionStatus: string;
  subscriptionStartDate: string | null;
  subscriptionEndDate: string | null;
  audioListenTime: number;
  createdAt: string;
}

export interface SubscriptionOrder {
  id: number;
  planType: string;
  amount: string;
  orderStatus: string;
  createdAt: string;
}

export interface TierBenefits {
  title: string;
  features: string[];
  limitations: string[];
}
