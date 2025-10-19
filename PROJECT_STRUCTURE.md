# Freecipies Blog - Project Structure

## 📁 Directory Organization

```
freecipies-blog/
├── src/
│   ├── components/              # Reusable Astro components
│   │   ├── Header.astro         # Navigation header
│   │   ├── Footer.astro         # Footer with links
│   │   ├── SEO.astro            # SEO meta tags
│   │   ├── RecipeCard.astro     # Recipe card component
│   │   ├── CategoryCard.astro   # Category card component
│   │   ├── PinterestPins.astro  # Pinterest pin display
│   │   └── FormattedDate.astro  # Date formatter
│   │
│   ├── layouts/                 # Page layouts
│   │   ├── Layout.astro         # Main layout wrapper
│   │   ├── RecipeLayout.astro   # Recipe-specific layout
│   │   └── BlogPost.astro       # Blog post layout
│   │
│   ├── pages/                   # Routes and pages
│   │   ├── index.astro          # Homepage
│   │   ├── about.astro          # About page
│   │   │
│   │   ├── blog/
│   │   │   ├── index.astro      # Blog listing page
│   │   │   └── [slug].astro     # Individual article page
│   │   │
│   │   ├── categories/
│   │   │   ├── index.astro      # Categories listing
│   │   │   └── [slug].astro     # Category detail page
│   │   │
│   │   ├── authors/
│   │   │   ├── index.astro      # Authors listing
│   │   │   └── [slug].astro     # Author detail page
│   │   │
│   │   ├── tags/
│   │   │   ├── index.astro      # Tags listing
│   │   │   └── [slug].astro     # Tag detail page
│   │   │
│   │   ├── search/
│   │   │   └── index.astro      # Search page
│   │   │
│   │   ├── api/                 # API endpoints (Cloudflare Workers)
│   │   │   ├── articles.ts      # Articles CRUD
│   │   │   ├── categories.ts    # Categories CRUD
│   │   │   ├── authors.ts       # Authors CRUD
│   │   │   ├── tags.ts          # Tags CRUD
│   │   │   ├── pins.ts          # Pinterest pins CRUD
│   │   │   ├── pinterest-boards.ts  # Pinterest boards CRUD
│   │   │   ├── upload-image.ts  # R2 image upload
│   │   │   ├── auth/
│   │   │   │   ├── login.ts     # Login endpoint
│   │   │   │   └── verify.ts    # Token verification
│   │   │   └── stats/
│   │   │       ├── dashboard.ts # Dashboard stats
│   │   │       └── popular.ts   # Popular articles
│   │   │
│   │   └── rss/                 # RSS feeds
│   │       ├── index.xml.ts     # Main RSS feed
│   │       └── pinterest/
│   │           ├── index.xml.ts # Master Pinterest feed
│   │           └── [board].xml.ts # Board-specific feeds
│   │
│   ├── lib/                     # Utility functions and helpers
│   │   ├── api.ts               # API client
│   │   ├── db.ts                # D1 database utilities
│   │   ├── r2.ts                # R2 storage utilities
│   │   └── utils.ts             # General utilities
│   │
│   ├── types/                   # TypeScript type definitions
│   │   └── index.ts             # All type definitions
│   │
│   ├── styles/                  # Global styles
│   │   └── globals.css          # Global CSS
│   │
│   ├── consts.ts                # Constants and configuration
│   └── content.config.ts        # Content configuration (if using collections)
│
├── public/                      # Static assets
│   └── favicon.svg
│
├── dist/                        # Build output (generated)
│
├── schema.sql                   # D1 database schema
├── wrangler.toml                # Cloudflare configuration
├── astro.config.mjs             # Astro configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies
├── pnpm-lock.yaml               # Dependency lock file
│
└── Documentation/
    ├── PROJECT_STRUCTURE.md     # This file
    ├── ARCHITECTURE.md          # Architecture overview
    ├── API_REFERENCE.md         # API endpoints documentation
    ├── DATABASE_SCHEMA.md       # Database schema documentation
    └── DEPLOYMENT.md            # Deployment guide
```

