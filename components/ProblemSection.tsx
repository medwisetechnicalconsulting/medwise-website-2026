const MISTAKES = [
  {
    title: 'Buying equipment that does not fit the workload',
    description:
      'Facilities often overspend on branded devices with features they rarely use, or buy under-powered machines pushed by single-brand distributors without a workload assessment.',
    fix: 'We audit your daily test volume, space and power stability before specifying any model.',
  },
  {
    title: 'Unexpected reagent and maintenance bills',
    description:
      'Buying an analyzer without checking local reagent supply, closed-system consumables or the calibration schedule leads to long downtime and a higher cost per test.',
    fix: 'We work out a realistic 3-year cost of ownership across competing open and closed platforms.',
  },
  {
    title: 'Machines left idle because nobody was trained',
    description:
      'Diagnostic equipment often sits unused because it was delivered in a crate with no operator training, no SOPs and no local technician.',
    fix: 'Every unit we commission includes staff training, SOP documentation and a calibration report.',
  },
];

export default function ProblemSection() {
  return (
    <section className="bg-[hsl(var(--muted))] py-16 sm:py-20 lg:py-24">
      <div className="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">
            Three mistakes we see often
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
            Distributors usually recommend what they stock. We look at the workload your lab actually
            runs, whether parts are available locally, and what each test will cost you to run.
          </p>
        </div>

        <ol className="lg:col-span-8 divide-y divide-[hsl(var(--border))] border-y border-[hsl(var(--border))]">
          {MISTAKES.map((m, i) => (
            <li key={m.title} className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-[3rem_1fr] gap-x-4 gap-y-2">
              <span className="text-2xl font-bold text-[hsl(var(--primary))] leading-none" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-lg sm:text-xl leading-snug">{m.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                  {m.description}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed">
                  <span className="font-semibold">What we do instead: </span>
                  {m.fix}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
