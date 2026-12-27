import Image from "next/image";
import type { ShowcaseImage } from "@/lib/showcase";

export function PhotoMosaic({
  kicker,
  title,
  images,
}: {
  kicker: string;
  title: string;
  images: ShowcaseImage[];
}) {
  return (
    <section className="bg-graphite">
      <div className="container-pad scroll-mt-24 py-12">
        <p className="kicker">{kicker}</p>
        <h2 className="display mt-3 text-[clamp(2rem,4vw,3.6rem)]">{title}</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <figure
            key={image.src}
            className={`relative min-h-[360px] overflow-hidden sm:min-h-[34vw] lg:min-h-[28vw] ${
              index === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:min-h-[56vw]" : ""
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={index === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 50vw, 33vw"}
              className="object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-graphite via-graphite/55 to-transparent px-5 py-5">
              <span className="kicker text-bone">{image.label}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
