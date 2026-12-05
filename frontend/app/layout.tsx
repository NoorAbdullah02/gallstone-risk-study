import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { ThemeProvider, themeInitScript } from "@/components/theme-provider";
import { POSTER_ID, REPO_LABEL, REPO_URL } from "@/lib/site";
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
  title: "Gallstone Risk Study",
  description:
    "Leakage-aware machine learning evaluation for gallstone disease risk prediction from clinical and laboratory data.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#080b13" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-grid">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
            <p>Exploratory research tool &mdash; not validated for clinical deployment.</p>
            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="font-medium text-foreground/80 underline decoration-border underline-offset-4 transition-colors hover:text-primary"
              >
                Source code &amp; data on GitHub
              </a>
              <span aria-hidden="true">&middot;</span>
              <span className="font-mono">{REPO_LABEL}</span>
              <span aria-hidden="true">&middot;</span>
              <span>Poster {POSTER_ID}</span>
            </p>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
