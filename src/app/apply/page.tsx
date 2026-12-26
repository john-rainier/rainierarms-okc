import type { Metadata } from "next";
import { ApplyForm } from "@/components/ApplyForm";
import { PageHero } from "@/components/PageHero";
import { VisitBar } from "@/components/VisitBar";
import { SHOWCASE } from "@/lib/showcase";
import { APPLY_TO_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Apply to join Rainier Arms Oklahoma City. Submit your availability and resume for the flagship showroom team.",
  alternates: { canonical: "/apply/" },
};

export default function ApplyPage() {
  return (
    <>
      <PageHero
        kicker="Careers"
        title="Work the OKC floor"
        body="Rainier Arms OKC hires people who know the product and treat customers like fellow shooters. Send a short application and a resume."
        image={SHOWCASE.buildingEntrance.src}
        imageAlt={SHOWCASE.buildingEntrance.alt}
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
