import FaqList from './FaqList';
import { HOME_FAQS as FAQS } from '@/lib/home-faqs';

// Native <details> keeps every answer in the HTML (matching the FAQ schema)
// and works without JavaScript.
export default function FaqSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">
            Common questions
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
            Something else? Call or message us and an engineer will answer.
          </p>
        </div>

        <div className="lg:col-span-8">
          <FaqList faqs={FAQS} />
        </div>
      </div>
    </section>
  );
}
