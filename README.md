# TechStore

A responsive electronics storefront concept built as a frontend portfolio project. The experience includes product discovery, category browsing, favorites, a persistent cart, checkout validation and a local order confirmation flow.

**Live Demo:** https://techstore-six-puce.vercel.app/  
**Repository:** https://github.com/PavelStrelchenia/TechStore

## Tech stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Zustand with localStorage persistence
- React Hook Form and Zod
- Lucide icons

## Features

- Responsive home page and mobile navigation
- Product catalog with sorting, filtering and pagination
- Product detail pages with specifications and image gallery
- Six storefront categories with dedicated product listings
- Product search by name, brand, category or description
- Favorites saved in the browser
- Persistent shopping cart with quantity controls
- Validated checkout form with standard and express delivery options
- Local order confirmation and order history in the demo profile
- Informational pages for company and customer support

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Demo limitations

TechStore is a portfolio demonstration, not a live retailer. Cart, favorites and orders are stored in the browser's localStorage. Checkout creates a local demo order only: no payment is captured, no customer account is created, and no physical product is shipped. A production launch would require authentication, a secure backend/database, payment processing and fulfilment integrations.

## Deployment

The project is deployed on Vercel. Every push to the production branch triggers a new deployment.

## Temporary imagery

Product, category and banner imagery currently uses remote Unsplash image URLs as temporary visual assets. Replace these URLs with final licensed product photography before any commercial use.
