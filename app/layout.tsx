import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { CookieConsentProvider } from "./components/CookieConsent";
import { ADSENSE_CLIENT } from "@/lib/adsense";

const inter = Inter({ subsets: ["latin"] });

const ALUMNI_DESC =
  'Alumni association of Sacred Heart English Medium Higher Secondary School Moolamattom';
const ALUMNI_OG_IMAGE = '/images/logo.png';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://www.thesacreds.org'),
  title: 'Alumni Of The Sacreds',
  description: ALUMNI_DESC,
  openGraph: {
    type: 'website',
    siteName: 'Alumni Of The Sacreds',
    title: 'Alumni Of The Sacreds',
    description: ALUMNI_DESC,
    images: [{ url: ALUMNI_OG_IMAGE, alt: 'Alumni Of The Sacreds logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alumni Of The Sacreds',
    description: ALUMNI_DESC,
    images: [ALUMNI_OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-adsense-account" content={ADSENSE_CLIENT} />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className={inter.className}>
        <CookieConsentProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CookieConsentProvider>
      </body>
    </html>
  );
}