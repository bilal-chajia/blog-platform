# Freecipies Blog - API Reference

## 📋 Overview

The Freecipies Blog API is built with **Astro.js** and **Cloudflare Workers**, providing RESTful endpoints for managing and retrieving blog content. All endpoints are deployed on Cloudflare Pages with D1 database backend.

**Base URL**: `https://freecipies.com/api` (Production)  
**Development URL**: `http://localhost:4321/api`

---

## 🔐 Authentication

Currently, the API is public for read operations. Write operations (POST, PUT, DELETE) require authentication via JWT tokens.

**Header**: `Authorization: Bearer <token>`

---

## 📚 Articles Endpoints

### Get All Articles

**Endpoint**: `GET /api/articles`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | integer | No | Page number (default: 1) |
| `limit` | integer | No | Results per page (default: 12) |
| `category` | string | No | Filter by category slug |
| `author` | string | No | Filter by author slug |
| `tag` | string | No | Filter by tag slug |
| `search` | string | No | Search in title and excerpt |
| `is_recipe` | boolean | No | Filter by recipe/article type |
| `sort` | string | No | Sort order: `newest`, `oldest`, `popular` |

**Response**:
```json
{
  "success": true,
  "articles": [
    {
      "id": "uuid",
      "slug": "my-recipe",
      "title": "My Delicious Recipe",
      "excerpt": "A short description...",
      "content": "<html>Full content...</html>",
      "category_id": "uuid",
      "category": {
        "id": "uuid",
        "slug": "desserts",
        "label": "Desserts"
      },
      "author_id": "uuid",
      "author": {
        "id": "uuid",
        "slug": "john-doe",
        "name": "John Doe"
      },
      "image_url": "https://r2.example.com/image.jpg",
      "image_alt": "Recipe image",
      "is_recipe": true,
      "recipe_data": {
        "prep_time": 15,
        "cook_time": 30,
        "servings": 4,
        "difficulty": "Easy",
        "ingredients": [...],
        "instructions": [...],
        "nutrition": {...}
      },
      "tags": [
        {
          "id": "uuid",
          "slug": "vegan",
          "name": "Vegan"
        }
      ],
      "pins": [
        {
          "id": "uuid",
          "image_url": "https://r2.example.com/pin.jpg",
          "title": "Pin Title",
          "is_primary": true
        }
      ],
      "seo_title": "SEO Title",
      "seo_description": "SEO Description",
      "seo_keywords": "keyword1, keyword2",
      "is_online": true,
      "is_favorite": false,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 150,
    "totalPages": 13
  }
}
```

**Status Codes**:
- `200` - Success
- `400` - Invalid parameters
- `500` - Server error

---

### Get Single Article

**Endpoint**: `GET /api/articles?slug=my-recipe`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `slug` | string | Yes | Article slug |

**Response**:
```json
{
  "success": true,
  "article": { /* Full article object */ }
}
```

**Status Codes**:
- `200` - Success
- `404` - Article not found
- `500` - Server error

---

### Create Article

