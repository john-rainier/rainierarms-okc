import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";

function isPhoneValue(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits === "4057640750" || value.trim() === STORE_PHONE_DISPLAY;
}

function isEmailValue(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function EmailText({ email }: { email: string }) {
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

export type SpecRow = {
  label: string;
  value: string;
  href?: string;
};

export function SpecTable({ rows }: { rows: SpecRow[] }) {
  return (
    <dl className="spec-table">
      {rows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>
            {row.href ? (
              <a className="tap-link justify-end underline underline-offset-4" href={row.href}>
                {row.value}
              </a>
            ) : isPhoneValue(row.value) ? (
              <a className="tap-link justify-end" href={`tel:${STORE_PHONE_TEL}`}>
                {row.value}
              </a>
            ) : isEmailValue(row.value) ? (
              <a className="tap-link justify-end spec-email" href={`mailto:${row.value}`}>
                <EmailText email={row.value} />
              </a>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
