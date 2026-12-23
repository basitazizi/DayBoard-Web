import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { COMPANY, DESCRIPTION, SITE_URL, TAGLINE } from "@/lib/site";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `DayBoard — ${TAGLINE}`, template: "%s — DayBoard" },
  description: DESCRIPTION,
  applicationName: "DayBoard",
  authors: [{ name: COMPANY.name, url: COMPANY.url }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "DayBoard",
    title: `DayBoard — ${TAGLINE}`,
    description: DESCRIPTION,
    url: "/",
    locale: "en_US"
  },
  twitter: { card: "summary_large_image", title: `DayBoard — ${TAGLINE}`, description: DESCRIPTION },
  formatDetection: { telephone: false, address: false, email: false }
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body className="min-h-dvh">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <a
          href="#main"
          className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-xl bg-fg px-4 py-3 font-medium text-ink transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
