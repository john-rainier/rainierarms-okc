import Image from "next/image";
import Link from "next/link";
import { GoogleReviews } from "@/components/GoogleReviews";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import { getGoogleReviews } from "@/lib/google-reviews";
import { pageMetadata } from "@/lib/metadata";
import { formatPostDate, getAllPosts } from "@/lib/posts";
import { BUILD_GALLERY, SHOWCASE } from "@/lib/showcase";
import {
  DIRECTIONS_URL,
  formatStoreRatingLabel,
  STORE_HOURS,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_TEL,
} from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Oklahoma City Gun Store & Gunsmith | Rainier Arms OKC",
  description:
    "Rainier Arms Oklahoma City is the flagship gun store and gunsmith at 3208 Cooke Way. Retail showroom, custom AR builds, FFL transfers, suppressors, and on-site gunsmithing. Serving Edmond, Norman, Moore, and the OKC metro.",
  path: "/",
  absoluteTitle: true,
});

export default async function HomePage() {
  const posts = getAllPosts().slice(0, 3);
  const reviews = await getGoogleReviews();
  const ratingLabel = formatStoreRatingLabel(reviews.rating, reviews.reviewCount, reviews.live);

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
          <p className="kicker">Oklahoma City Retail Showroom & Gunsmith</p>
          <h1 className="display mt-5 max-w-3xl text-[clamp(2.8rem,6.4vw,6.2rem)]">
            Oklahoma City Gun Store, Gunsmithing & FFL Transfers
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-bone/85">
            Rainier Arms Oklahoma City is a store built by and for firearm enthusiasts. We expanded
            from Washington into Oklahoma City in 2023 and opened a two-story flagship showroom near
            Will Rogers World Airport. {ratingLabel}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Visit the Showroom
            </a>
            <a className="btn btn-ghost" href={`tel:${STORE_PHONE_TEL}`}>
              Call {STORE_PHONE_DISPLAY}
            </a>
            <Link className="btn btn-ghost" href="/brands/">
              Top Brands
            </Link>
          </div>
          <p className="mt-6 font-mono text-sm text-steel">{STORE_HOURS.display}</p>
        </div>
      </section>

      <VisitBar />

      <SplitSection
        kicker="01  /  About Us"
        title="A gun store started by people who shoot"
        body="Rainier Arms was started by enthusiasts for enthusiasts. If we will not use it, we will not sell it. That standard traveled with the company from Washington, through Wichita, and into Oklahoma City, where the floor team still stands with you while you compare the product."
        image={SHOWCASE.packedShowroomFloor.src}
        imageAlt={SHOWCASE.packedShowroomFloor.alt}
        href="/about/"
        cta="Our Story"
        specs={[
          { label: "Founded", value: "Rainier Arms, 2005" },
          { label: "Heritage", value: "Built by and for firearm enthusiasts" },
          { label: "Origin", value: "Auburn, Washington" },
          { label: "Rating", value: ratingLabel },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="02  /  Oklahoma City, 2023"
        title="From Washington to a two-story OKC flagship"
        body="In 2023 Rainier Arms opened its Oklahoma City showroom at 3208 Cooke Way, southwest of downtown and near Will Rogers World Airport. The two-story floor was built so you can walk in, handle the rifles and pistols, and talk through the next setup without rushing the counter. Customers from Edmond, Norman, Moore, Yukon, Mustang, Midwest City, Del City, and Bethany use this floor for retail, gunsmithing, and FFL transfers."
        image={SHOWCASE.showroomCounter.src}
        imageAlt={SHOWCASE.showroomCounter.alt}
        href="/contact/"
        cta="Plan Your Visit"
        specs={[
          { label: "Opened", value: "Oklahoma City, 2023" },
          { label: "Address", value: "3208 Cooke Way, Oklahoma City, OK 73179" },
          { label: "Landmark", value: "Near Will Rogers World Airport" },
          { label: "Hours", value: STORE_HOURS.display },
        ]}
      />

      <SplitSection
        kicker="03  /  The Showroom"
        title="A packed counter of optics, parts, and steel"
        body="OKC is a flagship product store. Glass cases hold optics and accessories, the walls carry current rifles, and the staff will walk you through fit, setup, and the next upgrade."
        image={SHOWCASE.packedShowroomCounter.src}
        imageAlt={SHOWCASE.packedShowroomCounter.alt}
        href="/showroom/"
        cta="Tour the Floor"
        specs={[
          { label: "Facility", value: "Two-story flagship retail showroom" },
          { label: "Focus", value: "High-end rifles, pistols, optics, parts" },
          { label: "Rating", value: ratingLabel },
          { label: "Hours", value: STORE_HOURS.short },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="04  /  Top Brands"
        title="The names enthusiasts come to handle"
        body="Staccato, Nighthawk Custom, Daniel Defense, Knight's Armament, HUXWRX, SilencerCo, Nightforce, and Aimpoint are part of the OKC mix. Start with the full brand list, then go deeper on Staccato or suppressors."
        image={SHOWCASE.customAr.src}
        imageAlt={SHOWCASE.customAr.alt}
        href="/brands/"
        cta="Top Brands We Carry"
        specs={[
          { label: "Pistols", value: "Staccato, Nighthawk, Wilson Combat, SIG, Glock" },
          { label: "Rifles", value: "Daniel Defense, KAC, Noveske, LMT, Radian" },
          { label: "NFA", value: "HUXWRX, SilencerCo, Dead Air, SureFire, Rugged" },
          { label: "Optics", value: "Nightforce, Aimpoint, Trijicon, EOTech" },
        ]}
      />

      <SplitSection
        kicker="05  /  Suppressed Rifles"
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
        reverse
        tone="bone"
        kicker="06  /  Staccato & Custom 2011s"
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
        kicker="07  /  On-Site Gunsmithing"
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
        reverse
        tone="charcoal"
        kicker="08  /  Community"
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
        kicker="Featured Firearms"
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
