'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { getLiveDepartments } from '@/lib/departments';

interface DepartmentCard {
  id: string;
  name: string;
  department: string;
  description: string;
  estimatedPrice: string;
  /** Department page slug in lib/departments.ts (shown as a link once it has products). */
  slug: string;
  constituents: string[];
}

const DEPARTMENTS: DepartmentCard[] = [
  {
    id: "dental",
    name: "Dental Operatory Suite",
    department: "Dental Unit",
    description: "Complete dental surgery setup including electric dental chair, silent air compressor, intraoral X-ray, and scaling instrumentation.",
    estimatedPrice: "KES 1,200,000 - 2,200,000",
    slug: "dental",
    constituents: [
      "Fully Electric Dental Chair Unit",
      "Oil-Free Silent Air Compressor",
      "Intraoral Dental X-Ray Unit",
      "Ultrasonic Dental Scaler & Curing Light"
    ]
  },
  {
    id: "theatre",
    name: "Operating Theatre (OT) Suite",
    department: "Operating Theatre",
    description: "Surgical OT installation comprising anesthesia workstation, electro-hydraulic operating table, shadowless LED lights, and diathermy.",
    estimatedPrice: "KES 2,800,000 - 5,500,000",
    slug: "theatre-surgical",
    constituents: [
      "Electro-Hydraulic Operating Table",
      "Anesthesia Workstation with Ventilator",
      "Double-Dome LED Surgical Light",
      "Electrosurgical Diathermy Unit"
    ]
  },
  {
    id: "maternity",
    name: "Maternity & Delivery Suite",
    department: "Maternity Ward",
    description: "Complete labor, delivery, and recovery setup with obstetric delivery beds, CTG monitors, radiant warmers, and suction units.",
    estimatedPrice: "KES 850,000 - 1,800,000",
    slug: "maternal-newborn",
    constituents: [
      "Hydraulic Obstetric Delivery Bed",
      "Cardiotocography (CTG) Fetal Monitor",
      "Infant Radiant Warmer",
      "Mobile Shadowless Examination Light"
    ]
  },
  {
    id: "icu",
    name: "ICU & High Dependency Unit (HDU)",
    department: "Critical Care",
    description: "Critical care equipment bundle including multi-parameter patient monitors, ICU ventilators, syringe pumps, and crash carts.",
    estimatedPrice: "KES 3,200,000 - 6,800,000",
    slug: "icu-critical-care",
    constituents: [
      "Multi-Parameter ICU Patient Monitor",
      "ICU Ventilator (Invasive/Non-Invasive)",
      "Dual-Channel Syringe & Infusion Pumps",
      "Emergency Crash Cart with AED"
    ]
  }
];

export default function SolutionsByDepartmentPage() {
  const liveSlugs = new Set(getLiveDepartments().map((d) => d.slug));
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = DEPARTMENTS.filter(
    (dept) =>
      dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.constituents.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <>
      <PageHeader
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Products', href: '/products' }, { name: 'Solutions by department' }]}
        title="Equipment solutions by department"
        intro="Equipment for dental units, operating theatres, maternity and newborn units, ICU and wards in Kenya, with budget ranges in KSh. Installation and certified calibration are included."
      />

      <section className="bg-white py-10 sm:py-14">
        <div className="container-site">
          <div className="relative w-full md:max-w-md">
            <label htmlFor="dept-search" className="sr-only">Search departments or equipment</label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
            <input
              id="dept-search"
              type="search"
              placeholder="Search departments or equipment"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] rounded-md border border-[hsl(var(--border))] bg-white py-2.5 pl-10 pr-10 text-base placeholder:text-[hsl(var(--muted-foreground))] focus:border-[hsl(var(--primary))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary)/0.15)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-[hsl(var(--muted-foreground))] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((dept) => (
              <article id={dept.id} key={dept.id} className="flex flex-col rounded-lg border border-[hsl(var(--border))] bg-white p-6 scroll-mt-28">
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{dept.department}</p>
                <h2 className="mt-1.5 font-bold tracking-tight text-xl sm:text-2xl">{dept.name}</h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">{dept.description}</p>

                <h3 className="mt-5 text-sm font-semibold">Typical equipment</h3>
                <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[0.9375rem]">
                  {dept.constituents.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--primary))]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[hsl(var(--border))] pt-5">
                    <div>
                      <p className="text-sm text-[hsl(var(--muted-foreground))]">Typical setup budget</p>
                      <p className="mt-0.5 text-lg font-bold tracking-tight">{dept.estimatedPrice}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      {liveSlugs.has(dept.slug) && (
                        <Link href={`/products/${dept.slug}`} className="btn-pill-secondary">
                          View products
                        </Link>
                      )}
                      <Link href="/contact" className="btn-pill-primary">
                        Request a quote
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-8 text-[0.9375rem] text-[hsl(var(--muted-foreground))]">
              Nothing matched &ldquo;{searchQuery}&rdquo;.{' '}
              <Link href="/contact" className="font-semibold text-[hsl(var(--primary))] underline underline-offset-4">
                Ask us about it
              </Link>
              .
            </p>
          )}
        </div>
      </section>
    </>
  );
}
