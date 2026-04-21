export interface Chapter {
  id: number;
  chapterNumber: number;
  chapterTitle: string;
  chapterSummary: string;
  audioUrl: string | null;
  audioDuration: number;
}

export interface Summary {
  mainSummary: string;
  tableOfContents: unknown;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  publicationYear: number | null;
  isbn: string | null;
  coverImageUrl: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  summaryGenerated: boolean;
  audioGenerated: boolean;
  category: {
    name: string;
  };
  summary: Summary | null;
  chapters: Chapter[];
}
