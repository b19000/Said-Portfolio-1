# replit.md

## Overview

This is a personal portfolio website for Said Boulaouad, a developer. The application is a full-stack TypeScript project featuring a React frontend with a contact form that stores messages in a PostgreSQL database and optionally sends email notifications via Resend. The site includes smooth scrolling navigation, animations, and a modern minimalist design.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with custom plugins for Replit integration
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for page transitions and scroll-triggered effects
- **Smooth Scrolling**: react-scroll for navigation link scrolling
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **State Management**: TanStack Query for server state

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript compiled with tsx
- **API Pattern**: RESTful endpoints defined in shared route definitions with Zod schemas for type safety
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Development**: Vite dev server with HMR proxied through Express

### Data Storage
- **Database**: PostgreSQL (connection via DATABASE_URL environment variable)
- **Schema Location**: `shared/schema.ts` using Drizzle table definitions
- **Migrations**: Drizzle Kit with `db:push` command for schema sync

### Project Structure
```
├── client/           # React frontend
│   └── src/
│       ├── components/   # UI components (shadcn/ui + custom)
│       ├── hooks/        # Custom React hooks
│       ├── lib/          # Utilities and query client
│       └── pages/        # Page components
├── server/           # Express backend
│   ├── db.ts         # Database connection
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Data access layer
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared types and schemas
│   ├── schema.ts     # Drizzle database schema
│   └── routes.ts     # API route definitions with Zod
└── migrations/       # Database migrations (generated)
```

### Build System
- **Development**: `npm run dev` runs tsx with Vite HMR
- **Production Build**: Custom build script using esbuild for server bundling and Vite for client
- **Output**: `dist/` directory with bundled server (index.cjs) and static files (public/)

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, configured via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database access with automatic schema inference

### Email Service
- **Resend**: Email delivery service for contact form notifications (optional, requires `RESEND_API_KEY`)
- Emails are sent from `onboarding@resend.dev` to a hardcoded recipient address

### Third-Party UI Libraries
- **Radix UI**: Accessible component primitives (dialog, dropdown, tooltip, etc.)
- **Embla Carousel**: Carousel/slider functionality
- **Recharts**: Charting library (available but may not be actively used)
- **Lucide React**: Icon library

### Development Tools
- **Replit Plugins**: Runtime error overlay, cartographer, and dev banner for Replit environment
- **Google Fonts**: DM Sans and Outfit fonts loaded via CDN