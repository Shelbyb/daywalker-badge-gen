import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { DESCRIPTION, KEYWORDS, SITE_NAME, SITE_URL, TAGLINE } from "@/lib/site";
import { featureEnabled } from "@/lib/features";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: ${TAGLINE} for GitHub, npm and more`, template: `%s · ${SITE_NAME}` },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: "Daywalker", url: "https://daywalker.dev" }],
  creator: "Daywalker",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: "/", title: `${SITE_NAME}: ${TAGLINE}`, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: `${SITE_NAME}: ${TAGLINE}`, description: DESCRIPTION },
  manifest: "/manifest.webmanifest",
  category: "developer tools",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1116" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="border-b border-line">
          <nav className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3 text-sm" aria-label="Main">
            <Link href="/" className="flex items-center gap-2 font-bold">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-128.png" alt="" width={28} height={28} />
              Badgesmith
            </Link>
            <Link href="/editor" className="text-muted hover:text-foreground">
              Editor
            </Link>
            <Link href="/catalogue" className="text-muted hover:text-foreground">
              Catalogue
            </Link>
            <Link href="/icons" className="text-muted hover:text-foreground">
              Icons
            </Link>
            <Link href="/boards" className="text-muted hover:text-foreground">
              Boards
            </Link>
          </nav>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line py-6 text-center text-sm text-muted">
          <span>© 2026, Daywalker.dev</span>
          {featureEnabled("privacy") && <><span className="mx-2">·</span><Link href="/privacy" className="hover:text-foreground">Privacy</Link></>}
          {featureEnabled("privacy") && featureEnabled("legal") && <span className="mx-2">·</span>}
          {featureEnabled("legal") && <Link href="/terms" className="hover:text-foreground">Terms</Link>}
          <span className="mx-2">·</span>
          <a href="https://github.com/Shelbyb/daywalker-badge-gen" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">
            <picture>
              <source media="(prefers-color-scheme: dark)" srcSet="https://cdn.simpleicons.org/github/white" />
              <img src="https://cdn.simpleicons.org/github" alt="" width="14" height="14" />
            </picture>
            GitHub
          </a>
        </footer>
      </body>
    </html>
  );
}