---

## 🎯 Key Directories Explained

### `/src/components`
**Purpose**: Reusable Astro components used across pages

**Key Components**:
- `Header.astro` - Main navigation header with search
- `Footer.astro` - Footer with links and social media
- `SEO.astro` - SEO meta tags (Open Graph, Twitter Cards, Schema.org)
- `RecipeCard.astro` - Card component for displaying recipes
- `CategoryCard.astro` - Card component for categories
- `PinterestPins.astro` - Display Pinterest pins for articles

### `/src/layouts`
**Purpose**: Page layout wrappers for consistent structure

**Layouts**:
- `Layout.astro` - Main layout with header/footer
- `RecipeLayout.astro` - Layout for recipe articles
- `BlogPost.astro` - Layout for blog posts

### `/src/pages`
**Purpose**: Astro pages that generate routes

**Structure**:
- **Root pages**: `index.astro` (homepage), `about.astro`
- **Dynamic routes**: `[slug].astro` files for dynamic content
- **API endpoints**: `/api/*` for backend functionality
- **RSS feeds**: `/rss/*` for feed generation

### `/src/lib`
**Purpose**: Utility functions and helpers

**Modules**:
- `api.ts` - API client for frontend calls
- `db.ts` - D1 database helper functions
- `r2.ts` - R2 storage helper functions
- `utils.ts` - General utilities (formatting, validation, etc.)

### `/src/types`
**Purpose**: TypeScript type definitions

**Contains**:
- `Article` - Article/recipe data structure
- `Category` - Category data structure
- `Author` - Author data structure
- `Tag` - Tag data structure
- `PinterestPin` - Pinterest pin structure
- `PinterestBoard` - Pinterest board structure
- API response types
- Database types

---

## 📄 File Naming Conventions

### Pages
- **Index pages**: `index.astro` (e.g., `/blog/index.astro` → `/blog/`)
- **Dynamic pages**: `[param].astro` (e.g., `[slug].astro` → `/blog/my-article`)
- **Nested dynamic**: `[...slug].astro` (e.g., `/blog/[...slug].astro` → `/blog/any/path`)

### Components
- **Astro components**: `PascalCase.astro` (e.g., `RecipeCard.astro`)
- **TypeScript files**: `camelCase.ts` (e.g., `api.ts`)

### API Endpoints
- **REST endpoints**: `lowercase.ts` (e.g., `articles.ts`)
- **Nested endpoints**: `folder/endpoint.ts` (e.g., `auth/login.ts`)

---

## 🔄 Data Flow

### Frontend to API to Database

```
User Browser
    ↓
Astro Page (e.g., /blog/[slug].astro)
    ↓
API Client (lib/api.ts)
    ↓
API Endpoint (pages/api/articles.ts)
    ↓
Database (D1)
    ↓
Response → Render Component
```

### Example: Fetching an Article

1. **User visits** `/blog/my-recipe`
2. **Astro page** `pages/blog/[slug].astro` loads
3. **Page calls** `api.getArticle('my-recipe')`
4. **API endpoint** `/api/articles?slug=my-recipe` executes
5. **Database query** fetches article from D1
6. **Response** returned to page
7. **Component** renders article with `RecipeLayout`

---

## 🗄️ Database Tables

### Core Tables
- `articles` - Main content (recipes + blog posts)
- `categories` - Article categories
- `authors` - Content authors
- `tags` - Flexible tagging system
- `recipe_tags` - Many-to-many relationship

### Pinterest Tables
- `pinterest_boards` - Pinterest board organization
- `pinterest_pins` - Multiple pins per article

### Media Tables
- `media` - R2 image metadata

---

## 🔌 API Endpoints Structure

### Articles
- `GET /api/articles` - List articles (with filters, pagination)
- `GET /api/articles?slug=my-article` - Get single article
- `POST /api/articles` - Create article
- `PUT /api/articles` - Update article
- `DELETE /api/articles` - Delete article

### Categories
- `GET /api/categories` - List categories
- `GET /api/categories?slug=recipes` - Get category
- `POST /api/categories` - Create category
- `PUT /api/categories` - Update category
- `DELETE /api/categories` - Delete category

