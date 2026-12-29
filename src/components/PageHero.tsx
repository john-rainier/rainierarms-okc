import Image from "next/image";
import { getStoreContact } from "@/lib/cms";
import { DIRECTIONS_URL } from "@/lib/site-config";

export async function PageHero({
  kicker,
  title,
  body,
  image,
  imageAlt,
  imageObjectPosition,
  secondaryCta,
  showDirections = true,
}: {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imageObjectPosition?: string;
  secondaryCta?: { href: string; label: string };
  showDirections?: boolean;
}) {
  const contact = await getStoreContact();

  return (
    <section className="relative isolate min-h-[420px] w-full overflow-hidden lg:min-h-[580px]">
      <Image
        src={image}
        alt={imageAlt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
        style={imageObjectPosition ? { objectPosition: imageObjectPosition } : undefined}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/82 to-graphite/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-graphite/55 via-transparent to-graphite/20" />
      <div className="relative z-10 flex min-h-[420px] flex-col justify-end container-pad pb-8 pt-16 lg:min-h-[580px] lg:pb-14 lg:pt-32">
        <p className="kicker kicker-hero">{kicker}</p>
        <h1 className="display mt-3 max-w-5xl text-[clamp(2.05rem,9vw,6rem)] lg:mt-4 lg:text-[clamp(2.6rem,7vw,6rem)]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-bone/85 lg:mt-5">{body}</p>
        <div className="mt-5 flex flex-col gap-2 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
          <a className="btn btn-primary w-full sm:w-auto" href={`tel:${contact.phoneTel}`}>
            Call {contact.phoneDisplay}
          </a>
          {secondaryCta ? (
            <a className="btn btn-ghost w-full sm:w-auto" href={secondaryCta.href}>
              {secondaryCta.label}
            </a>
          ) : showDirections ? (
            <a
              className="btn btn-ghost w-full sm:w-auto"
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noreferrer"
            >
              Get Directions
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
