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
- **SEO Component**: Reusable `client/src/components/seo.tsx` for meta tags and JSON-LD schema
- **JSON-LD Schema**: LegalService schema in index.html, per-page Service/FAQPage/ContactPage/Person/Blog schemas
- **FAQ Page**: Dedicated FAQ page at `/faq` with FAQPage schema covering commercial litigation, services, and working with the firm
- **Practice Area FAQs**: Each of the 11 practice area detail pages includes FAQ sections with FAQPage schema markup
- **AEO Lead Paragraphs**: Homepage, litigation, and corporate pages have AEO-optimized lead paragraphs that directly answer "what is this?" for AI assistants

### Voice & Style Guide Rules
- No banned words: navigate, landscape, leverage, robust, seamless, holistic, trusted advisor
- No em-dashes
- No question fragments as headers
- Active voice, confident assertions
- Smart lawyer tone

### Fonts
- Google Fonts: Playfair Display, Inter, Lora (loaded via CDN in index.html)