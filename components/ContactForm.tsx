'use client';

import { useId, type FormEvent } from 'react';
import { SITE_CONFIG } from '@/lib/seo/schema';

const SERVICES = [
  'Pre-purchase consulting and equipment selection',
  'Equipment sourcing and procurement',
  'Installation and room setup',
  'Calibration and quality control',
  'Maintenance and repair',
  'Staff training',
  'Consumables and reagents',
];

const field =
  'w-full min-h-[44px] rounded-md border border-[hsl(var(--border))] bg-white px-3.5 py-2.5 text-base text-[hsl(var(--foreground))] placeholder:text-slate-400 focus:border-[hsl(var(--primary))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary)/0.15)]';
const labelCls = 'block text-sm font-semibold mb-1.5';

// The form has no server behind it: on submit it opens WhatsApp with the
// visitor's details already written into the message.
export default function ContactForm() {
  const id = useId();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const line = (label: string, key: string) => {
      const v = String(d.get(key) || '').trim();
      return v ? `${label}: ${v}` : '';
    };
    const text = [
      'Hello Medwise, I would like to request a consultation.',
      line('Name', 'name'),
      line('Facility', 'facility'),
      line('Phone', 'phone'),
      line('Email', 'email'),
      line('Service', 'service'),
      line('Details', 'message'),
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <div className="rounded-lg border border-[hsl(var(--border))] bg-white p-5 sm:p-8">
      <h2 className="font-bold tracking-tight text-2xl">Request a consultation</h2>
      <p className="mt-2 text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
        Fill in the form and press send. WhatsApp opens with your details filled in, ready to send to our engineers.
      </p>

      <form className="mt-6 space-y-5" onSubmit={onSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor={`${id}-name`} className={labelCls}>Full name</label>
            <input id={`${id}-name`} name="name" type="text" required autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor={`${id}-facility`} className={labelCls}>Facility or hospital</label>
            <input id={`${id}-facility`} name="facility" type="text" required autoComplete="organization" className={field} />
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className={labelCls}>Phone or WhatsApp number</label>
            <input id={`${id}-phone`} name="phone" type="tel" required autoComplete="tel" placeholder="+254 7XX XXX XXX" className={field} />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className={labelCls}>
              Email <span className="font-normal text-[hsl(var(--muted-foreground))]">(optional)</span>
            </label>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" className={field} />
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-service`} className={labelCls}>Service needed</label>
          <select id={`${id}-service`} name="service" className={field}>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-message`} className={labelCls}>How can we help?</label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={5}
            placeholder="The equipment or machine model (for example a Zybio Z3 or Mindray BS-240), your timeline, or the fault you are seeing."
            className={field}
          />
        </div>

        <button type="submit" className="btn-whatsapp w-full sm:w-auto cursor-pointer">
          Send on WhatsApp
        </button>
      </form>
    </div>
  );
}
