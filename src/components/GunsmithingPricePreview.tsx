import Image from "next/image";
import Link from "next/link";
import {
  GUNSMITHING_PRICE_GROUPS,
  GUNSMITHING_PRICING_PATH,
  gunsmithingServiceCount,
} from "@/lib/gunsmithing-prices";

export function GunsmithingPricePreview() {
  return (
    <section id="pricing" className="price-preview">
      <div className="container-pad py-14 lg:py-16">
        <p className="kicker">Services & Pricing</p>
        <h2 className="display mt-3 text-[clamp(2rem,5vw,3.6rem)]">Gunsmithing prices</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-bone/80">
          Six bench categories, posted starting prices, and a full list for every published job.
        </p>
      </div>

      <div className="price-preview-grid">
        {GUNSMITHING_PRICE_GROUPS.map((group) => {
          const count = gunsmithingServiceCount(group);
          return (
            <Link
              key={group.id}
              href={`${GUNSMITHING_PRICING_PATH}#${group.id}`}
              className={`price-preview-card price-preview-card-${group.id}`}
            >
              <Image
                src={group.previewImage.src}
                alt={group.previewImage.alt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                className="object-cover"
                style={
                  group.previewImage.objectPosition
                    ? { objectPosition: group.previewImage.objectPosition }
                    : undefined
                }
              />
              <span className="price-preview-scrim" aria-hidden="true" />
              <span className="price-preview-copy">
                <span className="price-preview-meta">
                  <span className="price-preview-eyebrow">{group.eyebrow}</span>
                  <span className="price-preview-badge">Starting at {group.startingAt}</span>
                </span>
                <span className="display price-preview-title">{group.previewTitle}</span>
                <span className="price-preview-summary">{group.previewSummary}</span>
                <span className="price-preview-count">
                  {count} {count === 1 ? "service" : "services"}
                </span>
              </span>
            </Link>
          );
        })}
      </div>

      <div className="container-pad flex justify-center py-10 lg:py-12">
        <Link className="btn btn-primary w-full sm:w-auto" href={GUNSMITHING_PRICING_PATH}>
          See full price list
        </Link>
      </div>
    </section>
  );
}
