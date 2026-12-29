import { getStoreContact } from "@/lib/cms";
import { DIRECTIONS_URL, STORE_ADDRESS } from "@/lib/site-config";

function StoreEmail({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at === -1) return email;
  return (
    <>
      {email.slice(0, at + 1)}
      <wbr />
      {email.slice(at + 1)}
    </>
  );
}

export async function VisitBar() {
  const contact = await getStoreContact();

  return (
    <div className="border-y border-hairline bg-charcoal">
      <div className="container-pad grid grid-cols-2 gap-3 py-3 md:grid-cols-4 md:gap-4 md:py-4">
        <div>
          <p className="kicker">Address</p>
          <p className="mt-1 text-base leading-[26px]">{STORE_ADDRESS.full}</p>
        </div>
        <div className="min-w-0">
          <p className="kicker">Phone</p>
          <div className="mt-1 flex min-w-0 flex-col items-start gap-1">
            <a className="tap-link text-base leading-[26px] hover:text-white" href={`tel:${contact.phoneTel}`}>
              {contact.phoneDisplay}
            </a>
            <a
              className="max-w-full text-base leading-[26px] hover:text-white"
              href={`mailto:${contact.emailDisplay}`}
            >
              <StoreEmail email={contact.emailDisplay} />
            </a>
          </div>
        </div>
        <div>
          <p className="kicker">Hours</p>
          {contact.hoursOverridden ? (
            <p className="mt-1 font-mono text-base leading-[26px]">{contact.hoursDisplay}</p>
          ) : (
            <>
              <p className="mt-1 font-mono text-base leading-[26px]">Mon–Sat 10:00 AM – 6:00 PM CT</p>
              <p className="font-mono text-base leading-[26px]">Sun Closed</p>
            </>
          )}
        </div>
        <div className="col-span-2 flex items-end md:col-span-1">
          <a className="btn btn-primary w-full md:w-auto" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
            Get Directions
          </a>
        </div>
      </div>
    </div>
  );
}
