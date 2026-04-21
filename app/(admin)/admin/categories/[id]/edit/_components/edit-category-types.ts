export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  displayOrder: number;
  isActive: boolean;
  _count?: {
    books: number;
  };
}

export interface EditCategoryFormData {
  name: string;
  description: string;
  icon: string;
  displayOrder: number;
  isActive: boolean;
}
