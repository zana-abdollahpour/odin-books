export interface User {
  id: string;
  email: string;
  fullName: string;
  role: string;
  subscriptionTier: string;
  subscriptionStatus: string;
  subscriptionStartDate: string | null;
  subscriptionEndDate: string | null;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  audioListenTime: number;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  _count: {
    favorites: number;
    readingHistory: number;
    reviews: number;
  };
  favorites: any[];
  readingHistory: any[];
  reviews: any[];
}

export interface UserFormData {
  fullName: string;
  role: string;
  subscriptionTier: string;
  subscriptionStatus: string;
  emailVerified: boolean;
}
