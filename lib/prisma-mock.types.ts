/* eslint-disable @typescript-eslint/no-explicit-any */

// Enums
export type UserRole = "USER" | "ADMIN";
export type SubscriptionTier = "FREE" | "MONTHLY" | "YEARLY" | "LIFETIME";
export type PlanType = "MONTHLY" | "YEARLY" | "LIFETIME";
export type PaymentStatus = "PENDING" | "SUCCEEDED" | "FAILED" | "REFUNDED";
export type OrderStatus = "PENDING" | "APPROVED" | "REJECTED" | "CANCELLED";
export type SettingType = "STRING" | "NUMBER" | "BOOLEAN" | "JSON";
export type SubscriptionStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "EXPIRED"
  | "CANCELLED";

// User Model
export interface User {
  id: string;
  email: string;
  passwordHash: string;
  fullName: string;
  role: UserRole;
  subscriptionTier: SubscriptionTier;
  subscriptionStatus: SubscriptionStatus;
  subscriptionStartDate: Date | null;
  subscriptionEndDate: Date | null;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  audioListenTime: number;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Category Model
export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  displayOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Book Model
export interface Book {
  id: number;
  title: string;
  slug: string;
  author: string;
  categoryId: number;
  description: string | null;
  coverImageUrl: string | null;
  originalPdfUrl: string | null;
  originalPdfPath: string | null;
  publicationYear: number | null;
  isbn: string | null;
  readingTimeMinutes: number;
  totalAudioDuration: number;
  averageRating: number;
  totalReviews: number;
  viewCount: number;
  isFeatured: boolean;
  isPublished: boolean;
  summaryGenerated: boolean;
  audioGenerated: boolean;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

// BookSummary Model
export interface BookSummary {
  id: number;
  bookId: number;
  mainSummary: string | null;
  keyTakeaways: any | null;
  fullSummary: string | null;
  tableOfContents: any | null;
  createdAt: Date;
  updatedAt: Date;
}

// BookChapter Model
export interface BookChapter {
  id: number;
  bookId: number;
  chapterNumber: number;
  chapterTitle: string;
  chapterSummary: string;
  audioUrl: string | null;
  audioDuration: number;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

// BookReview Model
export interface BookReview {
  id: number;
  bookId: number;
  userId: string;
  rating: number;
  reviewTitle: string | null;
  reviewText: string | null;
  isVerifiedPurchase: boolean;
  isApproved: boolean;
  helpfulCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// UserFavorite Model
export interface UserFavorite {
  id: number;
  userId: string;
  bookId: number;
  createdAt: Date;
}

// UserReadingHistory Model
export interface UserReadingHistory {
  id: number;
  userId: string;
  bookId: number;
  lastAccessed: Date;
  completionPercentage: number;
  audioPosition: number;
  createdAt: Date;
  updatedAt: Date;
}

// SubscriptionPlan Model
export interface SubscriptionPlan {
  id: number;
  planName: string;
  planType: PlanType;
  price: number;
  features: any | null;
  stripePriceId: string | null;
  isActive: boolean;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

// PaymentTransaction Model
export interface PaymentTransaction {
  id: number;
  userId: string;
  stripePaymentIntentId: string | null;
  amount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  planType: PlanType;
  metadata: any | null;
  createdAt: Date;
  updatedAt: Date;
}

// SubscriptionOrder Model
export interface SubscriptionOrder {
  id: number;
  userId: string;
  planType: PlanType;
  amount: number;
  currency: string;
  paymentMethod: string;
  paymentProofUrl: string | null;
  transactionReference: string | null;
  orderStatus: OrderStatus;
  approvedBy: string | null;
  approvedAt: Date | null;
  rejectedReason: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// AdminActivityLog Model
export interface AdminActivityLog {
  id: number;
  adminId: string;
  actionType: string;
  targetType: string;
  targetId: number | null;
  description: string | null;
  ipAddress: string | null;
  createdAt: Date;
}

// SystemSetting Model
export interface SystemSetting {
  id: number;
  settingKey: string;
  settingValue: string;
  settingType: SettingType;
  description: string | null;
  updatedAt: Date;
}

// Include types for relations
export interface BookWithRelations extends Book {
  category?: Category;
  createdBy?: User;
  summary?: BookSummary | null;
  chapters?: BookChapter[];
  reviews?: BookReview[];
  favorites?: UserFavorite[];
  readingHistory?: UserReadingHistory[];
}

export interface UserWithRelations extends User {
  booksCreated?: Book[];
  reviews?: BookReview[];
  favorites?: UserFavorite[];
  readingHistory?: UserReadingHistory[];
  paymentTransactions?: PaymentTransaction[];
  subscriptionsOrders?: SubscriptionOrder[];
  adminActivityLogs?: AdminActivityLog[];
}
