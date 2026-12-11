const STEPS = [
  {
    title: 'Facility and workload audit',
    description:
      'Our biomedical engineers look at daily patient volume, room size, power stability and water supply before anything is specified.',
  },
  {
    title: 'Multi-brand comparison',
    description:
      'We compare specifications, reagent supply and 3-year running costs across manufacturers, so the choice fits your budget and workload.',
  },
  {
    title: 'Delivery and installation',
    description:
      'We deliver, position and connect the equipment, check the power supply, and calibrate it with a traceable certificate.',
  },
  {
    title: 'Training and maintenance',
    description:
      'Hands-on training for laboratory technologists and nurses, followed by scheduled preventive maintenance.',
  },
];

export default function HowWeHelp() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-site">
        <div className="max-w-2xl">
          <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">
            How a project runs
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
            The same four steps whether you are equipping a new clinic or replacing one analyzer.
          </p>
        </div>

        <ol className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t-2 border-[hsl(var(--primary))] pt-5">
              <span className="block text-sm font-semibold text-[hsl(var(--primary))]">
                Step {i + 1}
              </span>
              <h3 className="mt-2 font-semibold text-lg leading-snug">{step.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
