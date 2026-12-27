import Image from "next/image";
import { SpecTable } from "@/components/SpecTable";

type SplitSectionProps = {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imageObjectPosition?: string;
  specs: { label: string; value: string }[];
  reverse?: boolean;
  href?: string;
  cta?: string;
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
  tone = "graphite",
}: SplitSectionProps) {
  const panel =
    tone === "bone"
      ? "bg-bone text-graphite"
      : tone === "charcoal"
        ? "bg-charcoal text-bone"
        : "bg-graphite text-bone";

  return (
    <section className="grid min-h-[70vh] lg:grid-cols-2">
      <div
        className={`flex min-w-0 flex-col justify-center px-[clamp(1.1rem,4vw,4.5rem)] py-16 ${panel} ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <p className={`kicker ${tone === "bone" ? "text-charcoal/70" : ""}`}>{kicker}</p>
        <h2 className="display mt-4 text-[clamp(2.2rem,5vw,4.4rem)]">{title}</h2>
        <p className={`mt-5 max-w-xl text-base leading-7 ${tone === "bone" ? "text-charcoal" : "text-bone/80"}`}>
          {body}
        </p>
        <div className="mt-8">
          <SpecTable rows={specs} />
        </div>
        {href && cta ? (
          <a className={`btn mt-8 w-fit ${tone === "bone" ? "btn-primary" : "btn-primary"}`} href={href}>
            {cta}
          </a>
        ) : null}
      </div>
      <div className={`relative min-h-[52vw] lg:min-h-full ${reverse ? "lg:order-1" : ""}`}>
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
