import type { APIRoute } from 'astro';
import { getRecipes, getRecipeBySlug, type Env } from '../../lib/db';

export const prerender = false;

export const GET: APIRoute = async ({ request, locals }) => {
  const url = new URL(request.url);
  const slug = url.searchParams.get('slug');
  const category = url.searchParams.get('category');
  const author = url.searchParams.get('author');
  const limit = parseInt(url.searchParams.get('limit') || '12');
  const page = parseInt(url.searchParams.get('page') || '1');
  const offset = (page - 1) * limit;

  try {
    // Access D1 database from Cloudflare runtime
    const env = locals.runtime.env as Env;
    const db = env.DB;

    if (slug) {
      // Get single recipe by slug
      const recipe = await getRecipeBySlug(db, slug);
      
      if (!recipe) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Recipe not found'
        }), {
          status: 404,
          headers: {
            'Content-Type': 'application/json'
          }
        });
      }

      return new Response(JSON.stringify({
        success: true,
        data: recipe
      }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=3600'
        }
      });
    }

    // Get multiple recipes with filters
    const recipes = await getRecipes(db, {
      categorySlug: category || undefined,
      authorSlug: author || undefined,
      isOnline: true,
      limit,
      offset
    });

    // Get total count for pagination
    let countQuery = 'SELECT COUNT(*) as total FROM recipes WHERE is_online = 1';
    const countParams: any[] = [];

    if (category) {
      countQuery += ' AND category_slug = ?';
      countParams.push(category);
    }

    if (author) {
      countQuery += ' AND author_slug = ?';
      countParams.push(author);
    }

    const { results: countResults } = await db
      .prepare(countQuery)
      .bind(...countParams)
      .all();

    const total = (countResults[0] as any).total;
    const totalPages = Math.ceil(total / limit);

    return new Response(JSON.stringify({
      success: true,
      data: recipes,
      pagination: {
        page,
        limit,
        total,
        totalPages
      }
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  } catch (error) {
    console.error('Error fetching recipes:', error);
    
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Failed to fetch recipes',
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
    
    const recipe = await request.json();
    
    // Validate required fields
    if (!recipe.slug || !recipe.label || !recipe.categorySlug || !recipe.authorSlug) {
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

    // Insert recipe into database
    const result = await db
      .prepare(`
        INSERT INTO recipes (
          slug, type, category_slug, author_slug, label, headline,
          meta_title, meta_description, short_description, tldr,
          introduction, summary, image_filename, image_width, image_height,
          image_alt, image_attribution, recipe_data, paragraphs, faqs,
          keywords, references, youtube, is_online, is_favorite
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .bind(
        recipe.slug,
        recipe.type || 'recipe',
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

    const newRecipe = await getRecipeBySlug(db, recipe.slug);

    return new Response(JSON.stringify({
      success: true,
      data: newRecipe
    }), {
      status: 201,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error creating recipe:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to create recipe',
      message: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};

export const PUT: APIRoute = async ({ request, locals }) => {
  try {
    const env = locals.runtime.env as Env;
    const db = env.DB;
    
    const recipe = await request.json();
    
    if (!recipe.id) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Recipe ID is required'
      }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json'
        }
      });
    }

    // Update recipe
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
    if (recipe.isOnline !== undefined) {
      fields.push('is_online = ?');
      values.push(recipe.isOnline ? 1 : 0);
    }

    if (fields.length === 0) {
      return new Response(JSON.stringify({
        success: false,
        error: 'No fields to update'
      }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json'
        }
      });
    }

    values.push(recipe.id);

    await db
      .prepare(`UPDATE recipes SET ${fields.join(', ')} WHERE id = ?`)
      .bind(...values)
      .run();

    const { results } = await db
      .prepare('SELECT * FROM recipes WHERE id = ?')
      .bind(recipe.id)
      .all();

    return new Response(JSON.stringify({
      success: true,
      data: results[0]
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error updating recipe:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to update recipe',
      message: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};

export const DELETE: APIRoute = async ({ request, locals }) => {
  try {
    const env = locals.runtime.env as Env;
    const db = env.DB;
    
    const { id } = await request.json();
    
    if (!id) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Recipe ID is required'
      }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json'
        }
      });
    }

    await db
      .prepare('DELETE FROM recipes WHERE id = ?')
      .bind(id)
      .run();

    return new Response(JSON.stringify({
      success: true,
      message: 'Recipe deleted successfully'
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  } catch (error) {
    console.error('Error deleting recipe:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to delete recipe',
      message: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
};

