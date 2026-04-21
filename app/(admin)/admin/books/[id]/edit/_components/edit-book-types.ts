export interface Category {
  id: number;
  name: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  categoryId: number;
  description: string;
  publicationYear: number | null;
  isbn: string | null;
  coverImageUrl: string | null;
  originalPdfUrl: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  summaryGenerated: boolean;
  audioGenerated: boolean;
}

export interface EditBookFormData {
  title: string;
  author: string;
  categoryId: string;
  description: string;
  publicationYear: string;
  isbn: string;
  isFeatured: boolean;
  isPublished: boolean;
}
