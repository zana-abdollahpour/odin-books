export interface Favorite {
  id: number;
  bookId: number;
  createdAt: string;
  book: {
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
    _count: {
      reviews: number;
      favorites: number;
    };
  };
}

export interface User {
  fullName: string;
  subscriptionTier: string;
}
