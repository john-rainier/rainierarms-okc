import type { FaqItem } from "@/lib/faqs";
import { STORE_PHONE_DISPLAY, STORE_PHONE_TEL } from "@/lib/site-config";

function FaqAnswer({ text }: { text: string }) {
  const parts = text.split(STORE_PHONE_DISPLAY);
  if (parts.length === 1) {
    return <p className="mt-3 max-w-3xl text-base leading-[26px] text-bone/75">{text}</p>;
  }

  return (
    <p className="mt-3 max-w-3xl text-base leading-[26px] text-bone/75">
      {parts.map((part, index) => (
        <span key={`${part}-${index}`}>
          {part}
          {index < parts.length - 1 ? (
            <a className="tap-link underline underline-offset-4" href={`tel:${STORE_PHONE_TEL}`}>
              {STORE_PHONE_DISPLAY}
            </a>
          ) : null}
        </span>
      ))}
    </p>
  );
}

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((item) => (
        <details key={item.question} className="group py-2">
          <summary className="flex min-h-11 cursor-pointer list-none items-center font-display text-xl tracking-tight">
            {item.question}
          </summary>
          <FaqAnswer text={item.answer} />
        </details>
      ))}
    </div>
  );
}
