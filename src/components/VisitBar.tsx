import { getStoreContact } from "@/lib/cms";
import { DIRECTIONS_URL, STORE_ADDRESS } from "@/lib/site-config";

export async function VisitBar() {
  const contact = await getStoreContact();

  return (
    <div className="border-y border-hairline bg-charcoal">
      <div className="container-pad grid gap-4 py-4 md:grid-cols-4">
        <div>
          <p className="kicker">Address</p>
          <p className="mt-1 text-sm">{STORE_ADDRESS.full}</p>
        </div>
        <div>
          <p className="kicker">Phone</p>
          <a className="mt-1 block text-sm hover:text-white" href={`tel:${contact.phoneTel}`}>
            {contact.phoneDisplay}
          </a>
        </div>
        <div>
          <p className="kicker">Hours</p>
          {contact.hoursOverridden ? (
            <p className="mt-1 font-mono text-sm leading-6">{contact.hoursDisplay}</p>
          ) : (
            <>
              <p className="mt-1 font-mono text-sm leading-6">Mon–Sat 10:00 AM – 6:00 PM CT</p>
              <p className="font-mono text-sm leading-6">Sun Closed</p>
            </>
          )}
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
