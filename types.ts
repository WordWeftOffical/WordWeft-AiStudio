
export interface Book {
  id: string;
  title: string;
  author: Author;
  coverUrl: string;
  rating: number;
  genres: string[];
  summary: string;
  chapters: Chapter[];
}

export interface Author {
  id: string;
  name: string;
  avatarUrl: string;
  bio: string;
}

export interface Chapter {
  id: string;
  title: string;
  wordCount: number;
  content: string; // Simplified content for now
  released: boolean;
}

export interface Review {
  id: string;
  reviewer: {
    name: string;
    avatarUrl: string;
  };
  rating: number;
  text: string;
  timestamp: string;
}

export type Theme = 'light' | 'dark' | 'sepia';
