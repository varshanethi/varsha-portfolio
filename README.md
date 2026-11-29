# Varsha · Portfolio

A one-page portfolio built with **Next.js 16** and **Tailwind CSS v4** that showcases **varsha-store**, a full-stack e-commerce storefront.

The page covers:

- **The project** — screenshots of the home, shop, product and mobile views
- **Features** — catalog search and filters, protected checkout, oversell-proof orders, PDF invoices
- **Architecture** — Next.js storefront (BFF) → Express order service → Supabase
- **Tech stack** and a **contact** section (contact@nvarsha.com)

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
