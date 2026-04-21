export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  coverImageUrl: string;
  category: {
    id: number;
    name: string;
    slug: string;
    icon: string;
  };
  averageRating: number;
  isFavorite: boolean;
  _count: {
    reviews: number;
    favorites: number;
  };
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string;
}

export interface User {
  fullName: string;
  subscriptionTier: string;
}
