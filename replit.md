# Fryman PC Law Firm Website

## Overview

This is a professional law firm website for Fryman PC, a boutique New York law firm specializing in commercial litigation for founders, entrepreneurs, and investors. The application is a full-stack TypeScript project with a React frontend and Express backend, featuring a contact form submission system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite with hot module replacement
- **Component System**: Radix UI primitives wrapped with shadcn/ui styling conventions

The frontend follows a component-based architecture with:
- Pages in `client/src/pages/`
- Reusable UI components in `client/src/components/ui/`
- Custom hooks in `client/src/hooks/`
- Utility functions and API client in `client/src/lib/`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with tsx for TypeScript execution
- **API Design**: RESTful endpoints under `/api/` prefix
- **Development**: Vite dev server integration for HMR

The server uses a modular structure:
- `server/index.ts` - Main entry point with middleware setup
- `server/routes.ts` - API route definitions
- `server/storage.ts` - Data access layer (currently in-memory)
- `server/vite.ts` - Vite development server integration
- `server/static.ts` - Production static file serving

### Data Storage
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined in `shared/schema.ts` using Drizzle table definitions
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod
- **Current State**: In-memory storage implementation (`MemStorage` class) with PostgreSQL schema ready for database migration

The schema includes:
- Users table for authentication
- Contact submission validation schema

### Build System
- **Client Build**: Vite outputs to `dist/public/`
- **Server Build**: esbuild bundles server to `dist/index.cjs`
- **Database Migrations**: Drizzle Kit with `npm run db:push`

## External Dependencies

### Database
- **PostgreSQL**: Configured via `DATABASE_URL` environment variable
- **Drizzle Kit**: Schema push and migration management

### UI Components
- **Radix UI**: Full suite of accessible primitives (dialogs, dropdowns, forms, etc.)
- **shadcn/ui**: Pre-styled component library with Tailwind CSS
- **Lucide React**: Icon library

### Development Tools
- **Replit Plugins**: Runtime error overlay, cartographer, dev banner (Replit-specific)
- **PostCSS/Autoprefixer**: CSS processing pipeline

### SEO & AEO (Answer Engine Optimization)
- **react-helmet-async**: Dynamic per-page meta tags (title, description, OG tags)
- **SEO Component**: Reusable `client/src/components/seo.tsx` for meta tags, canonical URLs, and JSON-LD schema (supports single or array of schemas)
- **Canonical URLs**: All pages set canonical URLs under `https://fryman-pc.replit.app/`
- **JSON-LD Schema per page**:
  - Homepage: LegalService + FAQPage (dual schema)
  - Litigation: Service + FAQPage (dual schema, expanded serviceType with 10 practice areas)
  - Corporate: Service + FAQPage (dual schema, expanded serviceType with 8 service types)
  - FAQ: FAQPage (13 questions across 6 categories)
  - Contact: ContactPage with openingHours and contactPoint
  - Attorney pages: Person schema with alumniOf/knowsAbout/hasCredential per attorney + ItemList schema + FAQPage schema (3 questions)
  - Fractional GC (`/fractional-general-counsel`): Service schema with Offer tiers + FAQPage (7 questions), dedicated standalone page
  - Practice area detail pages: individual FAQPage schemas
  - Blog: BlogPosting schema
  - index.html: Global LegalService schema with employee list
- **AEO-Optimized Copy**: All pages use lead paragraphs that directly answer "what is this?" for AI assistants
- **FAQ Sections**: Homepage (3 display + 4 schema), Litigation (5 display + 5 schema), Corporate (4 display + 4 schema), Fractional GC (8 display + 7 schema), Contact (4 display), FAQ page (17 display + 13 schema)
- **Phone number**: (516) 804-7040 (consistent across all pages)
- **AEO source document**: `attached_assets/Pasted--Fryman-PC-AEO-Optimized-Copy-Schema-Complete-Ready-to-_1773950485124.txt`

### Voice & Style Guide Rules
- No banned words: navigate, landscape, leverage, robust, seamless, holistic, trusted advisor
- No em-dashes
- No question fragments as headers
- Active voice, confident assertions
- Smart lawyer tone

### Fonts
- Google Fonts: Playfair Display, Inter, Lora (loaded via CDN in index.html)