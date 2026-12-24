import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { STYLE_IDS } from "@/lib/render/types";

const SAMPLES: Record<string, string> = {
  flatplus: "build/passing?c=,2ea44f&i=github",
  gradient: "status/stable?c=,6366f1",
  outline: "node/%E2%89%A5_20?c=2f9e44",
  pill: "docs/online?c=7048e8",
  glossy: "deploy/live?c=2b8a3e",
  neon: "uptime/99.98%25?c=,39ff14",
  retro: "made_with/coffee?c=,ff8fab",
  minimal: "build/passing?c=2ea44f",
  ribbon: "step_1/install/configure?c=1971c2",
  terminal: "node/20.x/npm/10.2",
};

const HERO_BADGES = [
  "/b/gradient/build/passing.svg?c=,2ea44f&i=github",
  "/s/npm/version/react?style=pill",
  "/s/github/stars/vercel/next.js?style=glossy",
  "/b/neon/uptime/99.98%25.svg?c=,39ff14",
  "/b/ribbon/step_1/install/ship.svg?c=1971c2",
];

const BENEFITS = [
  ["Looks like your project, not everyone else's", "Ten distinctive styles, from gradient capsules and glossy buttons to neon, retro blocks and terminal windows. Most badge services give you five flat variants."],
  ["Live numbers, always fresh", "Stars, releases, downloads, build status, coverage and licences straight from GitHub, npm, PyPI, crates.io and Codecov. Point it at any public JSON file for the rest."],
  ["Fast everywhere", "Badges are tiny SVGs cached on a global CDN with ETag support, so your README loads instantly and the origin stays out of the way."],
  ["Dark mode that just works", "Every badge follows the reader's light or dark theme automatically, or you can force one. No more badges that vanish on GitHub's dark theme."],
  ["More than a label and a number", "Inline sparklines, stacked multi-value badges, icons for 3,000+ tools, colour-by-threshold, and gentle pulse, shimmer or blink animation that respects reduced motion."],
  ["No signup. No tracking scripts.", "Build a badge, copy it, done. Every setting lives in the URL, so a badge is just a link you can share, version and edit by hand."],
] as const;

const AUDIENCE = [
  ["Open source maintainers", "Show build status, coverage, version and downloads at the top of your README."],
  ["Teams and internal docs", "Surface service health, deploy status and metrics from any JSON endpoint."],
  ["Docs, blogs and landing pages", "Tech-stack badges, roadmap steps and status chips that match your brand."],
  ["Anyone who ships a package", "Give npm, PyPI and crates.io packages a polished, consistent look."],
] as const;

const SOURCES = ["GitHub (stars, forks, releases, Actions)", "npm", "PyPI", "crates.io", "Codecov", "Any public JSON", "Your own numbers"];

