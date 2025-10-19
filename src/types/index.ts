// Freecipies Blog Platform - TypeScript Type Definitions

export interface Image {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Category {
  id: number;
  slug: string;
  label: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  shortDescription: string;
  tldr: string;
  image?: Image;
  collectionTitle: string;
  numEntriesPerPage: number;
  isOnline: boolean;
  isFavorite: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  route: string;
}

export interface Author {
  id: number;
  slug: string;
  name: string;
  email: string;
  job?: string;
  metaTitle: string;
  metaDescription: string;
  shortDescription: string;
  tldr: string;
  image?: Image;
  bio?: any;
  isOnline: boolean;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
  route: string;
}

export interface Tag {
  id: number;
  slug: string;
  label: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  shortDescription: string;
  tldr: string;
  image?: Image;
  collectionTitle: string;
  numEntriesPerPage: number;
  isOnline: boolean;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
  route: string;
}

export interface Article {
  id: number;
  slug: string;
  type: 'article' | 'recipe';
  categorySlug: string;
  authorSlug: string;
  label: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl?: string;
  shortDescription: string;
  tldr: string;
  introduction?: string;
  summary?: string;
  image?: Image;
  cover?: Image;
  content?: any;
  recipe?: any;
  faqs?: any[];
  keywords?: string[];
  references?: any[];
  media?: any;
  isOnline: boolean;
  isFavorite: boolean;
  publishedAt?: string;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
  categoryLabel?: string;
  authorName?: string;
  tags?: Tag[];
  route: string;
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
