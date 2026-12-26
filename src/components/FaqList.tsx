import type { FaqItem } from "@/lib/faqs";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="cursor-pointer list-none font-display text-xl tracking-tight">
            {item.question}
          </summary>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-bone/75">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
