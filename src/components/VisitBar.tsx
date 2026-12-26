import {
  DIRECTIONS_URL,
  STORE_ADDRESS,
  STORE_HOURS,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_TEL,
} from "@/lib/site-config";

export function VisitBar() {
  return (
    <div className="border-y border-hairline bg-charcoal">
      <div className="container-pad grid gap-4 py-4 md:grid-cols-4">
        <div>
          <p className="kicker">Address</p>
          <p className="mt-1 text-sm">{STORE_ADDRESS.full}</p>
        </div>
        <div>
          <p className="kicker">Phone</p>
          <a className="mt-1 block text-sm hover:text-white" href={`tel:${STORE_PHONE_TEL}`}>
            {STORE_PHONE_DISPLAY}
          </a>
        </div>
        <div>
          <p className="kicker">Hours</p>
          <p className="mt-1 font-mono text-sm leading-6">Mon–Sat 10:00 AM – 6:00 PM CT</p>
          <p className="font-mono text-sm leading-6">Sun Closed</p>
        </div>
        <div className="flex items-end">
          <a className="btn btn-primary w-full md:w-auto" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
            Get Directions
          </a>
        </div>
      </div>
    </div>
  );
}
