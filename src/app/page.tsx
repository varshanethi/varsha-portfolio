import Image from "next/image";
import homeShot from "../../public/screens/home.png";
import shopShot from "../../public/screens/shop.png";
import productShot from "../../public/screens/product.png";
import mobileShot from "../../public/screens/mobile.png";

const EMAIL = "contact@nvarsha.com";
const GITHUB = "https://github.com/varshanethi";
const STORE_URL = "https://shop.nvarsha.com";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
];

const FACTS = [
  { label: "Role", value: "Full-stack developer" },
  { label: "Degree", value: "Engineering · IT" },
  { label: "Based in", value: "Australia" },
  { label: "Focus", value: "Web apps & APIs" },
];

const SKILLS = [
  {
    group: "Frontend",
    icon: "M4 5h16v11H4zM8 20h8M12 16v4",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Responsive UI"],
  },
  {
    group: "Backend",
    icon: "M5 7h14M5 12h14M5 17h14M8 4v16",
    items: ["Node.js", "Express", "REST APIs", "Zod validation", "Auth & sessions", "PDF generation"],
  },
  {
    group: "Data",
    icon: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
    items: ["PostgreSQL", "Supabase", "SQL & migrations", "Row-level security", "Transactions"],
  },
  {
    group: "DevOps & tools",
    icon: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
    items: ["Docker", "Docker Compose", "Git & GitHub", "Cloudflare Workers", "CI pipelines"],
  },
];

const PROJECT_FEATURES = [
  "Catalog with category filters, full-text search and sorting",
  "Supabase sign-in, protected checkout and order history",
  "Oversell-proof orders: one Postgres transaction locks stock",
  "Prices always read on the server, payloads validated with Zod",
  "PDF invoice per order, stored in a private bucket",
  "Separate Dockerized order service behind a Next.js BFF",
];

const PROJECT_STACK = ["Next.js 15", "React 19", "TypeScript", "Tailwind v4", "Express 5", "Supabase", "PostgreSQL", "Docker", "Cloudflare"];