const FAQ = [
  ["Is Badgesmith free?", "Yes. There is no signup, no API key and no limit for normal README use."],
  ["How is it different from shields.io?", "Badgesmith has ten original styles instead of five, built-in dark mode, sparklines, animation, stacked values, an editor that keeps your settings in the URL, and a catalogue of thousands of tool badges. It is smaller on purpose: fewer integrations today, a better-looking result."],
  ["How do I add a badge to my README?", "Design it in the editor, then copy the Markdown. It looks like ![build](https://badge.daywalker.dev/b/pill/build/passing.svg?c=,2ea44f) and works anywhere Markdown images do."],
  ["Does it support dark mode?", "Yes. By default each badge adapts to the viewer's colour scheme. Add t=light or t=dark to force one."],
  ["Can it show live data?", "Yes. Use the live sources for GitHub, npm, PyPI, crates.io and Codecov, or point the JSON source at any public https URL and a path such as $.version."],
  ["How often do live badges update?", "Responses are cached for about an hour so upstream APIs stay happy. GitHub may keep an image for a few minutes on its side as well."],
] as const;

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
            description: DESCRIPTION,
          },
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: SITE_NAME,
            url: SITE_URL,
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Any",
            description: DESCRIPTION,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            creator: { "@type": "Organization", name: "Daywalker", url: "https://daywalker.dev" },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          },
        ]}
      />
      <main className="mx-auto max-w-5xl px-4 py-14">
        <section className="mb-20 text-center sm:text-left">
          <p className="mb-3 text-sm font-medium text-accent">Free README badge generator</p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">README badges with real character, powered by live data.</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Design a badge in seconds, copy the Markdown, and ship. Ten original styles, live GitHub, npm, PyPI and Codecov numbers, automatic dark mode, sparklines and animation. No signup.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
            <Link href="/editor" className="flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-medium text-white hover:opacity-90">
              <span aria-hidden="true">🛠️</span>
              Make a badge
            </Link>
            <Link href="/catalogue" className="flex items-center gap-2 rounded-lg border border-line px-5 py-2.5 hover:border-muted">
              <span aria-hidden="true">📚</span>
              Browse the catalogue
            </Link>
            <a href="https://github.com/apps/badgesmith" className="flex items-center gap-2 rounded-lg border border-line px-5 py-2.5 hover:border-muted" target="_blank" rel="noreferrer">
              <picture>
                <source media="(prefers-color-scheme: dark)" srcSet="https://cdn.simpleicons.org/github/white" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://cdn.simpleicons.org/github" alt="" width="16" height="16" />
              </picture>
              Install the GitHub App
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:justify-start" aria-label="Example badges">
            {HERO_BADGES.map((src) => (
              <li key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="Example badge" />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="why" className="mb-20">
          <h2 id="why" className="mb-2 text-2xl font-bold">
            Why developers pick Badgesmith
          </h2>
          <p className="mb-8 max-w-2xl text-muted">A README is your project&apos;s front door. Badges are the first thing people scan, so they should be fast, readable and yours.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(([t, d]) => (
              <div key={t} className="rounded-xl border border-line bg-surface p-5">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="styles" className="mb-20">
          <h2 id="styles" className="mb-2 text-2xl font-bold">
            Ten styles, one URL
          </h2>
          <p className="mb-6 max-w-2xl text-muted">Switch style by changing one word in the URL. Every style supports icons, colours, themes and stacked values.</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {STYLE_IDS.map((s) => (
              <li key={s} className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4">
                <span className="font-mono text-sm text-muted">{s}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/b/${s}/${SAMPLES[s].replace("?", ".svg?")}`} alt={`${s} badge style example`} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="live" className="mb-20">
          <h2 id="live" className="mb-2 text-2xl font-bold">
            Live data and motion
          </h2>
          <p className="mb-6 max-w-2xl text-muted">Real numbers pulled on demand and cached, with sparklines, stacked values and animation when you want them.</p>
          <ul className="mb-6 grid gap-3 sm:grid-cols-2">
            {[
              ["/s/github/stars/vercel/next.js?style=flatplus", "Live GitHub stars"],
              ["/s/npm/downloads/react?style=gradient", "npm downloads with sparkline"],
              ["/s/pypi/version/requests?style=pill", "PyPI version"],
              ["/s/crates/downloads/serde?style=terminal", "crates.io downloads"],
              ["/b/glossy/ci/passing.svg?c=,2ea44f&a=shimmer", "Shimmer animation"],
              ["/b/pill/live/ok.svg?c=,12b886&a=pulse", "Pulse animation"],
            ].map(([src, note]) => (
              <li key={src} className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4">
                <span className="text-sm text-muted">{note}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={note} />
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted">Sources: {SOURCES.join(" · ")}.</p>
        </section>

        <section aria-labelledby="how" className="mb-20">
          <h2 id="how" className="mb-6 text-2xl font-bold">
            Three steps to a better README
          </h2>
          <ol className="grid gap-5 sm:grid-cols-3">
            {[
              ["1. Design", "Pick a style, colours and an icon in the editor, or grab a ready-made badge from the catalogue."],
              ["2. Copy", "Take the Markdown, HTML, URL or React snippet. The editor URL is shareable too."],
              ["3. Ship", "Paste it into your README. It is a plain image link, so it works on GitHub, GitLab, npm, docs and blogs."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-xl border border-line bg-surface p-5">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ol>
          <pre className="mt-5 overflow-x-auto rounded-xl border border-line bg-surface p-4 font-mono text-xs">{`![build](${SITE_URL}/b/pill/build/passing.svg?c=,2ea44f&i=github)
![stars](${SITE_URL}/s/github/stars/vercel/next.js?style=glossy)`}</pre>
        </section>

        <section aria-labelledby="who" className="mb-20">
          <h2 id="who" className="mb-6 text-2xl font-bold">
            Made for people who ship
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {AUDIENCE.map(([t, d]) => (
              <div key={t}>
                <h3 className="font-semibold">{t}</h3>
                <p className="text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="faq" className="mb-20">
          <h2 id="faq" className="mb-6 text-2xl font-bold">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-line rounded-xl border border-line bg-surface">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group p-4">
                <summary className="cursor-pointer font-medium">{q}</summary>
                <p className="mt-2 text-sm text-muted">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-surface p-8 text-center">
          <h2 className="text-2xl font-bold">Give your README a glow-up</h2>
          <p className="mx-auto mt-2 max-w-md text-muted">It takes about thirty seconds, and it is free.</p>
          <Link href="/editor" className="mt-5 inline-block rounded-lg bg-accent px-6 py-2.5 font-medium text-white hover:opacity-90">
            Open the editor
          </Link>
        </section>
      </main>
    </>
  );
}
