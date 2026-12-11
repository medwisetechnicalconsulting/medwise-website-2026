import { ChevronDown } from 'lucide-react';

export interface Faq {
  question: string;
  answer: string;
}

// Native <details>: every answer stays in the HTML (matching FAQ schema) and
// it works without JavaScript.
export default function FaqList({ faqs, openFirst = true }: { faqs: Faq[]; openFirst?: boolean }) {
  return (
    <div className="divide-y divide-[hsl(var(--border))] border-y border-[hsl(var(--border))]">
      {faqs.map((faq, i) => (
        <details key={faq.question} className="group" open={openFirst && i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="font-semibold text-base sm:text-lg leading-snug group-hover:text-[hsl(var(--primary))]">
              {faq.question}
            </h3>
            <ChevronDown
              className="mt-1 h-5 w-5 shrink-0 text-[hsl(var(--primary))] transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="pb-6 -mt-1 max-w-3xl text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
