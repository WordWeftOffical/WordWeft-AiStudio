
import type { Page } from './App';

export interface Author {
  id: number;
  name: string;
  avatarUrl: string;
  bio: string;
}

export interface Review {
  id: number;
  user: {
    name: string;
    avatarUrl: string;
  };
  rating: number;
  comment: string;
  sentiment: 'positive' | 'neutral' | 'negative';
}

export interface Chapter {
  id: number;
  title: string;
  wordCount: number;
  content: string; // This would be more complex (e.g., structured JSON) in a real app
  isReleased: boolean;
}

export interface Book {
  id: number;
  title: string;
  author: Author;
  coverUrl: string;
  rating: number;
  reviewsCount: number;
  genres: string[];
  tags: string[];
  summary: string;
  chapters: Chapter[];
  status: 'Completed' | 'Ongoing';
}

export type NavigateTo = (page: Page) => void;
