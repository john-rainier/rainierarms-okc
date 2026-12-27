import Link from "next/link";
import { getAnnouncement } from "@/lib/cms";

function isExternal(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

export async function AnnouncementBanner() {
  const announcement = await getAnnouncement();
  if (!announcement) return null;

  const href = announcement.linkUrl;
  const label = announcement.linkLabel;

  return (
    <div className="border-b border-crimson/40 bg-charcoal">
      <div className="container-pad flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-bone">{announcement.message}</p>
        {href && label ? (
          isExternal(href) ? (
            <a className="btn btn-primary w-fit shrink-0" href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          ) : (
            <Link className="btn btn-primary w-fit shrink-0" href={href}>
              {label}
            </Link>
          )
        ) : null}
      </div>
    </div>
  );
}