function Icon({ d, size = 20 }: { d: string; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const GITHUB_ICON =
  "M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21";
const MAIL_ICON = "M4 6h16v12H4zM4 7l8 6 8-6";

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
      <p className="font-mono text-xs font-semibold tracking-widest text-brand-600 uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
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
            href="#contact"
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-brand-600/30 transition hover:bg-brand-700"
          >
            Get in touch
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-4 pt-14 pb-20 sm:pt-20">
          <div aria-hidden className="absolute -top-40 right-0 -z-10 size-[40rem] rounded-full bg-brand-200/50 blur-3xl" />
          <div aria-hidden className="absolute top-40 -left-40 -z-10 size-96 rounded-full bg-accent-500/10 blur-3xl" />

          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-sm">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Open to opportunities
              </span>
              <h1 className="mt-6 text-5xl leading-[1.04] font-extrabold tracking-tight sm:text-7xl">
                Hi, I&apos;m Varsha.
                <br />
                <span className="text-brand-600">Full-stack developer.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600">
                I&apos;m an engineering graduate in Information Technology based in Australia. I build fast, secure web
                applications end to end, from polished React interfaces to APIs, databases and deployment.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition hover:-translate-y-0.5 hover:bg-brand-700"
                >
                  View my work <span aria-hidden>↓</span>
                </a>
                <a
                  href={GITHUB}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-6 py-3.5 text-sm font-bold transition hover:border-brand-300 hover:text-brand-700"
                >
                  <Icon d={GITHUB_ICON} size={18} /> GitHub
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-6 py-3.5 text-sm font-bold transition hover:border-brand-300 hover:text-brand-700"
                >
                  <Icon d={MAIL_ICON} size={18} /> {EMAIL}
                </a>
              </div>
            </div>

            {/* Profile card */}
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 -z-10 rotate-3 rounded-[2.25rem] bg-gradient-to-br from-brand-400 to-accent-500 opacity-80" />
              <div className="rounded-[2rem] border border-neutral-200/80 bg-white p-6 shadow-frame sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-2xl font-extrabold text-white shadow-lg shadow-brand-600/30">
                    V
                  </span>
                  <div>
                    <p className="text-xl font-bold">Varsha</p>
                    <p className="text-sm text-neutral-500">Full-stack developer · Australia</p>
                  </div>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-3">
                  {FACTS.map((f) => (
                    <div key={f.label} className="rounded-2xl bg-surface p-4">
                      <dt className="font-mono text-[11px] tracking-wide text-neutral-500 uppercase">{f.label}</dt>
                      <dd className="mt-1 text-sm font-semibold">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 rounded-2xl bg-brand-900 p-4 font-mono text-[12px] leading-relaxed text-brand-100">
                  <span className="text-brand-300">const</span> varsha = {"{"}
                  <br />
                  &nbsp;&nbsp;stack: [<span className="text-accent-500">&quot;React&quot;</span>,{" "}
                  <span className="text-accent-500">&quot;Node&quot;</span>,{" "}
                  <span className="text-accent-500">&quot;Postgres&quot;</span>],
                  <br />
                  &nbsp;&nbsp;ships: <span className="text-emerald-300">true</span>,
                  <br />
                  {"}"};
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 bg-white px-4 py-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.3fr]">
            <SectionHeading eyebrow="About me" title="I like building the whole thing." />
            <div className="space-y-5 text-lg leading-relaxed text-neutral-600">
              <p>
                My background is an engineering degree in IT, and I enjoy working across the full stack. I&apos;m just as
                happy shaping a clean, responsive interface as I am designing a database schema or wiring up a secure API.
              </p>
              <p>
                I care about the details that make software trustworthy: data that stays correct under concurrent use,
                access rules enforced in the database, and code that&apos;s easy for the next person to read and deploy.
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 px-4 py-20">
          <div className="mx-auto max-w-6xl space-y-12">
            <SectionHeading eyebrow="Skills" title="What I work with" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SKILLS.map((s) => (
                <div
                  key={s.group}
                  className="rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-brand-300"
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-brand-600 text-white shadow-md shadow-brand-600/30">
                    <Icon d={s.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{s.group}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.items.map((i) => (
                      <li key={i} className="rounded-full border border-neutral-200 bg-surface px-3 py-1 text-sm">
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured project */}
        <section id="projects" className="scroll-mt-24 bg-white px-4 py-20">
          <div className="mx-auto max-w-6xl space-y-12">
            <SectionHeading
              eyebrow="Featured project"
              title="varsha-store"
              body="A full-stack e-commerce storefront I designed and built end to end: a Next.js storefront, a Dockerized order microservice, and a secured Supabase database with transactional checkout."
            />

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={STORE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition hover:-translate-y-0.5 hover:bg-brand-700"
              >
                Visit the live site <span aria-hidden>↗</span>
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 font-mono text-xs font-semibold text-emerald-700">
                <span className="size-2 rounded-full bg-emerald-500" />
                Live at shop.nvarsha.com
              </span>
            </div>

            <a href={STORE_URL} target="_blank" rel="noreferrer" className="block transition hover:-translate-y-1" aria-label="Open varsha-store live">
              <BrowserFrame url="shop.nvarsha.com">
                <Image src={homeShot} alt="varsha-store home page with purple hero and perk cards" placeholder="blur" className="h-auto w-full" />
              </BrowserFrame>
            </a>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-neutral-200/80 bg-surface p-6 sm:p-8">
                <h3 className="text-lg font-semibold">Highlights</h3>
                <ul className="mt-4 space-y-3">
                  {PROJECT_FEATURES.map((f) => (
                    <li key={f} className="flex gap-3 text-neutral-700">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                        <Icon d="m5 12.5 4.5 4.5L19 7.5" size={12} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <div className="rounded-3xl bg-brand-900 p-6 text-white sm:p-8">
                  <h3 className="text-lg font-semibold">Architecture</h3>
                  <ol className="mt-4 space-y-2 font-mono text-sm">
                    {[
                      ["Browser", "React UI · cart in localStorage"],
                      ["storefront-web", "Next.js pages + /api BFF · Cloudflare"],
                      ["order-service", "Express · Zod · PDFKit · Docker"],
                      ["Supabase", "Auth · Postgres + RLS · Storage"],
                    ].map(([name, desc], i) => (
                      <li key={name} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                        <span className="text-brand-300">{String(i + 1).padStart(2, "0")}</span>
                        <span>
                          <span className="font-semibold">{name}</span>
                          <span className="block text-white/65">{desc}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h3 className="font-mono text-xs font-semibold tracking-wide text-brand-600 uppercase">Built with</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {PROJECT_STACK.map((t) => (
                      <li key={t} className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-5">
              <figure className="min-w-0 lg:col-span-3">
                <BrowserFrame url="shop.nvarsha.com/shop">
                  <Image src={shopShot} alt="Shop page with search, category filters and product grid" placeholder="blur" className="h-auto w-full" />
                </BrowserFrame>
                <figcaption className="mt-3 text-sm text-neutral-500">Shop page: search, filters, sorting and product grid.</figcaption>
              </figure>
              <div className="grid min-w-0 gap-6 lg:col-span-2">
                <figure className="min-w-0">
                  <BrowserFrame url="shop.nvarsha.com/products/…">
                    <Image src={productShot} alt="Product detail page for the Merino Crew Sweater" placeholder="blur" className="h-auto w-full" />
                  </BrowserFrame>
                  <figcaption className="mt-3 text-sm text-neutral-500">Product page with live stock.</figcaption>
                </figure>
                <figure className="flex items-center gap-5 rounded-3xl bg-brand-50 p-5">
                  <div className="w-28 shrink-0 overflow-hidden rounded-[1.3rem] border-4 border-ink shadow-frame">
                    <Image src={mobileShot} alt="varsha-store on a phone" placeholder="blur" className="h-auto w-full" />
                  </div>
                  <figcaption>
                    <p className="font-bold">Mobile-first</p>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                      Navigation, hero and grids adapt down to a 390px phone screen.
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="scroll-mt-24 px-4 py-20">
          <div className="mx-auto max-w-6xl space-y-12">
            <SectionHeading eyebrow="Education" title="Where I studied" />
            <div className="flex flex-col gap-6 rounded-3xl border border-neutral-200/80 bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700">
                <Icon d="M22 10 12 5 2 10l10 5 10-5ZM6 12v5c3 2 9 2 12 0v-5" size={26} />
              </span>
              <div>
                <h3 className="text-xl font-semibold">Engineering graduate, Information Technology</h3>
                <p className="mt-1 text-neutral-500">Australia</p>
                <p className="mt-3 text-neutral-600">
                  Software engineering, databases, networks and systems design, now applied to building production-ready
                  web applications.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 px-4 pb-20">
          <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-900 px-6 py-16 text-center text-white sm:px-12">
            <div aria-hidden className="absolute -right-20 -bottom-24 -z-10 size-80 rounded-full bg-accent-500/40 blur-3xl" />
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">Let&apos;s build something together.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              I&apos;m looking for full-stack and web developer roles in Australia. Happy to chat about a role, a project
              or a walkthrough of varsha-store.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-brand-700 shadow-lg shadow-black/20 transition hover:-translate-y-0.5"
              >
                <Icon d={MAIL_ICON} />
                {EMAIL}
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-base font-bold text-white transition hover:bg-white/10"
              >
                <Icon d={GITHUB_ICON} />
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-neutral-500 sm:flex-row">
          <p className="font-semibold text-ink">Varsha · Full-stack developer</p>
          <p>© 2026 · Built with Next.js and Tailwind CSS</p>
          <a href={`mailto:${EMAIL}`} className="hover:text-brand-600">
            {EMAIL}
          </a>
        </div>
      </footer>
    </>
  );
}
