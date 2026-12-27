import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="container-pad flex min-h-[70vh] flex-col justify-center py-24">
          <p className="kicker">404</p>
          <h1 className="display mt-4 text-[clamp(2.6rem,7vw,5.5rem)]">This page is off the floor</h1>
          <p className="mt-5 max-w-xl text-bone/75">
            The URL may have moved. Head back to the showroom or browse the journal.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/" className="btn btn-primary">
              Home
            </Link>
            <Link href="/blog/" className="btn btn-ghost">
              Blog
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
