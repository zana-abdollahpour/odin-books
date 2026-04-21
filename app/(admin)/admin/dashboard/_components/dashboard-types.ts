export interface User {
  id: string;
  fullName: string | null;
  email: string;
  subscriptionTier: string;
  createdAt: Date;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isPublished: boolean;
  createdAt: Date;
}

export interface DashboardStats {
  totalBooks: number;
  totalUsers: number;
  totalCategories: number;
  paidSubscriptions: number;
}
