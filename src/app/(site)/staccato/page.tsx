import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { STACCATO_FAQS } from "@/lib/faqs";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";
import { StaccatoLineup } from "./StaccatoLineup";
import s from "./staccato.module.css";

export const metadata = pageMetadata({
  title: "Staccato 2011 Dealer in Oklahoma City",
  description:
    "Shop Staccato 2011 pistols at Rainier Arms OKC, 3208 Cooke Way. Optic-ready models, Nighthawk and high-end pistols, on-site setup, and Oklahoma City FFL support.",
  path: "/staccato/",
  image: SHOWCASE.custom2011.src,
});

function Plus() {
  return <span className={s.plus} aria-hidden="true" />;
}

function FaqAnswer({ text }: { text: string }) {
  const parts = text.split(STORE_PHONE_DISPLAY);
  if (parts.length === 1) {
    return <p>{text}</p>;
  }

  return (
    <p>
      {parts.map((part, index) => (
        <span key={`${part}-${index}`}>
          {part}
          {index < parts.length - 1 ? (
            <a href={`tel:${STORE_PHONE_TEL}`}>{STORE_PHONE_DISPLAY}</a>
          ) : null}
        </span>
      ))}
    </p>
  );
}

const related = [
  { href: "/gunsmithing/", label: "Gunsmithing" },
  { href: "/ffl-transfers/", label: "FFL transfers" },
  { href: "/suppressors/", label: "Suppressors" },
  { href: "/brands/", label: "Top brands" },
  { href: "/rainier-arms-okc-has-the-best-2011s-in-the-market/", label: "Best 2011s" },
] as const;

export default function StaccatoPage() {
  return (
    <div className={s.page}>
      <JsonLd
        data={[
          faqSchema(STACCATO_FAQS),
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "Staccato", path: "/staccato/" },
          ]),
        ]}
      />

      <section className={s.hero}>
        <h1 className={s.h1}>Staccato 2011 pistols in Oklahoma City</h1>
        <div className={s.heroPhoto}>
          <Image
            src={SHOWCASE.custom2011.src}
            alt="Staccato pistol with a red dot sight on a rusted steel star, photographed at Rainier Arms"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 52vw, 100vw"
            className={s.heroImage}
          />
        </div>
        <div className={s.heroBottom}>
          <div className={s.heroIntro}>
            <p>Rainier Arms OKC is a Staccato dealer. Handle optic-ready pistols in the showroom.</p>
          </div>
          <a className={s.heroLink} href="#lineup">
            View models <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className={s.lineup} id="lineup">
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <h2 className={s.h2}>Staccato models in Oklahoma City</h2>
            <p className={s.kicker}>HD and 2011 models</p>
          </div>
          <StaccatoLineup />
        </div>
      </section>

      <section className={s.specs}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <h2 className={s.h2}>Know before you buy</h2>
          </div>
          <div className={s.services}>
            <p>
              Our on-site{" "}
              <Link href="/gunsmithing/">gunsmiths mount optics and install sights</Link>. If you
              want slide milling or Cerakote, we coordinate that work off site and keep you updated.
            </p>
            <p>
              Bought a pistol elsewhere? We handle <Link href="/ffl-transfers/">transfers</Link>: $35
              for a standard FFL transfer and $75 for an NFA transfer.
            </p>
          </div>
          <div className={s.accordions}>
            <details className={s.accordion}>
              <summary>
                Staccato HD vs. Staccato 2011 <Plus />
              </summary>
              <div className={s.detailBody}>
                <div className={s.block}>
                  <ul>
                    <li>
                      <strong>Magazines:</strong> HD pistols take Glock-pattern magazines. The
                      earlier Staccato 2011 models take their own double-stack 2011 magazines, and
                      those don&apos;t fit the HD.
                    </li>
                    <li>
                      <strong>Optics:</strong> HD pistols use Staccato&apos;s HOST mount, which
                      attaches the red dot directly to the slide with a spacer. Optics-ready earlier
                      models use the Dawson Precision Optic (DPO) cut, and DPO mounting kits
                      don&apos;t fit HD pistols.
                    </li>
                    <li>
                      <strong>Controls:</strong> The HD has a safety and a slide stop on both sides,
                      plus a reversible magazine catch.
                    </li>
                    <li>
                      <strong>Grip:</strong> The HD grip is narrower, with a higher beavertail and no
                      grip safety.
                    </li>
                    <li>
                      <strong>Drop safety:</strong> The HD uses a Series 80-style firing system,
                      which is built to be drop safe. The earlier Staccato 2011 models use a
                      traditional Series 70-style system.
                    </li>
                  </ul>
                </div>
                <div className={[s.block, s.innerBlock].join(" ")}>
                  <h3>Magazines and holsters</h3>
                  <p>
                    Each HD comes with two steel magazines: 15-round for the HD C3.6 and HD C4X, and
                    18-round for the HD P4, HD P4.5 and HD P4X. Ask us about spare magazines that
                    match your model. Use a holster made for your exact model, especially if you plan
                    to carry with a light.
                  </p>
                </div>
              </div>
            </details>
            <details className={s.accordion}>
              <summary>
                Custom pistols and suppressors <Plus />
              </summary>
              <div className={s.detailBody}>
                <h3>A suppressed Staccato 2011 P</h3>
                <p>
                  A red dot, light, and suppressor on a Staccato is the kind of complete pistol OKC
                  customers ask to handle. We will walk you through the host and the can. See{" "}
                  <Link href="/suppressors/">suppressors</Link> for more.
                </p>
                <h3>Custom and engraved 2011s</h3>
                <p>
                  Custom and engraved 2011s sit with the Staccato selection. If you want a pistol
                  with finish work as serious as the trigger, start on this counter. See{" "}
                  <Link href="/brands/">top brands</Link> and{" "}
                  <Link href="/rainier-arms-okc-has-the-best-2011s-in-the-market/">
                    why Rainier Arms OKC has the best 2011s
                  </Link>
                  .
                </p>
                <h3>A 2011 destination in southwest OKC</h3>
                <p>
                  Rainier Arms Oklahoma City keeps Staccato at the center of the pistol counter.
                  Demo-day booths and a deep 2011 selection make it easy to compare grip, optic cut,
                  and intended use before you buy.
                </p>
                <h3>Setup after the sale</h3>
                <p>Our team can help you choose a holster-ready configuration.</p>
              </div>
            </details>
            <div className={s.faqList} aria-label="Frequently asked questions">
              {STACCATO_FAQS.map((faq) => (
                <details key={faq.question} className={s.faq}>
                  <summary>
                    {faq.question} <Plus />
                  </summary>
                  <FaqAnswer text={faq.answer} />
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={s.cta}>
        <div className={[s.wrap, s.ctaInner].filter(Boolean).join(" ")}>
          <h2 className={s.ctaTitle}>
            Find yours in <br />
            Oklahoma City.
          </h2>
          <div className={s.ctaActions}>
            <a className={s.primary} href={`tel:${STORE_PHONE_TEL}`}>
              Call {STORE_PHONE_DISPLAY} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <nav className={s.related} aria-label="Related pages">
        <div className={[s.wrap, s.relatedGrid].join(" ")}>
          {related.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
