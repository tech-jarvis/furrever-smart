# Furrever Smart

Enterprise-grade B2B e-commerce platform for AI-powered pet accessories. Built with Next.js, React, Tailwind CSS, and TypeScript.

## Project Structure

```
furrever-smart/
├── src/
│   ├── app/                    # App Router pages
│   │   ├── page.tsx            # Landing page
│   │   ├── catalog/
│   │   │   └── page.tsx        # B2B product catalog
│   │   ├── admin/
│   │   │   ├── layout.tsx      # Admin layout with sidebar
│   │   │   ├── page.tsx        # Dashboard
│   │   │   ├── listings/       # Add/edit listings
│   │   │   ├── orders/         # Order management (placeholder)
│   │   │   └── settings/       # Settings (placeholder)
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.tsx
│   │   ├── landing/
│   │   │   ├── HeroSection.tsx
│   │   │   └── TechnicalSpecs.tsx
│   │   ├── catalog/
│   │   │   ├── ProductCard.tsx
│   │   │   └── CategorySidebar.tsx
│   │   └── admin/
│   │       ├── AdminSidebar.tsx
│   │       ├── AddListingForm.tsx
│   │       └── ListingsTable.tsx
│   └── lib/
│       ├── mock-db.ts          # In-memory state / mock API
│       └── categories.ts
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## Design System

- **Backgrounds:** Charcoal (#0f172a), Slate (#1e293b)
- **Accents:** Electric Mint (#06ffa5), Deep Cobalt (#0ea5e9)
- **Typography:** Montserrat (headings), Inter (body)

## Features

1. **Landing Page** – Hero with geometric grid, Edge AI badge, Technical Specs grid
2. **B2B Catalog** – Product grid, category sidebar, Add to Bulk Quote, wholesale tiers
3. **Admin Dashboard** – Sidebar nav, Add Listing form, Listings table with edit/delete

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

- `/` – Landing page
- `/catalog` – B2B product catalog
- `/admin` – Admin dashboard
- `/admin/listings` – Manage product listings

## Push to Git (GitHub)

1. Create a new repository on [GitHub](https://github.com/new) (no need to add a README or .gitignore).
2. Add the remote and push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/furrever-smart.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME/furrever-smart` with your GitHub username and repo name.

## Deploy to Vercel

**Option A – Vercel CLI**

1. Log in (opens browser): `npx vercel login`
2. Deploy: `npx vercel --yes` (preview) or `npx vercel --prod` (production)

**Option B – Git + Vercel Dashboard**

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project**.
3. Import your repo; Vercel detects Next.js and uses `npm run build` automatically.
4. Click **Deploy**. Future pushes to the main branch will auto-deploy.
