import Link from "next/link";
import { getGoogleReviews } from "@/lib/google-reviews";
import {
  DIRECTIONS_URL,
  FOOTER_INFO_LINKS,
  FOOTER_STORE_LINKS,
  formatStoreRatingLabel,
  SITE_NAME,
  SOCIAL_LINKS,
  STORE_ADDRESS,
  STORE_EMAIL,
  STORE_HOURS,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_TEL,
  type SocialNetwork,
} from "@/lib/site-config";

function SocialIcon({ network }: { network: SocialNetwork }) {
  const common = {
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    className: "h-5 w-5",
    fill: "currentColor",
  };

  switch (network) {
    case "instagram":
      return (
        <svg {...common}>
          <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 1.7A3.3 3.3 0 0 0 4.7 8v8A3.3 3.3 0 0 0 8 19.3h8A3.3 3.3 0 0 0 19.3 16V8A3.3 3.3 0 0 0 16 4.7H8Zm8.15 1.55a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1ZM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2Zm0 1.7A2.1 2.1 0 1 0 14.1 12 2.1 2.1 0 0 0 12 9.9Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <path d="M14.2 21v-7.2h2.42l.36-2.8H14.2V9.2c0-.81.22-1.36 1.39-1.36H17V5.32A18.4 18.4 0 0 0 14.86 5.2c-2.12 0-3.57 1.3-3.57 3.68v2.12H9v2.8h2.29V21h2.91Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <path d="M22.4 7.2a2.7 2.7 0 0 0-1.9-1.92C18.7 4.8 12 4.8 12 4.8s-6.7 0-8.5.48A2.7 2.7 0 0 0 1.6 7.2 28.4 28.4 0 0 0 1.12 12a28.4 28.4 0 0 0 .48 4.8 2.7 2.7 0 0 0 1.9 1.92c1.8.48 8.5.48 8.5.48s6.7 0 8.5-.48a2.7 2.7 0 0 0 1.9-1.92A28.4 28.4 0 0 0 22.88 12a28.4 28.4 0 0 0-.48-4.8ZM9.9 15.1V8.9L15.4 12 9.9 15.1Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <path d="M17.7 3.5h2.86l-6.25 7.14L21.7 20.5h-5.76l-4.51-5.9-5.16 5.9H3.4l6.69-7.64L2.5 3.5h5.9l4.08 5.4 5.22-5.4Zm-1 15.3h1.58L7.38 5.12H5.68l11.02 13.68Z" />
        </svg>
      );
    case "yelp":
      return (
        <svg {...common}>
          <path d="M13.05 12.86c.42.4.4 1.08-.06 1.44l-3.7 2.9c-.5.4-1.24.08-1.3-.55l-.5-4.86c-.06-.62.58-1.06 1.14-.78l4.42 1.85Zm-1.2-1.7c-.5.28-1.14-.08-1.16-.66l-.2-4.9c-.02-.64.7-1.04 1.22-.66l3.86 2.86c.5.38.4 1.16-.18 1.38l-3.54 1.98Zm6.7.18c.5.16.7.76.4 1.2l-2.5 3.7c-.36.52-1.16.4-1.34-.2l-1.28-4.5c-.16-.58.4-1.1.96-.9l3.76 1.7Zm-8.9 3.08c.4.46.2 1.18-.38 1.36l-4.5 1.4c-.6.18-1.16-.4-.96-.98l1.62-4.4c.22-.58 1-.66 1.34-.16l2.88 2.78Zm4.08 2.02c.5-.28 1.12.12 1.06.7l-.46 4.86c-.06.64-.82.94-1.28.5l-3.28-3.18c-.44-.44-.28-1.2.3-1.4l3.66-1.48Z" />
        </svg>
      );
  }
}

function FooterLinkColumn({
  kicker,
  links,
}: {
  kicker: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div className="min-w-0">
      <p className="kicker">{kicker}</p>
      <nav className="footer-nav mt-4 flex flex-col gap-2.5 text-sm leading-6" aria-label={kicker}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="w-fit hover:text-white">
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export async function Footer() {
  const reviews = await getGoogleReviews();
  const ratingLabel = formatStoreRatingLabel(reviews.rating, reviews.reviewCount, reviews.live);

  return (
    <footer className="border-t border-hairline bg-charcoal">
      <div className="container-pad grid items-start gap-x-10 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.1fr_0.75fr_0.75fr] lg:gap-x-12">
        <div className="min-w-0">
          <p className="kicker">Flagship Showroom</p>
          <h2 className="display mt-3 text-[clamp(1.85rem,2.6vw,2.45rem)]">{SITE_NAME}</h2>
          <p className="mt-3 font-mono text-xs tracking-[0.16em] text-steel uppercase">
            Pursue with Passion
          </p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-bone/75">
            High-end firearms, Staccato and Nighthawk pistols, suppressors, FFL transfers, and on-site
            gunsmithing in southwest Oklahoma City.
          </p>
          <p className="mt-4 font-mono text-sm leading-6">{ratingLabel}</p>
        </div>

        <div className="min-w-0">
          <p className="kicker">Visit</p>
          <div className="footer-visit mt-4 flex flex-col gap-2.5 text-sm leading-6">
            <p>{STORE_ADDRESS.full}</p>
            <a className="w-fit hover:text-white" href={`tel:${STORE_PHONE_TEL}`}>
              {STORE_PHONE_DISPLAY}
            </a>
            <a className="w-fit break-all hover:text-white" href={`mailto:${STORE_EMAIL}`}>
              {STORE_EMAIL}
            </a>
            <p>{STORE_HOURS.display}</p>
            <a
              className="mt-1 w-fit underline underline-offset-4 hover:text-white"
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
            >
              Directions
            </a>
          </div>
        </div>

        <FooterLinkColumn kicker="Store" links={FOOTER_STORE_LINKS} />
        <FooterLinkColumn kicker="Info" links={FOOTER_INFO_LINKS} />
      </div>

      <div className="container-pad flex flex-col gap-4 border-t border-hairline py-5 text-xs text-steel sm:flex-row sm:items-center sm:justify-between">
        <p>© 2027 Rainier Arms Oklahoma City. All rights reserved.</p>
        <div className="footer-social flex items-center gap-1 self-end sm:self-auto">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={link.label}
              title={link.label}
              className="inline-flex h-10 w-10 items-center justify-center transition-colors"
            >
              <SocialIcon network={link.id} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
