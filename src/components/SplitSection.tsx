import Image from "next/image";
import { SpecTable } from "@/components/SpecTable";

type SplitSectionProps = {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imageObjectPosition?: string;
  specs?: { label: string; value: string }[];
  reverse?: boolean;
  href?: string;
  cta?: string;
  secondaryHref?: string;
  secondaryCta?: string;
  tone?: "graphite" | "charcoal" | "bone";
};

export function SplitSection({
  kicker,
  title,
  body,
  image,
  imageAlt,
  imageObjectPosition,
  specs,
  reverse = false,
  href,
  cta,
  secondaryHref,
  secondaryCta,
  tone = "graphite",
}: SplitSectionProps) {
  const panel =
    tone === "bone"
      ? "bg-bone text-graphite"
      : tone === "charcoal"
        ? "bg-charcoal text-bone"
        : "bg-graphite text-bone";

  return (
    <section className="grid lg:min-h-[70vh] lg:grid-cols-2">
      <div
        className={`flex min-w-0 flex-col justify-center px-[clamp(1.1rem,4vw,4.5rem)] py-10 lg:py-16 ${panel} ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <p className={`kicker ${tone === "bone" ? "text-charcoal/70" : ""}`}>{kicker}</p>
        <h2 className="display mt-3 text-[clamp(1.85rem,8vw,4.4rem)] lg:mt-4 lg:text-[clamp(2.2rem,5vw,4.4rem)]">
          {title}
        </h2>
        <p className={`mt-4 max-w-xl text-base leading-7 lg:mt-5 ${tone === "bone" ? "text-charcoal" : "text-bone/80"}`}>
          {body}
        </p>
        {specs && specs.length > 0 ? (
          <div className="mt-6 lg:mt-8">
            <SpecTable rows={specs} />
          </div>
        ) : null}
        {href && cta ? (
          <a className="btn btn-primary mt-6 w-fit lg:mt-8" href={href}>
            {cta}
          </a>
        ) : null}
        {secondaryHref && secondaryCta ? (
          <a
            className={`btn btn-ghost w-fit ${href && cta ? "mt-3" : "mt-6 lg:mt-8"}`}
            href={secondaryHref}
          >
            {secondaryCta}
          </a>
        ) : null}
      </div>
      <div
        className={`relative h-[360px] w-full overflow-hidden lg:h-auto lg:min-h-full ${
          reverse ? "lg:order-1" : ""
        }`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          style={imageObjectPosition ? { objectPosition: imageObjectPosition } : undefined}
        />
      </div>
    </section>
  );
}
