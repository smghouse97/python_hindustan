# Overview

This is a full-stack e-commerce jewelry store application called "Hindustan Silvers" that specializes in 925 Sterling Silver jewelry. The application allows customers to browse products by category, search for items, add products to cart, and place orders. It features a modern React frontend with TypeScript and a Node.js/Express backend, using PostgreSQL with Drizzle ORM for data persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with pages for home, products, product details, cart, and checkout
- **UI Components**: Shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: 
  - React Query (TanStack Query) for server state management and API data fetching
  - React Context for cart state management with localStorage persistence
  - React Hook Form with Zod validation for form handling
- **Styling**: Tailwind CSS with custom CSS variables for theming, including jewelry-specific colors (gold, silver, rose-gold)

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with endpoints for categories, products, cart operations, orders, and reviews
- **Development Setup**: Custom Vite integration for development with HMR support
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Request Logging**: Custom middleware for API request logging with response capture

## Data Storage
- **Database**: PostgreSQL with connection via Neon Database serverless driver
- **ORM**: Drizzle ORM with TypeScript schema definitions
- **Schema**: Five main tables - categories, products, cart_items, orders, and reviews with proper relationships
- **Migration**: Drizzle Kit for database migrations and schema management
- **Session Management**: Custom session handling for cart persistence using UUIDs

## Key Features
- **Product Catalog**: Categories and products with full-text search, featured products, and filtering
- **Shopping Cart**: Session-based cart with add/update/remove operations and real-time total calculation
- **Order Processing**: Complete checkout flow with customer information collection and order creation
- **Product Reviews**: Customer review system with ratings
- **Mobile Responsive**: Fully responsive design with mobile-optimized components

## Security & Performance
- **Input Validation**: Zod schemas for both frontend and backend validation
- **CORS**: Configured for cross-origin requests
- **Session Security**: UUID-based session identifiers stored in localStorage
- **Query Optimization**: React Query for caching and background refetching
- **Asset Optimization**: Vite for optimized builds with code splitting

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database access layer with PostgreSQL dialect

## UI & Styling
- **Radix UI**: Accessible component primitives for complex UI components
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Touch-friendly carousel component

## Development Tools
- **Vite**: Fast build tool with hot module replacement
- **TypeScript**: Type safety across frontend and backend
- **React Query**: Server state management and API caching
- **React Hook Form**: Form handling with validation
- **Zod**: Runtime type validation and schema definition

## Third-party Integrations
- **Font Awesome**: Icon fonts for social media and UI icons
- **Google Fonts**: Custom typography with Poppins, DM Sans, and other fonts
- **Replit Integration**: Development environment integration with error overlays and banners
