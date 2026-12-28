import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { EventsBoard } from "@/components/EventsBoard";
import { GoogleReviews } from "@/components/GoogleReviews";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { PhotoMosaic } from "@/components/PhotoMosaic";
import { SplitSection } from "@/components/SplitSection";
import { VisitBar } from "@/components/VisitBar";
import {
  getActiveEvents,
  getFeaturedPhotoMap,
  getHeroCopy,
  getMergedPosts,
  getStoreContact,
  getStoreSettings,
  metadataWithSeo,
  photoIdentity,
  resolveGallery,
  resolvePhoto,
  takeUniquePhoto,
} from "@/lib/cms";
import { getGoogleReviews } from "@/lib/google-reviews";
import { DEFAULT_HERO_SLIDES } from "@/lib/hero-slides";
import { SHOWCASE } from "@/lib/showcase";
import { DIRECTIONS_URL, formatStoreRatingLabel } from "@/lib/site-config";

const HOME_METADATA = {
  title: "Oklahoma City Gun Store & Gunsmith | Rainier Arms OKC",
  description:
    "Rainier Arms Oklahoma City is the flagship gun store and gunsmith at 3208 Cooke Way. Retail showroom, custom AR builds, FFL transfers, suppressors, and on-site gunsmithing. Serving Edmond, Norman, Moore, and the OKC metro.",
  path: "/",
  absoluteTitle: true,
} as const;

export async function generateMetadata() {
  const settings = await getStoreSettings();
  return metadataWithSeo(HOME_METADATA, settings?.seo);
}

