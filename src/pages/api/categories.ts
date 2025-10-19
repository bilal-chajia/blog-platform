import type { APIRoute } from 'astro';
import { getCategories, getCategoryBySlug, type Env } from '../../lib/db';

export const prerender = false;

export const GET: APIRoute = async ({ request, locals }) => {
  const url = new URL(request.url);
  const slug = url.searchParams.get('slug');

  try {
    const env = locals.runtime.env as Env;
    const db = env.DB;

    if (slug) {
      // Get single category by slug
      const category = await getCategoryBySlug(db, slug);
      
      if (!category) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Category not found'
        }), {
          status: 404,
          headers: {
            'Content-Type': 'application/json'
          }
        });
      }

      return new Response(JSON.stringify({
        success: true,
        data: category
      }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=3600'
        }
      });
    }

    // Get all categories
    const categories = await getCategories(db, true);

    return new Response(JSON.stringify({
      success: true,
      data: categories
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Failed to fetch categories',
      message: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const env = locals.runtime.env as Env;
    const db = env.DB;
    
    const category = await request.json();
    
    // Validate required fields
    if (!category.slug || !category.label) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Missing required fields'
      }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json'
        }
      });
    }

    // Insert category into database
    await db
      .prepare(`
        INSERT INTO categories (
          slug, label, headline, meta_title, meta_description,
          short_description, tldr, image_filename, image_width,
          image_height, image_alt, image_attribution,
          collection_title, num_entries_per_page, is_online, is_favorite
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .bind(
        category.slug,
        category.label,
        category.headline,
        category.metaTitle,
        category.metaDescription,
        category.shortDescription,
        category.tldr,
        category.image?.filename,
        category.image?.width,
        category.image?.height,
        category.image?.alt,
        category.image?.attribution,
        category.collectionTitle,
        category.numEntriesPerPage || 12,
        category.isOnline ? 1 : 0,
        category.isFavorite ? 1 : 0
      )
      .run();

    const newCategory = await getCategoryBySlug(db, category.slug);

    return new Response(JSON.stringify({
      success: true,
      data: newCategory
    }), {
      status: 201,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error creating category:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to create category',
      message: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};

