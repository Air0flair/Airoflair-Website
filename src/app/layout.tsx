// src/app/layout.tsx
import "./globals.css";
import { ReactNode } from "react";
import Script from "next/script";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const GA_ID = "G-CB9WEQEB2Y";

// NOTE: This is injected at build-time. You MUST redeploy after changing SWA env vars.
const RECAPTCHA_SITE_KEY = (process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "").trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Airoflair | Inspection & Asset Integrity Software',
    template: '%s | Airoflair',
  },
  description:
    'Airoflair provides inspection management software, offline mobile reporting and enterprise asset integrity solutions for industrial teams.',
  applicationName: 'Airoflair',
  icons: { icon: '/favicon.ico?v=20261119', shortcut: '/favicon.ico?v=20261119', apple: '/favicon.ico?v=20261119' },
  robots: { index: true, follow: true },
};

// Public organisation and website identity (no invented ratings, reviews or addresses).
const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Airoflair',
      url: SITE_URL,
      logo: `${SITE_URL}/images/brand-logo.webp`,
      description: 'Software for inspection reporting, asset integrity and industrial operations.',
      email: 'info@airoflair.com',
      sameAs: [
        'https://www.facebook.com/airoflair',
        'https://www.instagram.com/airoflair/',
        'https://www.linkedin.com/company/airoflair',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Airoflair',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
  ],
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>

        {/* Expose the key to client runtime (page.tsx reads window.__RECAPTCHA_SITE_KEY__) */}
        <Script id="recaptcha-site-key" strategy="beforeInteractive">
          {`window.__RECAPTCHA_SITE_KEY__ = ${JSON.stringify(RECAPTCHA_SITE_KEY)};`}
        </Script>

        {/* Load reCAPTCHA v3 (only if key exists) */}
        {RECAPTCHA_SITE_KEY ? (
          <Script
            src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
            strategy="afterInteractive"
          />
        ) : null}
      </head>

      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema).replace(/</g, '\\u003c') }}
        />
        <Header />
        <div id="page-content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
