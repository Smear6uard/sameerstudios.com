# Sameer Studios Website

Professional website for Sameer Studios LLC, built with Astro and Tailwind CSS.

## Tech Stack

- **Framework:** [Astro](https://astro.build) v5
- **Styling:** [Tailwind CSS](https://tailwindcss.com) v3
- **Deployment:** [Cloudflare Pages](https://pages.cloudflare.com)

## Getting Started

Use Node 22 and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/). For the production build, run `npm run build` and then `npm run preview`. The latter serves `dist` locally using Wrangler at [127.0.0.1:4322](http://127.0.0.1:4322/).

## Editing the site

- `src/data/studio.ts` contains the inbox, navigation, package pricing, and inclusions.
- `src/data/projects.ts` controls the gallery, work index, and detail pages. Strata is a studio concept. Use a real URL for a published project and include the matching site screenshot in `public/images`.
- `src/pages/work/[slug].astro` renders the case studies. Update `public/sitemap.xml` when routes change.
- `src/layouts/Layout.astro` and `src/styles/site.css` define the shared page structure, metadata, and typography.
- `src/components/Inquiry.astro` prepares project and audit emails locally. Visitors send the message from their email client or copy it to webmail. The site has no form storage or transactional email provider.
- `src/components/DesignLab.astro` previews business names locally. Selecting a direction carries one draft to the contact page via session storage.
- Images and type are served from `public/`. Inter, Anton and Shrikhand licenses are in `public/fonts/`.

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
