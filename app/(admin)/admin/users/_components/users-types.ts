export interface User {
  id: string;
  email: string;
  fullName: string;
  role: string;
  subscriptionTier: string;
  subscriptionStatus: string;
  emailVerified: boolean;
  createdAt: string;
  _count?: {
    favorites: number;
    readingHistory: number;
    reviews: number;
  };
}

export type UserFilter = "all" | "admin" | "premium" | "free";