### Authors
- `GET /api/authors` - List authors
- `GET /api/authors?slug=john-doe` - Get author
- `POST /api/authors` - Create author
- `PUT /api/authors` - Update author
- `DELETE /api/authors` - Delete author

### Tags
- `GET /api/tags` - List tags
- `POST /api/tags` - Create tag
- `PUT /api/tags` - Update tag
- `DELETE /api/tags` - Delete tag

### Pinterest
- `GET /api/pinterest-boards` - List boards
- `POST /api/pinterest-boards` - Create board
- `GET /api/pins?article_id=123` - Get pins for article
- `POST /api/pins` - Create pin
- `PUT /api/pins` - Update pin
- `DELETE /api/pins` - Delete pin

### Media
- `GET /api/media` - List media files
- `POST /api/upload-image` - Upload to R2
- `DELETE /api/media` - Delete media

### RSS
- `GET /rss.xml` - Main RSS feed
- `GET /rss/pinterest.xml` - Master Pinterest feed
- `GET /rss/pinterest/[board].xml` - Board-specific feed

---

## 🎨 Component Hierarchy

### Layout Structure
```
Layout.astro (main wrapper)
├── Header.astro
├── SEO.astro
├── Page Content
└── Footer.astro
```

### Recipe Page Structure
```
RecipeLayout.astro
├── Header.astro
├── SEO.astro (Recipe schema)
├── Article Content
├── PinterestPins.astro
├── Related Articles
└── Footer.astro
```

---

## 📊 Content Structure

### Article Schema
```typescript
interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category_id: string;
  author_id: string;
  image_url: string;
  image_alt: string;
  is_recipe: boolean;
  recipe_data?: RecipeData; // JSON field
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  is_online: boolean;
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
}
```

### Recipe Data (JSON)
```typescript
interface RecipeData {
  prep_time: number;
  cook_time: number;
  servings: number;
  difficulty: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  nutrition: Nutrition;
  dietary_badges: string[];
  equipment: string[];
  tips: string[];
  variations: string[];
  faqs: FAQ[];
}
```

---

## 🚀 Development Workflow

### 1. Create a New Page
```bash
# Create new page file
touch src/pages/recipes/index.astro

# Add content and layout
# Use components from src/components/
```

### 2. Create a New API Endpoint
```bash
# Create endpoint file
touch src/pages/api/recipes.ts

# Implement CRUD operations
# Use lib/db.ts for database queries
```

### 3. Add a New Component
```bash
# Create component file
touch src/components/MyComponent.astro

# Define component props and logic
```

### 4. Update Types
```bash
# Edit src/types/index.ts
# Add new type definitions
```

---

## 🔍 Important Files

### Configuration
- `astro.config.mjs` - Astro settings, integrations, adapters
- `wrangler.toml` - Cloudflare Workers configuration
- `tailwind.config.js` - Tailwind CSS settings
- `tsconfig.json` - TypeScript configuration

### Database
- `schema.sql` - D1 database schema with all tables

### Constants
- `src/consts.ts` - Site constants and configuration

---

## ✅ Clean Architecture Principles

This project follows these principles:

1. **Separation of Concerns**
   - Pages handle routing
   - Components handle UI
   - API endpoints handle business logic
   - Database utilities handle data access

2. **Reusability**
   - Components are reusable across pages
   - Utilities are shared across the application
   - Types are centralized

3. **Maintainability**
   - Clear file organization
   - Consistent naming conventions
   - Type safety with TypeScript
   - Well-documented code

4. **Scalability**
   - Modular structure allows easy expansion
   - API-driven architecture supports multiple frontends
   - Database schema supports complex relationships

---

## 🎯 Next Steps

1. **Implement pages** in `/src/pages/`
2. **Create API endpoints** in `/src/pages/api/`
3. **Add components** as needed
4. **Test locally** with `pnpm dev`
5. **Deploy** to Cloudflare Pages

---

**This clean, structured architecture makes it easy to develop, maintain, and scale your blog platform!**

