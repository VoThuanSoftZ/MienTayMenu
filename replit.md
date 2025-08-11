# Overview

This is a Vietnamese restaurant menu application called "Cơm Nhà" featuring traditional Mekong Delta cuisine. The application provides a digital menu interface where customers can browse various Vietnamese dishes organized by categories such as soups (canh), fried dishes (chien), stir-fried dishes (xao), braised dishes (kho), and hot pot (lau). The app includes search functionality and displays dish information with pricing for different serving sizes.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Vite**: Fast build tool and development server for optimized development experience
- **ShadCN/UI Components**: Comprehensive UI component library built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling with custom Vietnamese-themed color palette
- **TanStack Query**: Data fetching and caching library for API state management
- **Wouter**: Lightweight routing library for client-side navigation

## Backend Architecture
- **Express.js**: Node.js web framework handling HTTP requests and API endpoints
- **TypeScript**: Type-safe server-side development
- **RESTful API**: Simple REST endpoints for menu data operations
- **In-Memory Storage**: Temporary storage implementation with sample Vietnamese menu data
- **Modular Route Structure**: Organized API routes with proper error handling

## Data Storage
- **Drizzle ORM**: Type-safe SQL query builder with PostgreSQL dialect configuration
- **Database Schema**: Structured menu items table with multilingual support (Vietnamese names and descriptions)
- **Neon Database**: PostgreSQL database service integration configured but not actively used
- **Memory Storage Fallback**: Development-friendly in-memory data store with pre-seeded Vietnamese dishes

## API Structure
- **GET /api/menu**: Retrieve all menu items
- **GET /api/menu/category/:category**: Filter items by category (canh, xao, kho, etc.)
- **GET /api/menu/search**: Search functionality with query parameter support
- **Error Handling**: Consistent JSON error responses with appropriate HTTP status codes

## Development Environment
- **Hot Module Replacement**: Vite-powered development with instant updates
- **TypeScript Compilation**: Strict type checking across frontend and backend
- **Path Aliases**: Organized imports with @ aliases for clean code structure
- **Replit Integration**: Development environment optimized for Replit platform

# External Dependencies

## UI Framework
- **Radix UI**: Headless UI components for accessibility and functionality
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for managing component variants

## Database & ORM
- **Drizzle Kit**: Database migration and schema management
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **Drizzle-Zod**: Type validation integration

## Development Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind CSS integration
- **React Hook Form**: Form handling with validation support

## Data Management
- **TanStack React Query**: Server state management and caching
- **Zod**: Runtime type validation and schema definition

## Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Custom Fonts**: Google Fonts integration (Nunito and Inter)
- **CSS Variables**: Theme-based color system for Vietnamese restaurant branding