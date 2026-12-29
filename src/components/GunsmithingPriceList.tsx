import Image from "next/image";
import { PriceJumpNav } from "@/components/PriceJumpNav";
import { PricingPageScroll } from "@/components/PricingPageScroll";
import { GUNSMITHING_PRICE_GROUPS } from "@/lib/gunsmithing-prices";

function ServiceName({ name }: { name: string }) {
  const parts = name.split(/(\(AR-15 \/ AR-10\)|AR-15|AR-10|\.300 BLK)/g);
  return (
    <span>
      {parts.map((part, index) =>
        part === "(AR-15 / AR-10)" ||
        part === "AR-15" ||
        part === "AR-10" ||
        part === ".300 BLK" ? (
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

export function GunsmithingPriceList() {
  return (
    <div className="price-list">
      <PricingPageScroll />
      <PriceJumpNav />
      {GUNSMITHING_PRICE_GROUPS.map((group) => (
        <section key={group.id} id={group.id} className={`price-group price-group-${group.id}`}>
          <div className="price-banner">
            <Image
              src={group.bannerImage.src}
              alt={group.bannerImage.alt}
              fill
              sizes="100vw"
              className="object-cover"
              style={
                group.bannerImage.objectPosition
                  ? { objectPosition: group.bannerImage.objectPosition }
                  : undefined
              }
            />
            <div className="price-banner-scrim" aria-hidden="true" />
            <div className="price-banner-copy container-pad">
              <p className="price-banner-eyebrow">{group.eyebrow}</p>
              <h2 className="display price-banner-title">{group.heading}</h2>
            </div>
          </div>
          <div className="container-pad py-8 lg:py-10">
            <dl className="price-table">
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
          </div>
        </section>
      ))}
    </div>
  );
}
