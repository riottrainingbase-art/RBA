import {CancellationNotice} from '@/components/cancellation-notice';
import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import "./globals.css";
import "./platform-v9.css";
import "./brand-system.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#111211",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://riotbasketballacademy.com"),
  manifest: "/rba-definitive/manifest.json",
  title: { default: "Riot Basketball Academy | Youth Development from Japan to Asia", template: "%s | Riot Basketball Academy" },
  description: "Riot Basketball Academy is a Japan-based youth basketball development organisation connecting modern fundamentals, physical preparation, coach learning and meaningful exchange across Asia.",
  // Canonicals and hreflang belong to individual pages. Setting "/" globally would
  // incorrectly canonicalize informational and programme pages to the homepage.
  keywords: ["Riot Basketball Academy", "RBA Japan", "youth basketball development", "basketball clinic Japan", "U12 basketball", "coach education", "Asia basketball exchange"],
  authors: [{ name: "Riot Basketball Academy" }],
  openGraph: {
    type: "website", locale: "en_US", siteName: "Riot Basketball Academy",
    title: "Riot Basketball Academy | Built in the gym. Connected across Asia.",
    description: "Youth basketball development, clinics, field notes, coach learning and meaningful exchange from Japan to Asia.",
    images: [{ url: "/rba-court-hero.png", width: 1664, height: 935, alt: "An indoor basketball court after practice" }],
  },
  twitter: { card: "summary_large_image", title: "Riot Basketball Academy Japan", description: "Built in the gym. Connected across Asia.", images: ["/rba-court-hero.png"] },
  icons: {
    icon: "/rba-logo-original.jpg",
    shortcut: "/rba-logo-original.jpg",
    apple: "/rba-logo-original.jpg",
  },
  appleWebApp: {
    capable: true,
    title: "RBA",
    statusBarStyle: "black-translucent",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestLanguage=(await headers()).get("x-rba-lang");
  const language=requestLanguage==="ja"||requestLanguage==="zh-Hant-TW"||requestLanguage==="zh-CN"||requestLanguage==="mn"||requestLanguage==="ko"||requestLanguage==="ms"?requestLanguage:"en";
  return (
    <html lang={language} suppressHydrationWarning>
      <body className="antialiased rba-brand-theme">
        <Script id="vercel-analytics-bootstrap" strategy="afterInteractive">{`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}`}</Script>
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context":"https://schema.org", "@type":"SportsOrganization", name:"Riot Basketball Academy", alternateName:"RBA",
          url:"https://riotbasketballacademy.com", logo:"https://riotbasketballacademy.com/rba-logo-original.jpg",
          description:"Japan-based youth basketball development organisation connecting modern fundamentals, physical preparation, coach learning and meaningful exchange across Asia.",
          founder:{"@type":"Person",name:"Masato Nishio",alternateName:"西尾優人"}, address:{"@type":"PostalAddress",addressLocality:"Sendai",addressCountry:"JP"},
          email:"riot.training.base@gmail.com", sameAs:["https://www.instagram.com/riot.basketball.academy/","https://www.threads.com/@riot.basketball.academy","https://note.com/rba_official","https://linktr.ee/riotbasketballacademy"]
        }) }} />
        <CancellationNotice/>
        {children}
        <nav aria-label="Legal information" style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"1.25rem",padding:"1.25rem",fontSize:"0.8rem",borderTop:"1px solid #ddd"}}><a href="/ja/legal" hrefLang="ja" lang="ja">特定商取引法に基づく表記（日本語の法的文書）/ Legal notice (Japanese legal document)</a><a href="/ja/privacy" hrefLang="ja" lang="ja">プライバシーポリシー（日本語）/ Privacy policy (in Japanese)</a></nav>
      </body>
    </html>
  );
}