export default async function HomePage() {
  const [posts, reviews, contact, hero, photos, events] = await Promise.all([
    getMergedPosts(),
    getGoogleReviews(),
    getStoreContact(),
    getHeroCopy(),
    getFeaturedPhotoMap(),
    getActiveEvents(),
  ]);
  const latestPosts = posts.slice(0, 3);
  const ratingLabel = formatStoreRatingLabel(reviews.rating, reviews.reviewCount, reviews.live);
  const featuredEvents = events.filter((event) => event.featured);
  const heroSlides = DEFAULT_HERO_SLIDES.map((slide) => {
    const photo = photos[slide.slot];
    if (!photo) return slide;
    return {
      ...slide,
      src: photo.src,
      alt: photo.alt && photo.alt !== "Rainier Arms OKC" ? photo.alt : slide.alt,
      label: photo.caption || slide.label,
      objectPosition: photo.objectPosition,
    };
  });
  const usedPhotos = new Set<string>();
  for (const slide of heroSlides) {
    usedPhotos.add(slide.src);
    usedPhotos.add(photoIdentity(slide.src));
  }
  const aboutPhoto = takeUniquePhoto(
    usedPhotos,
    resolvePhoto(photos, "home-about", SHOWCASE.mezzanine),
    SHOWCASE.mezzanine,
  );
  const flagshipPhoto = takeUniquePhoto(
    usedPhotos,
    resolvePhoto(photos, "home-flagship", SHOWCASE.buildingWide),
    SHOWCASE.buildingWide,
  );
  const showroomPhoto = takeUniquePhoto(
    usedPhotos,
    resolvePhoto(photos, "home-showroom", SHOWCASE.packedShowroomCounter),
    SHOWCASE.packedShowroomCounter,
  );
  const brandsPhoto = takeUniquePhoto(
    usedPhotos,
    resolvePhoto(photos, "home-brands", SHOWCASE.customAr),
    SHOWCASE.customAr,
  );
  const suppressorsPhoto = takeUniquePhoto(
    usedPhotos,
    resolvePhoto(photos, "home-suppressors", SHOWCASE.customArSuppressed),
    SHOWCASE.customArSuppressed,
  );
  const staccatoPhoto = takeUniquePhoto(
    usedPhotos,
    resolvePhoto(photos, "home-staccato", SHOWCASE.staccatoSilverOptics),
    SHOWCASE.staccatoSilverOptics,
  );
  const gunsmithingPhoto = takeUniquePhoto(
    usedPhotos,
    resolvePhoto(photos, "home-gunsmithing", SHOWCASE.showroomSuppressed2),
    SHOWCASE.showroomSuppressed2,
  );
  const communityPhoto = takeUniquePhoto(
    usedPhotos,
    resolvePhoto(photos, "home-community", SHOWCASE.carsCalibers1),
    SHOWCASE.carsCalibers1,
  );
  for (const post of latestPosts) {
    usedPhotos.add(post.featuredImage);
    usedPhotos.add(photoIdentity(post.featuredImage));
  }
  const galleryImages = resolveGallery(photos)
    .map((image) => {
      const isRepeatedStaccatoPair =
        image.src.includes("staccato-pair") ||
        image.src.includes("db9c5fbc07a409f312ecb642522c2daf91515fe3") ||
        /two staccato 2011 pistols/i.test(image.alt);
      if (!isRepeatedStaccatoPair) return image;
      return {
        src: SHOWCASE.buildingEntrance.src,
        alt: SHOWCASE.buildingEntrance.alt,
        label: "Storefront",
      };
    })
    .filter((image) => {
      const identity = photoIdentity(image.src);
      if (usedPhotos.has(image.src) || usedPhotos.has(identity)) return false;
      usedPhotos.add(image.src);
      usedPhotos.add(identity);
      return true;
    });

  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-73px)] w-full overflow-hidden">
        <HeroSlideshow slides={heroSlides} />
        <div className="pointer-events-none relative z-10 flex min-h-[calc(100svh-73px)] flex-col justify-end container-pad pb-[7.25rem] pt-16 sm:pb-28 sm:pt-28 md:pb-16">
          <span className="hero-accent" aria-hidden="true" />
          <p className="kicker mt-4">{hero.eyebrow}</p>
          <h1 className="display mt-3 max-w-3xl text-[clamp(2.35rem,10.6vw,2.7rem)] leading-[0.88] sm:mt-5 sm:text-[clamp(2.8rem,6.4vw,6.2rem)]">
            {hero.headline}
          </h1>
          <p className="mt-4 max-w-xl text-[0.98rem] leading-6 text-bone/90 sm:mt-6 sm:text-lg sm:leading-8">
            {hero.subheadline}
          </p>
          <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-bone/80">
            {ratingLabel}
          </p>
          <div className="pointer-events-auto mt-5 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
            <a className="btn btn-primary w-full sm:w-auto" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Visit the Showroom
            </a>
            <a className="btn btn-ghost w-full sm:w-auto" href={`tel:${contact.phoneTel}`}>
              Call {contact.phoneDisplay}
            </a>
          </div>
          <p className="mt-4 font-mono text-sm text-steel sm:mt-6">{contact.hoursDisplay}</p>
        </div>
      </section>

      <VisitBar />

      {featuredEvents.length > 0 ? (
        <EventsBoard events={featuredEvents} kicker="Happening at OKC" title="Events & specials" />
      ) : null}

      <SplitSection
        kicker="01  /  About Us"
        title="A gun store started by people who shoot"
        body="Rainier Arms was started by enthusiasts for enthusiasts. If we will not use it, we will not sell it. That standard traveled with the company from Washington, through Wichita, and into Oklahoma City, where the floor team still stands with you while you compare the product."
        image={aboutPhoto.src}
        imageAlt={aboutPhoto.alt}
        imageObjectPosition={aboutPhoto.objectPosition}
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
        image={flagshipPhoto.src}
        imageAlt={flagshipPhoto.alt}
        imageObjectPosition={flagshipPhoto.objectPosition}
        href="/contact/"
        cta="Plan Your Visit"
        specs={[
          { label: "Opened", value: "Oklahoma City, 2023" },
          { label: "Address", value: "3208 Cooke Way, Oklahoma City, OK 73179" },
          { label: "Landmark", value: "Near Will Rogers World Airport" },
          { label: "Hours", value: contact.hoursDisplay },
        ]}
      />

      <SplitSection
        kicker="03  /  The Showroom"
        title="A packed counter of optics, parts, and steel"
        body="OKC is a flagship product store. Glass cases hold optics and accessories, the walls carry current rifles, and the staff will walk you through fit, setup, and the next upgrade."
        image={showroomPhoto.src}
        imageAlt={showroomPhoto.alt}
        imageObjectPosition={showroomPhoto.objectPosition}
        href="/showroom/"
        cta="Tour the Floor"
        specs={[
          { label: "Facility", value: "Two-story flagship retail showroom" },
          { label: "Focus", value: "High-end rifles, pistols, optics, parts" },
          { label: "Rating", value: ratingLabel },
          { label: "Hours", value: contact.hoursShort },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="04  /  Top Brands"
        title="The names enthusiasts come to handle"
        body="Staccato, Nighthawk Custom, Daniel Defense, Knight's Armament, HUXWRX, SilencerCo, Nightforce, and Aimpoint are part of the OKC mix. Start with the full brand list, then go deeper on Staccato or suppressors."
        image={brandsPhoto.src}
        imageAlt={brandsPhoto.alt}
        imageObjectPosition={brandsPhoto.objectPosition}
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
        image={suppressorsPhoto.src}
        imageAlt={suppressorsPhoto.alt}
        imageObjectPosition={suppressorsPhoto.objectPosition}
        href="/suppressors/"
        cta="Suppressors in OKC"
        specs={[
          { label: "Hosts", value: "Suppressed rifles and pistols" },
          { label: "NFA", value: "Suppressors and paperwork support" },
          { label: "Add-ons", value: "Mounts, lights, magnifiers" },
          { label: "Phone", value: contact.phoneDisplay },
        ]}
      />

      <SplitSection
        reverse
        tone="bone"
        kicker="06  /  Staccato & Custom 2011s"
        title="2011s with optics, lights, and engraving"
        body="Staccato and custom 2011 pistols are a reason people drive to this floor. Handle optic-ready guns, suppressed setups, and engraved showpieces before you pick the one that fits your hand."
        image={staccatoPhoto.src}
        imageAlt={staccatoPhoto.alt}
        imageObjectPosition={staccatoPhoto.objectPosition}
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
        image={gunsmithingPhoto.src}
        imageAlt={gunsmithingPhoto.alt}
        imageObjectPosition={gunsmithingPhoto.objectPosition}
        href="/gunsmithing/"
        cta="Gunsmithing Services"
        specs={[
          { label: "On site", value: "Triggers, sights, optics, AR builds" },
          { label: "Coordinated", value: "Cerakote, pin-and-weld, slide milling" },
          { label: "Turnaround", value: "Quoted in store before work starts" },
          { label: "Ask", value: contact.phoneDisplay },
        ]}
      />

      <SplitSection
        reverse
        tone="charcoal"
        kicker="08  /  Community"
        title="Cars & Calibers outside the building"
        body="The parking lot fills with enthusiast cars, food trucks, and manufacturer booths. Cars & Calibers is the OKC meet that puts horsepower and the showroom floor on the same afternoon."
        image={communityPhoto.src}
        imageAlt={communityPhoto.alt}
        imageObjectPosition={communityPhoto.objectPosition}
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
        images={galleryImages}
      />

      <section className="border-t border-hairline bg-charcoal">
        <div className="container-pad py-12 md:py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="kicker">Journal</p>
              <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)]">From the OKC floor</h2>
            </div>
            <Link href="/blog/" className="btn btn-ghost w-fit">
              All {posts.length} stories
            </Link>
          </div>
        </div>
        <div className="md-container-pad grid md:grid-cols-3 md:gap-6 md:pb-16">
          {latestPosts.map((post) => (
            <BlogCard
              key={post.slug}
              href={`/${post.slug}/`}
              title={post.title}
              excerpt={post.excerpt}
              date={post.date}
              image={post.featuredImage}
              heading="h3"
            />
          ))}
        </div>
      </section>

      <GoogleReviews />
    </>
  );
}
