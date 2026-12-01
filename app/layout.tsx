// ─── ROOT LAYOUT ──────────────────────────────────────────────────────────────
// This file wraps every page in the app.
// It sets the <html> and <body> tags + shared metadata (tab title, description).
// ──────────────────────────────────────────────────────────────────────────────

import type { Metadata } from "next";
import "./globals.css";

// ─── CHANGE THE PAGE METADATA HERE ───────────────────────────────────────────
// These values appear in the browser tab, search results, and link previews.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.brownanalyticsclub.org"),  // ← the site's real address
  title: "Brown Analytics Club",                           // ← Tab title
  description:
    "Democratizing data at Brown University through education, consulting, and research.", // ← Description
  applicationName: "Brown Analytics Club",
  openGraph: {
    siteName: "Brown Analytics Club",
    title: "Brown Analytics Club",
    url: "/",
    type: "website",
  },
};

// Tells Google the site's name, so search results say "Brown Analytics Club"
// instead of the old "Brown Analytics Group".
const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Brown Analytics Club",
  alternateName: ["BAC", "Brown Analytics Group"],
  url: "https://www.brownanalyticsclub.org/",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* The body tag inherits global styles from globals.css */}
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