**Endpoint**: `POST /api/articles`

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "title": "My Recipe",
  "slug": "my-recipe",
  "excerpt": "Short description",
  "content": "<html>Full content</html>",
  "category_id": "uuid",
  "author_id": "uuid",
  "image_url": "https://...",
  "image_alt": "Image description",
  "is_recipe": true,
  "recipe_data": {
    "prep_time": 15,
    "cook_time": 30,
    "servings": 4,
    "difficulty": "Easy",
    "ingredients": [
      {
        "name": "Flour",
        "amount": 2,
        "unit": "cups"
      }
    ],
    "instructions": [
      {
        "title": "Step 1",
        "description": "Mix ingredients..."
      }
    ],
    "nutrition": {
      "calories": 250,
      "protein": 10,
      "carbs": 30,
      "fat": 8
    }
  },
  "seo_title": "SEO Title",
  "seo_description": "SEO Description",
  "seo_keywords": "keyword1, keyword2",
  "is_online": true,
  "is_favorite": false
}
```

**Response**:
```json
{
  "success": true,
  "article": { /* Created article object */ }
}
```

**Status Codes**:
- `201` - Created
- `400` - Invalid data
- `401` - Unauthorized
- `500` - Server error

---

### Update Article

**Endpoint**: `PUT /api/articles`

**Headers**: `Authorization: Bearer <token>`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Article ID |

**Request Body**: Same as Create (partial updates supported)

**Response**:
```json
{
  "success": true,
  "article": { /* Updated article object */ }
}
```

**Status Codes**:
- `200` - Success
- `400` - Invalid data
- `401` - Unauthorized
- `404` - Article not found
- `500` - Server error

---

### Delete Article

**Endpoint**: `DELETE /api/articles?id=<id>`

**Headers**: `Authorization: Bearer <token>`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Article ID |

**Response**:
```json
{
  "success": true,
  "message": "Article deleted successfully"
}
```

**Status Codes**:
- `200` - Success
- `401` - Unauthorized
- `404` - Article not found
- `500` - Server error

---

## 🏷️ Categories Endpoints

### Get All Categories

**Endpoint**: `GET /api/categories`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `limit` | integer | No | Results per page (default: 50) |
| `page` | integer | No | Page number (default: 1) |

**Response**:
```json
{
  "success": true,
  "categories": [
    {
      "id": "uuid",
      "slug": "desserts",
      "label": "Desserts",
      "description": "Sweet treats and desserts",
      "image_url": "https://...",
      "seo_title": "Dessert Recipes",
      "seo_description": "Browse our collection of dessert recipes",
      "is_online": true,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 15,
    "totalPages": 1
  }
}
```

---

### Get Single Category

**Endpoint**: `GET /api/categories?slug=desserts`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `slug` | string | Yes | Category slug |

**Response**:
```json
{
  "success": true,
  "category": { /* Full category object */ }
}
```

---

### Create Category

**Endpoint**: `POST /api/categories`

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "slug": "desserts",
  "label": "Desserts",
  "description": "Sweet treats and desserts",
  "image_url": "https://...",
  "seo_title": "Dessert Recipes",
  "seo_description": "Browse our collection of dessert recipes",
  "is_online": true
}
```

---

## 👤 Authors Endpoints

### Get All Authors

**Endpoint**: `GET /api/authors`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `limit` | integer | No | Results per page (default: 50) |
| `page` | integer | No | Page number (default: 1) |

**Response**:
```json
{
  "success": true,
  "authors": [
    {
      "id": "uuid",
      "slug": "john-doe",
      "name": "John Doe",
      "bio": "Food blogger and chef",
      "image_url": "https://...",
      "email": "john@example.com",
      "social_links": {
        "instagram": "https://instagram.com/johndoe",
        "facebook": "https://facebook.com/johndoe",
        "twitter": "https://twitter.com/johndoe"
      },
      "is_online": true,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 5,
    "totalPages": 1
  }
}
```

---

### Get Single Author

**Endpoint**: `GET /api/authors?slug=john-doe`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `slug` | string | Yes | Author slug |

**Response**:
```json
{
  "success": true,
  "author": { /* Full author object */ }
}
```

---

## 🏷️ Tags Endpoints

### Get All Tags

**Endpoint**: `GET /api/tags`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `limit` | integer | No | Results per page (default: 100) |
| `page` | integer | No | Page number (default: 1) |

**Response**:
```json
{
  "success": true,
  "tags": [
    {
      "id": "uuid",
      "slug": "vegan",
      "name": "Vegan",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 100,
    "total": 25,
    "totalPages": 1
  }
}
```

---

## 📌 Pinterest Pins Endpoints

### Get Pins for Article

**Endpoint**: `GET /api/pins?article_id=<id>`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `article_id` | string | Yes | Article ID |

**Response**:
```json
{
  "success": true,
  "pins": [
    {
      "id": "uuid",
      "article_id": "uuid",
      "board_id": "uuid",
      "image_url": "https://r2.example.com/pin.jpg",
      "title": "Pin Title",
      "description": "Pin description",
      "alt_text": "Alt text",
      "is_primary": true,
      "sort_order": 1,
      "pin_url": "https://pinterest.com/pin/123456",
      "width": 1000,
      "height": 1500,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### Create Pin

**Endpoint**: `POST /api/pins`

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "article_id": "uuid",
  "board_id": "uuid",
  "image_url": "https://r2.example.com/pin.jpg",
  "title": "Pin Title",
  "description": "Pin description",
  "alt_text": "Alt text",
  "is_primary": false
}
```

---

## 📤 Media Upload

### Upload Image to R2

**Endpoint**: `POST /api/upload-image`

**Headers**: 
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

**Form Data**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `file` | file | Yes | Image file (max 10MB) |
| `alt_text` | string | No | Image alt text |

**Response**:
```json
{
  "success": true,
  "image": {
    "id": "uuid",
    "url": "https://r2.example.com/image.jpg",
    "filename": "image.jpg",
    "size": 102400,
    "width": 1920,
    "height": 1080,
    "created_at": "2024-01-15T10:30:00Z"
  }
}
```

---

## 📊 Statistics Endpoints

### Get Dashboard Statistics

**Endpoint**: `GET /api/stats/dashboard`

**Response**:
```json
{
  "success": true,
  "stats": {
    "total_articles": 150,
    "total_categories": 15,
    "total_authors": 5,
    "total_tags": 25,
    "total_pins": 450,
    "articles_this_month": 12,
    "popular_articles": [
      {
        "id": "uuid",
        "title": "Most Popular Article",
        "views": 1250
      }
    ]
  }
}
```

---

## 🔍 Search Endpoint

### Search Articles

**Endpoint**: `GET /api/articles?search=query`

**Query Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `search` | string | Yes | Search query |
| `limit` | integer | No | Results per page (default: 20) |
| `page` | integer | No | Page number (default: 1) |

**Response**: Same as Get All Articles

---

## 🔄 RSS Feeds

### Main RSS Feed

**Endpoint**: `GET /rss.xml`

**Format**: RSS 2.0

**Content**: All published articles from last 30 days

---

### Pinterest Board RSS Feed

**Endpoint**: `GET /rss/pinterest/[board-slug].xml`

**Format**: Media RSS

**Content**: Pins from specific board created in last 24 hours

---

## 🚨 Error Handling

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

**Common Error Codes**:
- `INVALID_PARAMETERS` - Invalid query or body parameters
- `NOT_FOUND` - Resource not found
- `UNAUTHORIZED` - Missing or invalid authentication
- `FORBIDDEN` - User doesn't have permission
- `CONFLICT` - Resource already exists
- `INTERNAL_ERROR` - Server error

---

## 📝 Rate Limiting

- **Public endpoints** (GET): 100 requests per minute per IP
- **Authenticated endpoints** (POST, PUT, DELETE): 30 requests per minute per user

---

## 🔒 CORS Policy

**Allowed Origins**: All (`*`)  
**Allowed Methods**: GET, POST, PUT, DELETE, OPTIONS  
**Allowed Headers**: Content-Type, Authorization

---

## 📦 Data Types

### Article Object
```typescript
interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category_id: string;
  category?: Category;
  author_id: string;
  author?: Author;
  image_url: string;
  image_alt: string;
  is_recipe: boolean;
  recipe_data?: RecipeData;
  tags?: Tag[];
  pins?: PinterestPin[];
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  is_online: boolean;
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
}
```

### RecipeData Object
```typescript
interface RecipeData {
  prep_time: number;
  cook_time: number;
  servings: number;
  difficulty: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  nutrition: Nutrition;
  dietary_badges?: string[];
  equipment?: string[];
  tips?: string[];
  variations?: string[];
  faqs?: FAQ[];
}
```

---

## 🧪 Testing

### Using cURL

```bash
# Get all articles
curl "http://localhost:4321/api/articles"

# Get single article
curl "http://localhost:4321/api/articles?slug=my-recipe"

# Get articles by category
curl "http://localhost:4321/api/articles?category=desserts&limit=5"

# Search articles
curl "http://localhost:4321/api/articles?search=vegan"
```

### Using JavaScript/Fetch

```javascript
// Get articles
const response = await fetch('/api/articles?category=desserts');
const data = await response.json();
console.log(data.articles);

// Get single article
const article = await fetch('/api/articles?slug=my-recipe')
  .then(r => r.json())
  .then(d => d.article);
```

---

## 📚 Additional Resources

- [Database Schema](./DATABASE_SCHEMA.md)
- [Project Structure](./PROJECT_STRUCTURE.md)
- [Deployment Guide](./DEPLOYMENT.md)

---

**Last Updated**: October 2024  
**API Version**: 1.0.0

