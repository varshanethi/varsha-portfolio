import Image from "next/image";
import homeShot from "../../public/screens/home.png";
import shopShot from "../../public/screens/shop.png";
import productShot from "../../public/screens/product.png";
import mobileShot from "../../public/screens/mobile.png";

const EMAIL = "contact@nvarsha.com";

const NAV = [
  { href: "#project", label: "Project" },
  { href: "#features", label: "Features" },
  { href: "#architecture", label: "Architecture" },
  { href: "#stack", label: "Stack" },
];

const STATS = [
  { value: "2", label: "services: storefront + order API" },
  { value: "1", label: "atomic transaction per checkout" },
  { value: "RLS", label: "row-level security on every table" },
  { value: "PDF", label: "invoice generated for each order" },
];

const FEATURES = [
  {
    title: "Catalog that feels instant",
    body: "Category filters, prefix full-text search and price sorting, all driven by URL state so every view is shareable.",
    icon: "M21 21l-4.3-4.3M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z",
  },
  {
    title: "Cart & protected checkout",
    body: "A persistent cart, Supabase email sign-in, and middleware that guards checkout and order history routes.",
    icon: "M6 7h12l-1 13H7L6 7Zm3 0a3 3 0 0 1 6 0",
  },
  {
    title: "Oversell-proof orders",
    body: "A Postgres function locks product rows, checks stock, deducts inventory and creates the order in one transaction.",
    icon: "M12 3 4.5 6v5.5c0 4.4 3.2 8.3 7.5 9.5 4.3-1.2 7.5-5.1 7.5-9.5V6L12 3Zm-3 9 2 2 4-4",
  },
  {
    title: "Server-trusted pricing",
    body: "Prices are always read from the database, never from the browser, and payloads are validated with Zod.",
    icon: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  },
  {
    title: "Automatic PDF invoices",
    body: "The order service renders an invoice with PDFKit and stores it in a private bucket only the buyer can read.",
    icon: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Zm0 0v5h5M9 13h6M9 17h4",
  },
  {
    title: "Backend-for-frontend",
    body: "Next.js API routes proxy to the order service with a shared secret, so the browser never talks to it directly.",
    icon: "M4 6h16M4 12h16M4 18h10",
  },
];

