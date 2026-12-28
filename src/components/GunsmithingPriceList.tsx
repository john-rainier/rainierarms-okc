import {
  GUNSMITHING_PRICE_GROUPS,
  GUNSMITHING_PRICE_SHEET_HREF,
} from "@/lib/gunsmithing-prices";
import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";

function ServiceName({ name }: { name: string }) {
  const parts = name.split(/(AR-15|AR-10|\.300 BLK)/g);
  return (
    <span>
      {parts.map((part, index) =>
        part === "AR-15" || part === "AR-10" || part === ".300 BLK" ? (
          <span key={`${part}-${index}`} className="whitespace-nowrap">
            {part}
          </span>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </span>
  );
}

function PriceJumpStrip() {
  return (
    <nav className="price-jump" aria-label="Price list categories">
      <a className="price-jump-pill" href="#pricing">
        All
      </a>
      {GUNSMITHING_PRICE_GROUPS.map((group) => (
        <a key={group.id} className="price-jump-pill" href={`#${group.id}`}>
          {group.jumpLabel}
        </a>
      ))}
    </nav>
  );
}

export function GunsmithingPriceList() {
  return (
    <section id="pricing" className="price-section">
      <div className="container-pad py-16 lg:py-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 max-w-3xl">
            <p className="kicker">Services & Pricing</p>
            <h2 className="display mt-3 text-[clamp(2rem,5vw,3.6rem)]">
              Gunsmithing Prices in Oklahoma City
            </h2>
            <p className="mt-4 font-mono text-sm tracking-[0.08em] text-steel uppercase">
              Prices as of December 2026
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
              Trigger installs, sight installs, optics mounting, and AR building happen on the OKC
              bench. The posted prices below are grouped by platform and service.
            </p>
            <p className="mt-3 text-sm leading-7 text-bone/70">
              Call the store with questions.{" "}
              <a className="tap-link underline underline-offset-4" href={`tel:${STORE_PHONE_TEL}`}>
                {STORE_PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <a className="btn btn-ghost w-full shrink-0 sm:w-auto" href={GUNSMITHING_PRICE_SHEET_HREF}>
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

        <div className="mt-10">
          <PriceJumpStrip />
        </div>

        <div className="price-groups mt-10">
          {GUNSMITHING_PRICE_GROUPS.map((group) => (
            <section key={group.id} id={group.id} className="price-group">
              <p className="kicker">{group.eyebrow}</p>
              <h3 className="display mt-3 text-[clamp(1.45rem,3vw,2.1rem)]">{group.heading}</h3>
              <dl className="price-table mt-5">
                {group.items.map((item) => (
                  <div key={`${group.id}-${item.name}`}>
                    <dt>
                      <ServiceName name={item.name} />
                      {item.note ? <span className="price-note">{item.note}</span> : null}
                    </dt>
                    <dd>{item.price.display}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
