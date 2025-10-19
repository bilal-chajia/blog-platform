import type { Recipe, Category, Author, Tag, APIResponse } from '../types';

const API_BASE_URL = import.meta.env.PUBLIC_API_URL || '/api';

export async function fetchRecipes(params?: {
  slug?: string;
  category?: string;
  author?: string;
  tag?: string;
  limit?: number;
  page?: number;
}): Promise<APIResponse<Recipe[]>> {
  const searchParams = new URLSearchParams();
  
  if (params?.slug) searchParams.set('slug', params.slug);
  if (params?.category) searchParams.set('category', params.category);
  if (params?.author) searchParams.set('author', params.author);
  if (params?.tag) searchParams.set('tag', params.tag);
  if (params?.limit) searchParams.set('limit', params.limit.toString());
  if (params?.page) searchParams.set('page', params.page.toString());

  const response = await fetch(`${API_BASE_URL}/recipes?${searchParams}`);
  return response.json();
}

export async function fetchRecipeBySlug(slug: string): Promise<APIResponse<Recipe>> {
  const response = await fetch(`${API_BASE_URL}/recipes?slug=${slug}`);
  return response.json();
}

export async function fetchCategories(slug?: string): Promise<APIResponse<Category[]>> {
  const url = slug 
    ? `${API_BASE_URL}/categories?slug=${slug}`
    : `${API_BASE_URL}/categories`;
  
  const response = await fetch(url);
  return response.json();
}

export async function fetchCategoryBySlug(slug: string): Promise<APIResponse<Category>> {
  const response = await fetch(`${API_BASE_URL}/categories?slug=${slug}`);
  return response.json();
}

export async function fetchAuthors(slug?: string): Promise<APIResponse<Author[]>> {
  const url = slug 
    ? `${API_BASE_URL}/authors?slug=${slug}`
    : `${API_BASE_URL}/authors`;
  
  const response = await fetch(url);
  return response.json();
}

export async function fetchAuthorBySlug(slug: string): Promise<APIResponse<Author>> {
  const response = await fetch(`${API_BASE_URL}/authors?slug=${slug}`);
  return response.json();
}

export async function fetchTags(slug?: string): Promise<APIResponse<Tag[]>> {
  const url = slug 
    ? `${API_BASE_URL}/tags?slug=${slug}`
    : `${API_BASE_URL}/tags`;
  
  const response = await fetch(url);
  return response.json();
}

export async function fetchTagBySlug(slug: string): Promise<APIResponse<Tag>> {
  const response = await fetch(`${API_BASE_URL}/tags?slug=${slug}`);
  return response.json();
}

