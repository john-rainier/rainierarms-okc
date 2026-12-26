import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { getGoogleReviews } from "@/lib/google-reviews";
import { localBusinessSchema } from "@/lib/schema";
import {
  GA_MEASUREMENT_ID,
  SITE_NAME,
  SITE_URL,
  STORE_ADDRESS,
} from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rainier Arms OKC | Oklahoma City Gun Store & Gunsmith",
    template: "%s | Rainier Arms OKC",
  },
  description:
    "Rainier Arms Oklahoma City is the flagship firearms showroom at 3208 Cooke Way. Staccato, suppressors, FFL transfers, and on-site gunsmithing. Mon–Sat 10–6 CT.",
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Rainier Arms OKC | Oklahoma City Gun Store & Gunsmith",
    description:
      "Premier high-end firearms showroom in southwest Oklahoma City with on-site gunsmithing, Staccato, suppressors, and FFL transfers.",
    images: [{ url: "/images/showcase/okc-building-exterior-front.jpg", width: 1600, height: 1067 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rainier Arms OKC",
    description: `Flagship firearms showroom at ${STORE_ADDRESS.full}.`,
    images: ["/images/showcase/okc-building-exterior-front.jpg"],
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const reviews = await getGoogleReviews();

  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable} ${jetbrains.variable} h-full`}>
      <body className="min-h-full bg-graphite font-sans text-bone antialiased">
        <JsonLd
          data={localBusinessSchema({
            value: reviews.rating,
            count: reviews.reviewCount,
          })}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
      </body>
    </html>
  );
}
