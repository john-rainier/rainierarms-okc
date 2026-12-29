import { ApplyForm } from "@/components/ApplyForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { VisitBar } from "@/components/VisitBar";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema } from "@/lib/schema";
import { SHOWCASE } from "@/lib/showcase";
import { APPLY_TO_EMAIL } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Careers at Rainier Arms Oklahoma City",
  description:
    "Apply to join Rainier Arms Oklahoma City. Submit your availability and resume for the Oklahoma City store team.",
  path: "/apply/",
});

export default function ApplyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbListSchema([
          { name: "Home", path: "/" },
          { name: "Apply", path: "/apply/" },
        ])}
      />
      <PageHero
        kicker="Careers"
        title="Work the OKC floor"
        body="Rainier Arms OKC hires people who know the product and treat customers like fellow shooters. Send a short application and a resume."
        image={SHOWCASE.buildingEntrance.src}
        imageAlt={SHOWCASE.buildingEntrance.alt}
        showDirections={false}
      />
      <VisitBar />
      <section id="application" className="container-pad grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="display text-4xl">Application</h2>
          <p className="mt-4 max-w-md text-base leading-8 text-bone/80">
            Tell us who you are, when you can work, and attach a resume. Optional notes help, but the
            form stays short on purpose. Applications go to {APPLY_TO_EMAIL}.
          </p>
        </div>
        <ApplyForm />
      </section>
    </>
  );
}
