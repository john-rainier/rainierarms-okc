import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import Image from "next/image";
import { urlForImage, type SanityImage } from "@/sanity/lib/image";

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: SanityImage & { alt?: string } }) => {
      const src = urlForImage(value);
      if (!src) return null;
      return (
        <figure className="my-8">
          <Image src={src} alt={value.alt || ""} width={1600} height={1000} className="h-auto w-full" />
        </figure>
      );
    },
  },
};

export function PortableBody({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className="prose-raokc min-w-0">
      <PortableText value={value} components={components} />
    </div>
  );
}
