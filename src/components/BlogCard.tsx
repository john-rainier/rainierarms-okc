import Image from "next/image";
import Link from "next/link";
import { formatPostDate } from "@/lib/posts";

export function BlogCard({
  href,
  title,
  excerpt,
  date,
  image,
  heading = "h2",
}: {
  href: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  heading?: "h2" | "h3";
}) {
  const Heading = heading;

  return (
    <Link href={href} className="group block md:border md:border-hairline">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="px-[clamp(1.1rem,4vw,1.25rem)] py-5 md:px-5">
        <p className="kicker">{formatPostDate(date)}</p>
        <Heading className="display mt-3 text-[clamp(1.45rem,6.4vw,1.85rem)] leading-[0.95]">
          {title}
        </Heading>
        <p className="mt-3 text-base leading-[26px] text-bone/70">{excerpt}</p>
      </div>
    </Link>
  );
}
