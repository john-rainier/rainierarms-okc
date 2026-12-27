import Image from "next/image";

export function PageHero({
  kicker,
  title,
  body,
  image,
  imageAlt,
  imageObjectPosition,
}: {
  kicker: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imageObjectPosition?: string;
}) {
  return (
    <section className="relative isolate min-h-[72svh] w-full overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={imageObjectPosition ? { objectPosition: imageObjectPosition } : undefined}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/70 to-graphite/25" />
      <div className="relative z-10 flex min-h-[72svh] flex-col justify-end container-pad pb-14 pt-32">
        <p className="kicker">{kicker}</p>
        <h1 className="display mt-4 max-w-5xl text-[clamp(2.6rem,7vw,6rem)]">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-bone/85">{body}</p>
      </div>
    </section>
  );
}
