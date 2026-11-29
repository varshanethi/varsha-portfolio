# Varsha · Portfolio

Personal portfolio of **Varsha**, a full-stack developer and engineering graduate in Information Technology based in Australia. Built with **Next.js 16** and **Tailwind CSS v4**.

The page covers:

- **Hero & profile card** — who I am and what I focus on
- **About** and **Skills** — frontend, backend, data and DevOps tools
- **Featured project: varsha-store** — screenshots, highlights, architecture and stack of a full-stack e-commerce storefront
- **Education** and **Contact** (contact@nvarsha.com, GitHub)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build & deploy (Cloudflare)

The site is a **static export**: `npm run build` writes plain HTML/CSS/JS to `out/`, and
`wrangler.jsonc` tells Cloudflare to serve that folder as static assets (no server code runs).

```bash
npm run preview   # build + serve locally with wrangler at http://localhost:8787
npm run deploy    # build + deploy to Cloudflare
```

When Cloudflare builds from GitHub, use:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`

## Updating the screenshots

Screenshots live in `public/screens/` (`home.png`, `shop.png`, `product.png`, `mobile.png`, `cart.png`).
They were captured from the running varsha-store app with headless Chrome, for example:

```bash
chrome --headless=new --hide-scrollbars --window-size=1440,1000 \
  --virtual-time-budget=8000 --screenshot=public/screens/home.png http://localhost:3000/
```

Product photos shown in the screenshots are free images from [Unsplash](https://unsplash.com).
