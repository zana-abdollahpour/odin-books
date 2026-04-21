export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  coverImageUrl: string;
  originalPdfUrl: string | null;
  summary: {
    id: number;
    mainSummary: string | null;
    keyTakeaways: string;
    fullSummary: string | null;
    tableOfContents: string;
  } | null;
  chapters: Chapter[];
  category: {
    id: number;
    name: string;
    slug: string;
    icon: string;
  };
  reviews: Review[];
  averageRating: number;
  isFavorite: boolean;
  userSubscriptionTier: string;
  _count: {
    reviews: number;
    favorites: number;
  };
}

export interface Chapter {
  id: number;
  chapterNumber: number;
  chapterTitle: string;
  chapterSummary: string;
  audioUrl: string | null;
  audioDuration: number;
}

export interface Review {
  id: number;
  rating: number;
  reviewText: string | null;
  isVerifiedPurchase: boolean;
  createdAt: string;
  user: {
    id: string;
    fullName: string;
    email: string;
  };
}

export interface User {
  fullName: string;
  subscriptionTier: string;
}

export interface ReviewFormData {
  rating: number;
  comment: string;
}
