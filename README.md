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

## Build

```bash
npm run build
npm start
```

The page is fully static, so it can be hosted on Vercel, Cloudflare Pages or any static/Node host.

## Updating the screenshots

Screenshots live in `public/screens/` (`home.png`, `shop.png`, `product.png`, `mobile.png`, `cart.png`).
They were captured from the running varsha-store app with headless Chrome, for example:

```bash
chrome --headless=new --hide-scrollbars --window-size=1440,1000 \
  --virtual-time-budget=8000 --screenshot=public/screens/home.png http://localhost:3000/
```

Product photos shown in the screenshots are free images from [Unsplash](https://unsplash.com).
