# Sameer Studios Website

Professional website for Sameer Studios LLC, built with Astro and Tailwind CSS.

## Tech Stack

- **Framework:** [Astro](https://astro.build) v5
- **Styling:** [Tailwind CSS](https://tailwindcss.com) v3
- **Deployment:** [Cloudflare Pages](https://pages.cloudflare.com)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/sameerstudios.com.git
cd sameerstudios.com

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The site will be available at `http://localhost:4321`

### Build

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```
sameerstudios.com/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Navigation.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Products.astro
│   │   ├── Contact.astro
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       ├── index.astro
│       ├── privacy.astro
│       └── terms.astro
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

## Deployment to Cloudflare Pages

### Option 1: Git Integration (Recommended)

1. Push this repository to GitHub
2. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
3. Go to **Workers & Pages** > **Create application** > **Pages**
4. Connect your GitHub account and select this repository
5. Configure build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
6. Click **Save and Deploy**

### Option 2: Direct Upload

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Build the site
npm run build

# Deploy to Cloudflare Pages
wrangler pages deploy dist --project-name=sameerstudios
```

### Custom Domain Setup

1. In Cloudflare Pages project settings, go to **Custom domains**
2. Add `sameerstudios.com`
3. Follow the DNS configuration instructions
4. SSL certificate will be provisioned automatically

## Environment Variables

No environment variables are required for this static site.

## License

Copyright 2025 Sameer Studios LLC. All rights reserved.
