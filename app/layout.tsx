import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Badgesmith", template: "%s · Badgesmith" },
  description: "Design and serve your own README badges: ten styles, live data, themes and animation.",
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
            <Link href="/" className="font-bold">
              Badgesmith
            </Link>
            <Link href="/editor" className="text-muted hover:text-foreground">
              Editor
            </Link>
            <Link href="/catalogue" className="text-muted hover:text-foreground">
              Catalogue
            </Link>
            <Link href="/boards" className="text-muted hover:text-foreground">
              Boards
            </Link>
          </nav>
        </header>
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
