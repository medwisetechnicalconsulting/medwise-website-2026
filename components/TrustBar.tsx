import { Award, Building2, Clock, ShieldCheck } from 'lucide-react';

// Only claims the business has confirmed as true belong here.
const ITEMS = [
  { icon: Building2, label: '150+ facilities equipped', iconClass: 'text-[hsl(var(--primary))]' },
  { icon: Clock, label: '10+ years in clinical engineering', iconClass: 'text-[hsl(var(--primary))]' },
  { icon: Award, label: 'Registered biomedical engineers', iconClass: 'text-[hsl(var(--primary))]' },
  { icon: ShieldCheck, label: 'Traceable calibration certificates', iconClass: 'text-emerald-600' },
];

export default function TrustBar() {
  return (
    <section className="bg-white border-y border-[hsl(var(--border))] py-7 px-4 sm:px-8 md:px-[72px]">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 flex-wrap">
        <span className="font-medium text-xs tracking-[0.2em] uppercase text-[hsl(var(--muted-foreground))] shrink-0">
          Trusted by clinics &amp; hospitals
        </span>

        <ul className="flex flex-wrap items-center justify-center gap-y-3 md:divide-x divide-[hsl(var(--border))]">
          {ITEMS.map(({ icon: Icon, label, iconClass }) => (
            <li key={label} className="px-3 sm:px-5 flex items-center gap-2">
              <Icon className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${iconClass}`} />
              <span className="font-medium text-xs sm:text-sm text-[hsl(var(--foreground))]">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
