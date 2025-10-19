import type { D1Database } from '@cloudflare/workers-types';
import type { Recipe, Category, Author, Tag } from '../types';

export interface Env {
  DB: D1Database;
  IMAGES: R2Bucket;
  R2_PUBLIC_URL: string;
}

// Recipe Database Operations
export async function getRecipes(
  db: D1Database,
  options?: {
    categorySlug?: string;
    authorSlug?: string;
    tagSlug?: string;
    isOnline?: boolean;
    limit?: number;
    offset?: number;
  }
): Promise<Recipe[]> {
  let query = `
    SELECT r.*, 
           c.label as category_label,
           a.name as author_name
    FROM recipes r
    LEFT JOIN categories c ON r.category_slug = c.slug
    LEFT JOIN authors a ON r.author_slug = a.slug
    WHERE 1=1
  `;
  
  const params: any[] = [];
  
  if (options?.categorySlug) {
    query += ` AND r.category_slug = ?`;
    params.push(options.categorySlug);
  }
  
  if (options?.authorSlug) {
    query += ` AND r.author_slug = ?`;
    params.push(options.authorSlug);
  }
  
  if (options?.isOnline !== undefined) {
    query += ` AND r.is_online = ?`;
    params.push(options.isOnline ? 1 : 0);
  }
  
  query += ` ORDER BY r.created_at DESC`;
  
  if (options?.limit) {
    query += ` LIMIT ?`;
    params.push(options.limit);
  }
  
  if (options?.offset) {
    query += ` OFFSET ?`;
    params.push(options.offset);
  }
  
  const { results } = await db.prepare(query).bind(...params).all();
  
  return results.map(row => mapRowToRecipe(row));
}

export async function getRecipeBySlug(
  db: D1Database,
  slug: string
): Promise<Recipe | null> {
  const { results } = await db
    .prepare(`
      SELECT r.*, 
             c.label as category_label,
             a.name as author_name
      FROM recipes r
      LEFT JOIN categories c ON r.category_slug = c.slug
      LEFT JOIN authors a ON r.author_slug = a.slug
      WHERE r.slug = ?
    `)
    .bind(slug)
    .all();
  
  if (results.length === 0) return null;
  
  return mapRowToRecipe(results[0]);
}

