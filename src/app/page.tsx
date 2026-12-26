import Image from "next/image";
import Link from "next/link";
import { GoogleReviews } from "@/components/GoogleReviews";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { formatPostDate, getAllPosts } from "@/lib/posts";
import { BUILD_GALLERY, SHOWCASE } from "@/lib/showcase";
import {
  DIRECTIONS_URL,
  STORE_HOURS,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_TEL,
  STORE_RATING,
} from "@/lib/site-config";

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      <section className="relative isolate min-h-[100svh] w-full overflow-hidden">
        <Image
          src={SHOWCASE.buildingFront.src}
          alt={SHOWCASE.buildingFront.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[82%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/88 to-graphite/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/30" />
        <div className="relative z-10 flex min-h-[100svh] flex-col justify-end container-pad pb-16 pt-28">
          <p className="kicker">3208 Cooke Way · SW Oklahoma City</p>
          <h1 className="display mt-5 max-w-3xl text-[clamp(2.8rem,6.4vw,6.2rem)]">
            Oklahoma City&apos;s flagship firearms showroom
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-bone/85">
            High-end rifles and pistols, custom builds, Staccato 2011s, suppressors, FFL transfers, and
            on-site gunsmithing. {STORE_RATING.label}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Visit the Showroom
            </a>
            <a className="btn btn-ghost" href={`tel:${STORE_PHONE_TEL}`}>
              Call {STORE_PHONE_DISPLAY}
            </a>
            <Link className="btn btn-ghost" href="/showroom/">
              Custom Builds
            </Link>
          </div>
          <p className="mt-6 font-mono text-sm text-steel">{STORE_HOURS.display}</p>
        </div>
      </section>

      <VisitBar />

      <SplitSection
        kicker="01  /  Visit Our OKC Flagship"
        title="3208 Cooke Way, built for the floor"
        body="The Rainier Arms Oklahoma City building sits in southwest OKC near Will Rogers World Airport. Walk in under the sign, step onto the two-story showroom, and put your hands on the rifles, pistols, and optics you came to compare."
        image={SHOWCASE.packedShowroomFloor.src}
        imageAlt={SHOWCASE.packedShowroomFloor.alt}
        href="/contact/"
        cta="Plan Your Visit"
        specs={[
          { label: "Address", value: "3208 Cooke Way, Oklahoma City, OK 73179" },
          { label: "Hours", value: STORE_HOURS.display },
          { label: "Phone", value: STORE_PHONE_DISPLAY },
          { label: "Rating", value: STORE_RATING.label },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="02  /  The Showroom"
        title="A packed counter of optics, parts, and steel"
        body="OKC is a flagship product store. Glass cases hold optics and accessories, the walls carry current rifles, and the staff will walk you through fit, setup, and the next upgrade."
        image={SHOWCASE.showroomCounter.src}
        imageAlt={SHOWCASE.showroomCounter.alt}
        href="/showroom/"
        cta="Tour the Floor"
        specs={[
          { label: "Facility", value: "Flagship retail showroom" },
          { label: "Focus", value: "High-end rifles, pistols, optics, parts" },
          { label: "Rating", value: STORE_RATING.label },
          { label: "Hours", value: STORE_HOURS.short },
        ]}
      />

      <SplitSection
        kicker="03  /  Custom Builds"
        title="Custom ARs with a finish you can feel"
        body="The OKC floor is built around distinctive rifles: textured furniture, tuned triggers, and setups that look as serious as they shoot. Bring a parts list or start from a rifle already on the wall."
        image={SHOWCASE.customAr.src}
        imageAlt={SHOWCASE.customAr.alt}
        href="/gunsmithing/"
        cta="Custom AR Builds"
        specs={[
          { label: "Builds", value: "Custom AR rifles and pistols" },
          { label: "On site", value: "Triggers, sights, optics, lights" },
          { label: "Finish", value: "Cerakote coordinated off site" },
          { label: "Ask", value: STORE_PHONE_DISPLAY },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="04  /  Suppressed Rifles"
        title="Quiet hosts, lights, and glass"
        body="Suppressed ARs live on the OKC counter with the mounts, lights, and optics that make them complete. Compare a studio-clean FDE build against a rifle already staged on the showroom stand."
        image={SHOWCASE.customArSuppressed.src}
        imageAlt={SHOWCASE.customArSuppressed.alt}
        href="/suppressors/"
        cta="Suppressors in OKC"
        specs={[
          { label: "Hosts", value: "Suppressed rifles and pistols" },
          { label: "NFA", value: "Suppressors and paperwork support" },
          { label: "Add-ons", value: "Mounts, lights, magnifiers" },
          { label: "Phone", value: STORE_PHONE_DISPLAY },
        ]}
      />

      <SplitSection
        tone="bone"
        kicker="05  /  Staccato & Custom 2011s"
        title="2011s with optics, lights, and engraving"
        body="Staccato and custom 2011 pistols are a reason people drive to this floor. Handle optic-ready guns, suppressed setups, and engraved showpieces before you pick the one that fits your hand."
        image={SHOWCASE.staccatoSuppressed.src}
        imageAlt={SHOWCASE.staccatoSuppressed.alt}
        href="/staccato/"
        cta="See Staccato in OKC"
        specs={[
          { label: "Pistols", value: "Staccato, Nighthawk, custom 2011s" },
          { label: "Setup", value: "Red dots, lights, suppressors" },
          { label: "Transfers", value: "Inbound FFL transfers welcome" },
          { label: "Booths", value: "Staccato, SilencerCo, Trijicon demo days" },
        ]}
      />

      <SplitSection
        reverse
        kicker="06  /  On-Site Gunsmithing"
        title="Triggers, sights, optics, and AR builds"
        body="Most popular gunsmithing work happens here: trigger installs, sight installs, optics mounting, and custom AR builds. Cerakote, pin-and-weld, and slide milling are coordinated off site, and we manage the whole job."
        image={SHOWCASE.showroomSuppressed2.src}
        imageAlt={SHOWCASE.showroomSuppressed2.alt}
        href="/gunsmithing/"
        cta="Gunsmithing Services"
        specs={[
          { label: "On site", value: "Triggers, sights, optics, AR builds" },
          { label: "Coordinated", value: "Cerakote, pin-and-weld, slide milling" },
          { label: "Turnaround", value: "Quoted in store before work starts" },
          { label: "Ask", value: STORE_PHONE_DISPLAY },
        ]}
      />

      <SplitSection
        tone="charcoal"
        kicker="07  /  Community"
        title="Cars & Calibers outside the building"
        body="The parking lot fills with enthusiast cars, food trucks, and manufacturer booths. Cars & Calibers is the OKC meet that puts horsepower and the showroom floor on the same afternoon."
        image={SHOWCASE.carsCalibers1.src}
        imageAlt={SHOWCASE.carsCalibers1.alt}
        href="/events/"
        cta="Upcoming Events"
        specs={[
          { label: "Signature", value: "Cars & Calibers car meet" },
          { label: "Partners", value: "Noveske, HUXWRX, Staccato, SilencerCo" },
          { label: "Where", value: "Outside the OKC showroom" },
          { label: "Updates", value: "Blog and Instagram" },
        ]}
      />

      <PhotoMosaic
        kicker="Custom Builds & Featured Firearms"
        title="The OKC floor, up close"
        images={BUILD_GALLERY}
      />

      <section className="border-t border-hairline bg-charcoal">
        <div className="container-pad py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="kicker">Journal</p>
              <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)]">From the OKC floor</h2>
            </div>
            <Link href="/blog/" className="btn btn-ghost w-fit">
              All 32 stories
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.slug} href={`/${post.slug}/`} className="group block border border-hairline">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.featuredImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <p className="kicker">{formatPostDate(post.date)}</p>
                  <h3 className="mt-3 font-display text-2xl leading-tight">{post.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-bone/70">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviews />
    </>
  );
}