const STACK = [
  { group: "Frontend", items: ["Next.js 15 (App Router)", "React 19", "TypeScript", "Tailwind CSS v4"] },
  { group: "Backend", items: ["Node.js + Express 5", "Zod validation", "PDFKit", "Helmet & rate limiting"] },
  { group: "Data", items: ["Supabase Postgres", "Row-level security", "Supabase Auth", "Supabase Storage"] },
  { group: "Delivery", items: ["Docker & Compose", "Cloudflare Workers (OpenNext)", "GitHub", "Supabase CLI migrations"] },
];

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function BrowserFrame({ children, url }: { children: React.ReactNode; url: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-frame">
      <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 font-mono text-[11px] text-neutral-500 ring-1 ring-neutral-200">
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold text-brand-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {body && <p className="mt-4 text-lg leading-relaxed text-neutral-600">{body}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Nav */}
      <header className="sticky top-0 z-30 px-3 pt-3 sm:px-4">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-neutral-200/80 bg-white/85 pr-2 pl-3 shadow-card backdrop-blur-lg">
          <a href="#top" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-sm text-white">V</span>
            Varsha
          </a>
          <nav className="hidden items-center gap-1 text-sm text-neutral-500 md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="rounded-full px-3 py-1.5 transition hover:text-ink">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-brand-600/30 transition hover:bg-brand-700"
          >
            Get in touch
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-4 pt-16 pb-20 sm:pt-24">
          <div aria-hidden className="absolute -top-40 left-1/2 -z-10 size-[42rem] -translate-x-1/2 rounded-full bg-brand-200/50 blur-3xl" />
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-sm">
                <span className="size-2 rounded-full bg-accent-500" />
                Featured project · Case study
              </span>
              <h1 className="mt-6 text-5xl leading-[1.05] font-extrabold tracking-tight sm:text-7xl">
                Building <span className="text-brand-600">varsha-store</span>, a full-stack storefront.
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600">
                I designed and built an e-commerce platform end to end: a Next.js storefront, a Dockerized order
                microservice, and a secured Supabase database with transactional, oversell-proof checkout.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <a
                  href="#project"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition hover:-translate-y-0.5 hover:bg-brand-700"
                >
                  Explore the project <span aria-hidden>↓</span>
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-7 py-3.5 text-sm font-bold transition hover:border-brand-300 hover:text-brand-700"
                >
                  {EMAIL}
                </a>
              </div>
            </div>

            <div className="mt-16">
              <BrowserFrame url="varsha-store · home">
                <Image src={homeShot} alt="varsha-store home page with purple hero and perk cards" priority placeholder="blur" className="h-auto w-full" />
              </BrowserFrame>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-card">
                  <dt className="text-sm text-neutral-500">{s.label}</dt>
                  <dd className="mt-2 text-3xl font-extrabold tracking-tight text-brand-600">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Project gallery */}
        <section id="project" className="scroll-mt-24 px-4 py-20">
          <div className="mx-auto max-w-6xl space-y-12">
            <SectionHeading
              eyebrow="The project"
              title="A clean, modern shopping experience"
              body="varsha-store sells apparel, accessories, home goods and tech. The UI uses a bold purple brand, a floating navbar, and real product photography, and it adapts from desktop down to phone screens."
            />

            <div className="grid gap-6 lg:grid-cols-5">
              <figure className="min-w-0 lg:col-span-3">
                <BrowserFrame url="varsha-store · /shop">
                  <Image src={shopShot} alt="Shop page with search, category filters and product grid" placeholder="blur" className="h-auto w-full" />
                </BrowserFrame>
                <figcaption className="mt-3 text-sm text-neutral-500">
                  Shop: search, category pills, sorting and a responsive product grid.
                </figcaption>
              </figure>
              <div className="grid min-w-0 gap-6 lg:col-span-2">
                <figure className="min-w-0">
                  <BrowserFrame url="varsha-store · /products/merino-crew-sweater">
                    <Image src={productShot} alt="Product detail page for the Merino Crew Sweater" placeholder="blur" className="h-auto w-full" />
                  </BrowserFrame>
                  <figcaption className="mt-3 text-sm text-neutral-500">
                    Product page with live stock and quantity-aware add to cart.
                  </figcaption>
                </figure>
                <figure className="flex items-center gap-5 rounded-3xl bg-brand-900 p-6 text-white">
                  <div className="w-32 shrink-0 overflow-hidden rounded-[1.4rem] border-4 border-ink shadow-frame">
                    <Image src={mobileShot} alt="varsha-store on a phone" placeholder="blur" className="h-auto w-full" />
                  </div>
                  <figcaption>
                    <p className="text-lg font-bold">Mobile-first</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">
                      Layouts, navigation and the hero collapse gracefully down to a 390px phone screen.
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-24 bg-white px-4 py-20">
          <div className="mx-auto max-w-6xl space-y-12">
            <SectionHeading
              eyebrow="What it does"
              title="Production-minded features"
              body="Beyond the look, the store is built the way real commerce systems need to be: correct under load and safe by default."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <article
                  key={f.title}
                  className="rounded-3xl border border-neutral-200/80 bg-surface p-6 transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-card"
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-brand-600 text-white shadow-md shadow-brand-600/30">
                    <Icon d={f.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="scroll-mt-24 px-4 py-20">
          <div className="mx-auto max-w-6xl space-y-12">
            <SectionHeading
              eyebrow="How it fits together"
              title="Architecture"
              body="The storefront is the only thing the browser talks to. Order writes go through a separate service that holds the privileged database key."
            />
            <div className="rounded-[2rem] bg-brand-900 p-6 text-white sm:p-10">
              <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1.3fr_auto_1fr]">
                <ArchBox title="Browser" lines={["Customer UI", "Cart in localStorage"]} />
                <Arrow label="HTTPS" />
                <ArchBox
                  highlight
                  title="storefront-web"
                  lines={["Next.js pages + /api BFF routes", "Cloudflare Workers via OpenNext"]}
                />
                <Arrow label="JWT + internal key" />
                <ArchBox title="order-service" lines={["Express 5 · Zod · PDFKit", "Runs in Docker"]} />
              </div>
              <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto_1.3fr_auto_1fr]">
                <div className="hidden lg:block" />
                <div className="hidden lg:block w-24" />
                <div className="rounded-2xl border border-white/15 bg-white/5 p-5 lg:col-span-3">
                  <p className="font-mono text-xs tracking-wide text-brand-300 uppercase">Supabase</p>
                  <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                    <p><span className="font-semibold">Auth</span><br /><span className="text-white/70">Email + password, PKCE</span></p>
                    <p><span className="font-semibold">Postgres</span><br /><span className="text-white/70">RLS + place_order() transaction</span></p>
                    <p><span className="font-semibold">Storage</span><br /><span className="text-white/70">Public images, private invoices</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="scroll-mt-24 bg-white px-4 py-20">
          <div className="mx-auto max-w-6xl space-y-12">
            <SectionHeading eyebrow="Tools" title="Tech stack" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STACK.map((s) => (
                <div key={s.group} className="rounded-3xl border border-neutral-200/80 bg-surface p-6">
                  <h3 className="font-mono text-xs font-semibold tracking-wide text-brand-600 uppercase">{s.group}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <li key={i} className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-4 py-20">
          <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-900 px-6 py-16 text-center text-white sm:px-12">
            <div aria-hidden className="absolute -right-20 -bottom-24 -z-10 size-80 rounded-full bg-accent-500/40 blur-3xl" />
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Let&apos;s build something together.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Want a walkthrough of varsha-store or have a project in mind? Send me a message.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-brand-700 shadow-lg shadow-black/20 transition hover:-translate-y-0.5"
            >
              <Icon d="M4 6h16v12H4zM4 7l8 6 8-6" />
              {EMAIL}
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-neutral-500 sm:flex-row">
          <p className="font-semibold text-ink">Varsha</p>
          <p>© 2026 · Built with Next.js and Tailwind CSS</p>
          <a href={`mailto:${EMAIL}`} className="hover:text-brand-600">
            {EMAIL}
          </a>
        </div>
      </footer>
    </>
  );
}

function ArchBox({ title, lines, highlight = false }: { title: string; lines: string[]; highlight?: boolean }) {
  return (
    <div
      className={
        "rounded-2xl border p-5 " +
        (highlight ? "border-brand-300 bg-brand-600 shadow-lg shadow-black/20" : "border-white/15 bg-white/5")
      }
    >
      <p className="font-mono text-sm font-semibold">{title}</p>
      {lines.map((l) => (
        <p key={l} className="mt-1 text-sm text-white/70">
          {l}
        </p>
      ))}
    </div>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-1 py-1 text-white/60 lg:w-24">
      <span className="text-center font-mono text-[10px] tracking-wide uppercase">{label}</span>
      <span aria-hidden className="text-xl lg:rotate-0 rotate-90">→</span>
    </div>
  );
}
