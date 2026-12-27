import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";

function isPhoneValue(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits === "4057640750" || value.trim() === STORE_PHONE_DISPLAY;
}

export function SpecTable({
  rows,
}: {
  rows: { label: string; value: string }[];
}) {
  return (
    <dl className="spec-table">
      {rows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>
            {isPhoneValue(row.value) ? (
              <a className="tap-link justify-end" href={`tel:${STORE_PHONE_TEL}`}>
                {row.value}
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
