import type { APIRoute } from 'astro';
import { getAuthors, getAuthorBySlug, type Env } from '../../lib/db';

export const prerender = false;

export const GET: APIRoute = async ({ request, locals }) => {
  const url = new URL(request.url);
  const slug = url.searchParams.get('slug');

  try {
    const env = locals.runtime.env as Env;
    const db = env.DB;

    if (slug) {
      const author = await getAuthorBySlug(db, slug);
      
      if (!author) {
        return new Response(JSON.stringify({
          success: false,
          error: 'Author not found'
        }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      return new Response(JSON.stringify({
        success: true,
        data: author
      }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Cache-Control': 'public, max-age=3600'
        }
      });
    }

    const authors = await getAuthors(db, true);

    return new Response(JSON.stringify({
      success: true,
      data: authors
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  } catch (error) {
    console.error('Error fetching authors:', error);
    
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Failed to fetch authors',
      message: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
