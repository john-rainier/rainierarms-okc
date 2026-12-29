import { Suspense } from "react";
import Script from "next/script";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { getStoreContact } from "@/lib/cms";
import { getGoogleReviews } from "@/lib/google-reviews";
import { localBusinessSchema } from "@/lib/schema";
import { GA_MEASUREMENT_ID } from "@/lib/site-config";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [reviews, contact] = await Promise.all([getGoogleReviews(), getStoreContact()]);

  return (
    <>
      <JsonLd
        data={localBusinessSchema({
          value: reviews.rating,
          count: reviews.reviewCount,
          telephone: contact.phoneTel,
          email: contact.emailDisplay,
          reviews: reviews.reviews,
        })}
      />
      <Suspense fallback={null}>
        <AnnouncementBanner />
      </Suspense>
      <Header phoneDisplay={contact.phoneDisplay} phoneTel={contact.phoneTel} />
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
    </>
  );
}
