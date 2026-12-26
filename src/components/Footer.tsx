import Link from "next/link";
import {
  DIRECTIONS_URL,
  SITE_NAME,
  SOCIAL_LINKS,
  STORE_ADDRESS,
  STORE_EMAIL,
  STORE_HOURS,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_TEL,
  STORE_RATING,
} from "@/lib/site-config";

const links = [
  { href: "/showroom/", label: "Showroom" },
  { href: "/staccato/", label: "Staccato" },
  { href: "/suppressors/", label: "Suppressors" },
  { href: "/gunsmithing/", label: "Gunsmithing" },
  { href: "/ffl-transfers/", label: "FFL Transfers" },
  { href: "/events/", label: "Events" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/our-stores/", label: "Our Stores" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "Contact" },
  { href: "/apply/", label: "Apply" },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-charcoal">
      <div className="container-pad grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="kicker">Flagship Showroom</p>
          <h2 className="display mt-3 text-4xl">{SITE_NAME}</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-bone/75">
            High-end firearms, Staccato and Nighthawk pistols, suppressors, FFL transfers, and on-site
            gunsmithing in southwest Oklahoma City.
          </p>
          <p className="mt-4 font-mono text-sm">{STORE_RATING.label}</p>
        </div>
        <div>
          <p className="kicker">Visit</p>
          <p className="mt-3 text-sm leading-7">
            {STORE_ADDRESS.full}
            <br />
            <a href={`tel:${STORE_PHONE_TEL}`}>{STORE_PHONE_DISPLAY}</a>
            <br />
            <a href={`mailto:${STORE_EMAIL}`}>{STORE_EMAIL}</a>
            <br />
            {STORE_HOURS.display}
          </p>
          <a className="mt-4 inline-block text-sm underline underline-offset-4" href={DIRECTIONS_URL}>
            Directions
          </a>
        </div>
        <div>
          <p className="kicker">Explore</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="container-pad flex flex-col gap-3 border-t border-hairline py-5 text-xs text-steel md:flex-row md:items-center md:justify-between">
        <p>© 2027 Rainier Arms Oklahoma City. All rights reserved.</p>
        <div className="flex flex-wrap gap-4">
          {SOCIAL_LINKS.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
