# Sagara Villa Group

A minimal, responsive single-page website for Sagara Villa Group in Gili Trawangan, Indonesia. It uses React, TypeScript, Vite, TanStack Start, and Tailwind CSS, with no database, authentication, admin area, or backend application logic.

## Features

- Five optimized client-supplied villa photographs with smooth fade transitions.
- Automatic slideshow every five seconds, touch/swipe navigation, manual slide controls, pause/play, and reduced-motion support.
- Centered brand header that fades away five seconds after the loading screen.
- WhatsApp and email enquiry links using centralized contact settings.
- Floating WhatsApp contact button.
- Configurable exact Google Maps pin, GA4 measurement ID, canonical URL, and approved legal footer text.
- SEO and social metadata, branded favicon, and branded loading screen.
- Static prerendering for deployment to static hosting.

## Central configuration

Edit `src/config/siteConfig.ts` to change:

- Project name and logo.
- WhatsApp number and pre-filled enquiry message.
- Email address and subject.
- Exact Google Maps URL.
- Hero images and slideshow interval.
- Construction status and expected delivery.
- Google Analytics 4 Measurement ID.
- Canonical URL, SEO title, and description.
- Client-approved legal footer wording.

The WhatsApp number may include spaces, hyphens, and a leading `+`; the site converts it to the digits required by `https://wa.me/`. The map link and legal footer remain inactive until valid client-supplied values are added. Analytics loads only when a valid `G-...` Measurement ID is configured.

## Local development

Install [Bun](https://bun.sh/), then run:

```sh
bun install
bun run dev
```

Open the local URL printed by Vite.

## Checks

```sh
bun run test --maxWorkers=2
bun run lint
```

## Production build

```sh
bun run build
```

The index page is prerendered to static HTML using [TanStack Start static prerendering](https://tanstack.com/start/latest/docs/framework/react/guide/static-prerendering). Static hosting output is written to `dist/client`.

## Render Static Site deployment

1. Push this repository to GitHub or GitLab and create a **Static Site** in Render.
2. Set the build command to:

   ```sh
   npm install && npm run build
   ```

3. Set the publish directory to:

   ```text
   dist/client
   ```

4. Deploy and open the Render URL. The site consists only of static HTML, CSS, JavaScript, images, and fonts; no web service or environment variables are required.

After deployment, add the final public URL to `seo.canonicalUrl` in `src/config/siteConfig.ts` and rebuild. Add only the exact client-supplied Google Maps pin and client-approved analytics and legal values.