export async function createRecipe(
  db: D1Database,
  recipe: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Recipe> {
  const result = await db
    .prepare(`
      INSERT INTO recipes (
        slug, type, category_slug, author_slug, label, headline,
        meta_title, meta_description, short_description, tldr,
        introduction, summary, image_filename, image_width, image_height,
        image_alt, image_attribution, cover_filename, cover_width,
        cover_height, cover_alt, cover_attribution, recipe_data,
        paragraphs, faqs, keywords, references, youtube,
        is_online, is_favorite
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .bind(
      recipe.slug,
      recipe.type,
      recipe.categorySlug,
      recipe.authorSlug,
      recipe.label,
      recipe.headline,
      recipe.metaTitle,
      recipe.metaDescription,
      recipe.shortDescription,
      recipe.tldr,
      recipe.introduction,
      recipe.summary,
      recipe.image?.filename,
      recipe.image?.width,
      recipe.image?.height,
      recipe.image?.alt,
      recipe.image?.attribution,
      recipe.cover?.filename,
      recipe.cover?.width,
      recipe.cover?.height,
      recipe.cover?.alt,
      recipe.cover?.attribution,
      JSON.stringify(recipe.recipe),
      JSON.stringify(recipe.paragraphs),
      JSON.stringify(recipe.faqs),
      JSON.stringify(recipe.keywords),
      JSON.stringify(recipe.references),
      JSON.stringify(recipe.youtube),
      recipe.isOnline ? 1 : 0,
      recipe.isFavorite ? 1 : 0
    )
    .run();
  
  return getRecipeBySlug(db, recipe.slug) as Promise<Recipe>;
}

export async function updateRecipe(
  db: D1Database,
  id: number,
  recipe: Partial<Recipe>
): Promise<Recipe | null> {
  const fields: string[] = [];
  const values: any[] = [];
  
  if (recipe.label) {
    fields.push('label = ?');
    values.push(recipe.label);
  }
  if (recipe.headline) {
    fields.push('headline = ?');
    values.push(recipe.headline);
  }
  if (recipe.metaTitle) {
    fields.push('meta_title = ?');
    values.push(recipe.metaTitle);
  }
  if (recipe.metaDescription) {
    fields.push('meta_description = ?');
    values.push(recipe.metaDescription);
  }
  if (recipe.shortDescription) {
    fields.push('short_description = ?');
    values.push(recipe.shortDescription);
  }
  if (recipe.tldr) {
    fields.push('tldr = ?');
    values.push(recipe.tldr);
  }
  if (recipe.isOnline !== undefined) {
    fields.push('is_online = ?');
    values.push(recipe.isOnline ? 1 : 0);
  }
  if (recipe.isFavorite !== undefined) {
    fields.push('is_favorite = ?');
    values.push(recipe.isFavorite ? 1 : 0);
  }
  
  if (fields.length === 0) return null;
  
  values.push(id);
  
  await db
    .prepare(`UPDATE recipes SET ${fields.join(', ')} WHERE id = ?`)
    .bind(...values)
    .run();
  
  const { results } = await db
    .prepare('SELECT * FROM recipes WHERE id = ?')
    .bind(id)
    .all();
  
  if (results.length === 0) return null;
  
  return mapRowToRecipe(results[0]);
}

export async function deleteRecipe(
  db: D1Database,
  id: number
): Promise<boolean> {
  const result = await db
    .prepare('DELETE FROM recipes WHERE id = ?')
    .bind(id)
    .run();
  
  return result.success;
}

// Category Database Operations
export async function getCategories(
  db: D1Database,
  isOnline?: boolean
): Promise<Category[]> {
  let query = 'SELECT * FROM categories';
  const params: any[] = [];
  
  if (isOnline !== undefined) {
    query += ' WHERE is_online = ?';
    params.push(isOnline ? 1 : 0);
  }
  
  query += ' ORDER BY label ASC';
  
  const { results } = await db.prepare(query).bind(...params).all();
  
  return results.map(row => mapRowToCategory(row));
}

export async function getCategoryBySlug(
  db: D1Database,
  slug: string
): Promise<Category | null> {
  const { results } = await db
    .prepare('SELECT * FROM categories WHERE slug = ?')
    .bind(slug)
    .all();
  
  if (results.length === 0) return null;
  
  return mapRowToCategory(results[0]);
}

// Author Database Operations
export async function getAuthors(
  db: D1Database,
  isOnline?: boolean
): Promise<Author[]> {
  let query = 'SELECT * FROM authors';
  const params: any[] = [];
  
  if (isOnline !== undefined) {
    query += ' WHERE is_online = ?';
    params.push(isOnline ? 1 : 0);
  }
  
  query += ' ORDER BY name ASC';
  
  const { results } = await db.prepare(query).bind(...params).all();
  
  return results.map(row => mapRowToAuthor(row));
}

export async function getAuthorBySlug(
  db: D1Database,
  slug: string
): Promise<Author | null> {
  const { results } = await db
    .prepare('SELECT * FROM authors WHERE slug = ?')
    .bind(slug)
    .all();
  
  if (results.length === 0) return null;
  
  return mapRowToAuthor(results[0]);
}

// Helper functions to map database rows to TypeScript types
function mapRowToRecipe(row: any): Recipe {
  return {
    id: row.id,
    type: row.type,
    isOnline: Boolean(row.is_online),
    isFavorite: Boolean(row.is_favorite),
    categorySlug: row.category_slug,
    authorSlug: row.author_slug,
    tags: row.tags ? JSON.parse(row.tags) : null,
    slug: row.slug,
    label: row.label,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    headline: row.headline,
    shortDescription: row.short_description,
    tldr: row.tldr,
    introduction: row.introduction,
    paragraphs: row.paragraphs ? JSON.parse(row.paragraphs) : [],
    summary: row.summary,
    youtube: row.youtube ? JSON.parse(row.youtube) : null,
    keywords: row.keywords ? JSON.parse(row.keywords) : [],
    references: row.references ? JSON.parse(row.references) : null,
    faqs: row.faqs ? JSON.parse(row.faqs) : [],
    image: {
      filename: row.image_filename,
      width: row.image_width,
      height: row.image_height,
      alt: row.image_alt,
      attribution: row.image_attribution
    },
    cover: row.cover_filename ? {
      filename: row.cover_filename,
      width: row.cover_width,
      height: row.cover_height,
      alt: row.cover_alt,
      attribution: row.cover_attribution
    } : null,
    recipe: JSON.parse(row.recipe_data),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    route: `/recipes/${row.slug}`
  };
}

function mapRowToCategory(row: any): Category {
  return {
    id: row.id,
    isOnline: Boolean(row.is_online),
    isFavorite: Boolean(row.is_favorite),
    slug: row.slug,
    label: row.label,
    headline: row.headline,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    shortDescription: row.short_description,
    tldr: row.tldr,
    image: {
      filename: row.image_filename,
      width: row.image_width,
      height: row.image_height,
      alt: row.image_alt,
      attribution: row.image_attribution
    },
    collectionTitle: row.collection_title,
    numEntriesPerPage: row.num_entries_per_page,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    route: `/categories/${row.slug}`
  };
}

function mapRowToAuthor(row: any): Author {
  return {
    id: row.id,
    isOnline: Boolean(row.is_online),
    isFavorite: Boolean(row.is_favorite),
    slug: row.slug,
    name: row.name,
    alternateName: row.alternate_name,
    email: row.email,
    job: row.job,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    shortDescription: row.short_description,
    tldr: row.tldr,
    paragraphs: row.paragraphs ? JSON.parse(row.paragraphs) : null,
    networks: row.networks ? JSON.parse(row.networks) : null,
    image: {
      filename: row.image_filename,
      width: row.image_width,
      height: row.image_height,
      alt: row.image_alt,
      attribution: row.image_attribution
    },
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    route: `/authors/${row.slug}`
  };
}

