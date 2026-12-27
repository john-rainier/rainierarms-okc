import type { Metadata, Viewport } from "next";
import { NextStudioLayout, viewport as studioViewport } from "next-sanity/studio";

export const metadata: Metadata = {
  title: "Rainier Arms OKC Studio",
  robots: { index: false, follow: false },
  referrer: "same-origin",
};

export const viewport: Viewport = {
  ...studioViewport,
};

export const instant = false;

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <NextStudioLayout>
      <div className="h-dvh min-h-dvh overflow-hidden bg-white text-black">{children}</div>
    </NextStudioLayout>
  );
}
