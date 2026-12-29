import Link from "next/link";
import { GunsmithingPriceList } from "@/components/GunsmithingPriceList";
import { JsonLd } from "@/components/JsonLd";
import {
  GUNSMITHING_PRICE_SHEET_HREF,
  GUNSMITHING_PRICES_AS_OF,
} from "@/lib/gunsmithing-prices";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, gunsmithingPricingSchema } from "@/lib/schema";
import { DIRECTIONS_URL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Gunsmithing Prices in OKC | Full Price List | Rainier Arms",
  description:
    "See all 27 gunsmithing prices at Rainier Arms OKC: AR-15, optics, handgun, cleaning and FRT work from $15. Download the PDF. 3208 Cooke Way, Oklahoma City.",
  path: "/gunsmithing/pricing/",
  absoluteTitle: true,
});

export default function GunsmithingPricingPage() {
  return (
    <>
      <JsonLd
        data={[
          gunsmithingPricingSchema(),
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "Gunsmithing", path: "/gunsmithing/" },
            { name: "Pricing", path: "/gunsmithing/pricing/" },
          ]),
        ]}
      />
      <header className="price-page-header">
        <div className="container-pad py-10 lg:py-14">
          <nav className="price-breadcrumb" aria-label="Breadcrumb">
            <Link href="/gunsmithing/">Gunsmithing</Link>
            <span aria-hidden="true">/</span>
            <span>Pricing</span>
          </nav>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.1rem,6vw,4.4rem)]">
            Gunsmithing Prices in Oklahoma City
          </h1>
          <p className="price-asof mt-4 font-mono text-[13px] leading-[18px] tracking-[0.08em] uppercase">
            Prices as of {GUNSMITHING_PRICES_AS_OF}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
            Every published OKC bench price is listed below, grouped by the work you bring in.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a className="btn btn-ghost w-full sm:w-auto" href={GUNSMITHING_PRICE_SHEET_HREF}>
              Download Price Sheet (PDF)
              <svg
                aria-hidden="true"
                className="ml-2 h-3.5 w-3.5"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M8 2.5v8.2M4.6 8.1 8 11.5l3.4-3.4M3 13.5h10"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              </svg>
            </a>
          </div>
        </div>
      </header>
      <GunsmithingPriceList />
      <section className="container-pad flex flex-col gap-4 py-12 sm:flex-row sm:flex-wrap sm:items-center">
        <Link className="btn btn-primary w-full sm:w-auto" href="/gunsmithing/">
          Back to gunsmithing
        </Link>
        <Link className="btn btn-ghost w-full sm:w-auto" href="/contact/">
          Contact the store
        </Link>
        <a
          className="btn btn-ghost w-full sm:w-auto"
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noreferrer"
        >
          Get directions
        </a>
      </section>
    </>
  );
}
