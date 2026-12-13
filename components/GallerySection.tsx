'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/seo/schema';

export interface GalleryPhoto {
  id: string;
  image: string;
  title: string;
  caption: string;
  alt: string;
}

export interface FacilityProject {
  id: string;
  facility: string;
  location: string;
  equipment: string;
  service: string;
  category: string;
  /** Visit date; left out when not known. */
  dateRange?: string;
  description: string;
  photos: GalleryPhoto[];
}

const INITIAL_PROJECTS = 6;

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showAll, setShowAll] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState<FacilityProject | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);

  // Touch tracking for swipe gestures
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const facilityProjects: FacilityProject[] = [
    // Chiga Sub-County Hospital
    {
      id: 'chiga',
      facility: 'Chiga Sub-County Hospital',
      location: 'Kisumu County, Kenya',
      equipment: 'Zybio EXC 200 Chemistry Analyzer, Olympus CX23 Microscope & Dental Chair',
      service: 'Consultation, Installation & User Training',
      category: 'installation training',
      description:
        'Consultation on the equipment choice, then installation of the laboratory and dental equipment, user training and a walkthrough with the hospital team.',
      photos: [
        {
          id: 'chiga-1',
          image: '/images/gallery/chiga-1.jpeg',
          title: 'Chiga Sub-County Hospital',
          caption: 'Chiga Sub-County Hospital, County Government of Kisumu.',
          alt: 'Chiga Sub-County Hospital maternity wing building in Kisumu County',
        },
        {
          id: 'chiga-2',
          image: '/images/gallery/chiga-2.jpeg',
          title: 'Pre-Purchase Consultation',
          caption: 'Consultation with the hospital team on the Zybio EXC 200 before installation.',
          alt: 'Medwise engineer presenting the Zybio EXC 200 chemistry analyzer during a consultation for Chiga Sub-County Hospital',
        },
        {
          id: 'chiga-3',
          image: '/images/gallery/chiga-3.jpeg',
          title: 'Chemistry Analyzer User Training',
          caption: 'Hands-on training on the Zybio EXC 200 in the immunology and chemistry laboratory.',
          alt: 'Laboratory staff training on the Zybio EXC 200 chemistry analyzer at Chiga Sub-County Hospital',
        },
        {
          id: 'chiga-4',
          image: '/images/gallery/chiga-4.jpeg',
          title: 'Microscope Setup & Walkthrough',
          caption: 'Olympus CX23 microscope set up and checked with the laboratory team.',
          alt: 'Laboratory technologist using the Olympus CX23 microscope at Chiga Sub-County Hospital',
        },
        {
          id: 'chiga-5',
          image: '/images/gallery/chiga-5.jpeg',
          title: 'Dental Chair Installation',
          caption: 'Dental chair unit installed with its handpieces, operating light and monitor.',
          alt: 'Newly installed dental chair unit at Chiga Sub-County Hospital',
        },
      ],
    },

    // St. Josephine Mara Hospital
    {
      id: 'josephine',
      facility: 'St. Josephine Mara Hospital',
      location: 'Kenya',
      equipment: 'Hematology, Chemistry & Immunoassay Analyzers',
      service: 'Routine Service & Spare Parts Replacement',
      category: 'maintenance',
      description:
        'Routine servicing of several laboratory analyzers, with worn spare parts replaced and each machine checked before handover.',
      photos: [
        {
          id: 'josephine-1',
          image: '/images/gallery/josephine-1.jpeg',
          title: 'St. Josephine Mara Hospital',
          caption: 'St. Josephine Mara Hospital entrance and laboratory wing.',
          alt: 'St. Josephine Mara Hospital entrance',
        },
        {
          id: 'josephine-2',
          image: '/images/gallery/josephine-2.jpeg',
          title: 'Haematology Bench After Service',
          caption: 'Mindray BC-10 hematology analyzer and Finecare immunoassay analyzer back in use after servicing.',
          alt: 'Mindray BC-10 and Finecare analyzers in the haematology laboratory at St. Josephine Mara Hospital',
        },
        {
          id: 'josephine-3',
          image: '/images/gallery/josephine-3.jpeg',
          title: 'Fluidics Inspection',
          caption: 'Valves, tubing and the sampling assembly inspected and cleaned inside the analyzer.',
          alt: 'Inside view of a hematology analyzer fluidics system during routine service',
        },
        {
          id: 'josephine-4',
          image: '/images/gallery/josephine-4.jpeg',
          title: 'Spare Parts Replacement',
          caption: 'Worn pump tube replaced with a new part.',
          alt: 'Worn analyzer pump tube next to its replacement during service at St. Josephine Mara Hospital',
        },
        {
          id: 'josephine-5',
          image: '/images/gallery/josephine-5.jpeg',
          title: 'Board Cleaning',
          caption: 'Dust cleared from the circuit boards and optical assembly during the service.',
          alt: 'Engineer cleaning analyzer circuit boards with an air blower',
        },
        {
          id: 'josephine-6',
          image: '/images/gallery/josephine-6.jpeg',
          title: 'Post-Service Check',
          caption: 'Mindray BC-10 tested after the service before handing it back to the laboratory.',
          alt: 'Mindray BC-10 hematology analyzer running a check after service at St. Josephine Mara Hospital',
        },
        {
          id: 'josephine-7',
          image: '/images/gallery/josephine-7.jpeg',
          title: 'Chemistry Analyzer Walkthrough',
          caption: 'Walkthrough of the Zybio EXC 200 with the laboratory and hospital team.',
          alt: 'Engineer walking hospital staff through the Zybio EXC 200 chemistry analyzer',
        },
      ],
    },

    // Naromoru
    {
      id: 'naromoru',
      facility: 'Naromoru',
      location: 'Nyeri County, Kenya',
      equipment: 'Bioelab Hematology Analyzer, Icubio iChem-535, Centrifuge & Microscope',
      service: 'Installation & User Training',
      category: 'installation training',
      description:
        'Installation of a complete laboratory bench and user training for the laboratory staff.',
      photos: [
        {
          id: 'naromoru-1',
          image: '/images/gallery/naromoru-1.jpeg',
          title: 'Laboratory Bench Installation',
          caption: 'Bioelab hematology analyzer, Icubio iChem-535 chemistry analyzer, centrifuge and microscope installed.',
          alt: 'Laboratory bench with Bioelab hematology analyzer and Icubio iChem-535 installed in Naromoru',
        },
        {
          id: 'naromoru-2',
          image: '/images/gallery/naromoru-2.jpeg',
          title: 'Completed Laboratory Setup',
          caption: 'The finished laboratory, ready for user training.',
          alt: 'Completed laboratory setup with microscope, centrifuge and analyzers in Naromoru',
        },
      ],
    },

    // Wayside Medical and Dental Clinic
    {
      id: 'wayside',
      facility: 'Wayside Medical and Dental Clinic',
      location: 'Kenya',
      equipment: 'Bioelab EC 30 Hematology & Finecare Immunoassay Analyzers',
      service: 'Installation & User Training',
      category: 'installation training',
      description: 'Installation of laboratory analyzers and hands-on user training for the clinic laboratory.',
      photos: [
        {
          id: 'wayside-1',
          image: '/images/gallery/wayside-1.jpeg',
          title: 'Wayside Medical and Dental Clinic',
          caption: 'Wayside Medical and Dental Clinic, offering outpatient, laboratory and dental services.',
          alt: 'Wayside Medical and Dental Clinic building front',
        },
        {
          id: 'wayside-2',
          image: '/images/gallery/wayside-2.jpeg',
          title: 'Analyzer Installation',
          caption: 'Bioelab EC 30 hematology analyzer and Finecare immunoassay analyzer installed in the laboratory.',
          alt: 'Bioelab EC 30 hematology analyzer and Finecare analyzer installed at Wayside Medical and Dental Clinic',
        },
        {
          id: 'wayside-3',
          image: '/images/gallery/wayside-3.jpeg',
          title: 'User Training',
          caption: 'Hands-on training with the laboratory technologist on daily operation.',
          alt: 'Medwise engineer training a laboratory technologist at Wayside Medical and Dental Clinic',
        },
      ],
    },

    // Narok County Referral Hospital
    {
      id: 'narok',
      facility: 'Narok County Referral Hospital',
      location: 'Narok, Kenya',
      equipment: 'Biochemistry (Urit CA 200) & Electrolyte Analyzer',
      service: 'Installation & Training',
      category: 'installation training',
      dateRange: '14 August 2026',
      description:
        'Fresh installation and hands-on staff training on the Urit CA 200 Biochemistry and Electrolyte Analyzer.',
      photos: [
        {
          id: 'narok-1',
          image: '/images/gallery/narok-1.jpeg',
          title: 'Biochemistry & Electrolyte Analyzer Setup',
          caption:
            'Installation and setup of the Urit CA 200 Biochemistry and Electrolyte Analyzer.',
          alt: 'Urit CA 200 Biochemistry and Electrolyte Analyzer installation at Narok County Referral Hospital',
        },
        {
          id: 'narok-2',
          image: '/images/gallery/narok-2.jpeg',
          title: 'Laboratory Staff Training',
          caption:
            'Hands-on operational training for laboratory staff on the new equipment.',
          alt: 'Laboratory staff training on Urit CA 200 at Narok County Referral Hospital',
        },
        {
          id: 'narok-3',
          image: '/images/gallery/narok-3.jpeg',
          title: 'System Setup & Calibration',
          caption:
            'System setup and calibration checks during the installation process.',
          alt: 'System calibration check on Urit CA 200 at Narok County Referral Hospital',
        },
        {
          id: 'narok-4',
          image: '/images/gallery/narok-4.jpeg',
          title: 'Operational Training & Review',
          caption:
            'Walkthrough of daily operational workflows and system handling with the team.',
          alt: 'Staff operational review and training at Narok County Referral Hospital',
        },
      ],
    },

    // 2. Lukanji Medical Centre
    {
      id: 'lukanji',
      facility: 'Lukanji Medical Centre',
      location: 'Kakamega, Kenya',
      equipment: 'Excbio Hematology Analyzer',
      service: 'Routine Maintenance, Calibration & QC',
      category: 'maintenance calibration',
      dateRange: '18 May 2026',
      description:
        'Routine maintenance services, calibration, and quality control (QC) on the Excbio Hematology Analyzer.',
      photos: [
        {
          id: 'lukanji-1',
          image: '/images/gallery/lukanji-1.jpeg',
          title: 'System Check & Quality Control',
          caption:
            'Initial diagnostic checks and quality control (QC) assessment.',
          alt: 'Excbio Hematology Analyzer routine maintenance check at Lukanji Medical Centre Kakamega',
        },
        {
          id: 'lukanji-2',
          image: '/images/gallery/lukanji-2.jpeg',
          title: 'Routine Maintenance & Servicing',
          caption:
            'Internal inspection and routine maintenance of analyzer components.',
          alt: 'Routine servicing of Excbio Hematology Analyzer at Lukanji Medical Centre Kakamega',
        },
        {
          id: 'lukanji-3',
          image: '/images/gallery/lukanji-3.jpeg',
          title: 'Calibration & Final QC',
          caption:
            'System calibration and final verification to ensure accurate results.',
          alt: 'Calibration and final QC verification at Lukanji Medical Centre Kakamega',
        },
      ],
    },

    // 3. Unam Medical Centre
    {
      id: 'unam',
      facility: 'Unam Medical Centre',
      location: 'Kisumu, Kenya',
      equipment: 'Hematology & Chemistry Analyzers',
      service: 'Routine Maintenance, Calibration & QC',
      category: 'maintenance calibration',
      dateRange: '9 July 2026',
      description:
        'Routine maintenance, servicing, calibration, and quality control for laboratory hematology and chemistry analyzers.',
      photos: [
        {
          id: 'unam-1',
          image: '/images/gallery/unam-1.jpeg',
          title: 'Chassis Inspection & Servicing',
          caption:
            'Chassis inspection and routine maintenance on the analyzer.',
          alt: 'Routine maintenance and chassis inspection at Unam Medical Centre Kisumu',
        },
        {
          id: 'unam-2',
          image: '/images/gallery/unam-2.jpeg',
          title: 'Fluidics & Reagent Line Service',
          caption:
            'Routine servicing and maintenance of fluidic and reagent lines.',
          alt: 'Reagent and fluidics line maintenance at Unam Medical Centre Kisumu',
        },
        {
          id: 'unam-3',
          image: '/images/gallery/unam-3.jpeg',
          title: 'Calibration & Quality Control',
          caption:
            'Calibration and quality control verification across laboratory analyzers.',
          alt: 'Laboratory analyzer calibration and QC at Unam Medical Centre Kisumu',
        },
      ],
    },

    // 4. Kabera Medical Centre
    {
      id: 'kabera',
      facility: 'Kabera Medical Centre',
      location: 'Kenya',
      equipment: 'Bioelab EC 30 Hematology Analyzer',
      service: 'Fresh Installation',
      category: 'installation',
      dateRange: '22 June 2026',
      description:
        'Fresh installation and commissioning of the Bioelab EC 30 Hematology Analyzer.',
      photos: [
        {
          id: 'kabera-1',
          image: '/images/gallery/kabera-1.jpeg',
          title: 'Fresh Installation & Setup',
          caption:
            'Unboxing and initial setup of the Bioelab EC 30 Hematology Analyzer.',
          alt: 'Fresh installation of Bioelab EC 30 Hematology Analyzer at Kabera Medical Centre',
        },
        {
          id: 'kabera-2',
          image: '/images/gallery/kabera-2.jpeg',
          title: 'System Setup & Commissioning',
          caption:
            'System startup, initial parameters check, and commissioning.',
          alt: 'System setup and parameter verification at Kabera Medical Centre',
        },
      ],
    },

    // 5. Polani Medical Centre
    {
      id: 'polani',
      facility: 'Polani Medical Centre',
      location: 'Kaloleni, Kilifi County, Kenya',
      equipment: 'Dymind DF 52 5-Part Hematology, Seamaty SD1 & Olympus CX23 Microscope',
      service: 'Installation & User Training',
      category: 'installation training',
      dateRange: '24 September 2026',
      description:
        'Installation and user training at Polani Medical Centre in Kaloleni, Kilifi County, covering 5-part hematology analyzer, dry clinical chemistry, and laboratory microscopy.',
      photos: [
        {
          id: 'polani-1',
          image: '/images/gallery/polani-1.jpeg',
          title: 'Polani Medical Centre Entrance & Facility',
          caption:
            'Exterior facility entrance and SHA-accredited medical center in Kaloleni, Kilifi County.',
          alt: 'Polani Medical Centre facility entrance in Kaloleni Kilifi County',
        },
        {
          id: 'polani-2',
          image: '/images/gallery/polani-2.jpeg',
          title: 'Complete Laboratory Analyzer Bench Installation',
          caption:
            'Full diagnostic setup including Dymind DF 52 5-part hematology analyzer, Seamaty SD1 dry chemistry analyzer, and clinical centrifuge.',
          alt: 'Dymind DF 52 and Seamaty SD1 laboratory installation at Polani Medical Centre Kaloleni Kilifi',
        },
        {
          id: 'polani-3',
          image: '/images/gallery/polani-3.jpeg',
          title: 'Diagnostic Laboratory Suite & Microscopy Setup',
          caption:
            'Diagnostic testing suite workbench featuring Olympus CX23 clinical microscope, Dymind DF 52, and Seamaty SD1.',
          alt: 'Laboratory diagnostic workbench with Olympus CX23 microscope at Polani Medical Centre',
        },
        {
          id: 'polani-4',
          image: '/images/gallery/polani-4.jpeg',
          title: 'Clinical Facility Consultation & Outpatient Unit',
          caption:
            'Polani Medical Centre outpatient building and clinic reception in Kaloleni, Kilifi County.',
          alt: 'Polani Medical Centre outpatient clinic building in Kaloleni Kilifi County',
        },
        {
          id: 'polani-5',
          image: '/images/gallery/polani-5.jpeg',
          title: 'Analyzer Calibration & Staff Training Workflow',
          caption:
            'Dymind DF 52 5-part hematology analyzer parameter verification, quality control, and clinical staff training.',
          alt: 'Dymind DF 52 hematology analyzer calibration and staff training at Polani Medical Centre Kilifi',
        },
      ],
    },
  ];


  const categories = [
    { id: 'all', label: 'All projects' },
    { id: 'installation', label: 'Installation' },
    { id: 'maintenance', label: 'Maintenance' },
    { id: 'calibration', label: 'Calibration and QC' },
    { id: 'training', label: 'Training' },
  ];

  const filteredFacilities = activeCategory === 'all'
    ? facilityProjects
    : facilityProjects.filter((p) => p.category.includes(activeCategory));
  // Show the most recent projects first; the rest open with "Show all".
  const visibleFacilities = showAll ? filteredFacilities : filteredFacilities.slice(0, INITIAL_PROJECTS);

  const handleNextPhoto = useCallback(() => {
    if (!selectedFacility) return;
    setActivePhotoIndex((prev) => (prev + 1) % selectedFacility.photos.length);
  }, [selectedFacility]);

  const handlePrevPhoto = useCallback(() => {
    if (!selectedFacility) return;
    setActivePhotoIndex((prev) => (prev - 1 + selectedFacility.photos.length) % selectedFacility.photos.length);
  }, [selectedFacility]);

  const openFacilityModal = (facility: FacilityProject, startIndex = 0) => {
    setSelectedFacility(facility);
    setActivePhotoIndex(startIndex);
  };

  const closeFacilityModal = () => {
    setSelectedFacility(null);
    setActivePhotoIndex(0);
  };

  // Keyboard navigation, and no page scroll behind the open viewer
  useEffect(() => {
    if (!selectedFacility) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFacilityModal();
      if (e.key === 'ArrowRight') handleNextPhoto();
      if (e.key === 'ArrowLeft') handlePrevPhoto();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedFacility, handleNextPhoto, handlePrevPhoto]);

  // Swipe on touch screens
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current || !selectedFacility) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 45) handleNextPhoto();
    else if (diff < -45) handlePrevPhoto();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Structured data for the project photos
  const gallerySchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Medwise Technical Consulting: Previous Biomedical Works & Field Projects in Kenya',
    itemListElement: facilityProjects.flatMap((facility, fIndex) =>
      facility.photos.map((photo, pIndex) => ({
        '@type': 'ListItem',
        position: fIndex * 10 + pIndex + 1,
        item: {
          '@type': 'ImageObject',
          name: photo.title,
          caption: `${photo.title} at ${facility.facility}, ${facility.location}`,
          contentUrl: `${SITE_CONFIG.url}${photo.image}`,
          description: photo.caption,
        },
      }))
    ),
  };

  const active = selectedFacility?.photos[activePhotoIndex];

  return (
    <section id="gallery" className="bg-white py-16 sm:py-20 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />

      <div className="container-site">
        <div className="max-w-2xl">
          <h2 className="font-bold tracking-tight leading-tight text-3xl sm:text-4xl">Recent work</h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
            Installations, servicing and training at hospitals and clinics in Kenya. Open a project to
            see the photos from site.
          </p>
        </div>

        {/* Filter: scrolls sideways on small phones instead of wrapping */}
        <div className="mt-8 -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto">
          <div role="group" aria-label="Filter projects" className="flex w-max gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={`min-h-[40px] rounded-md border px-4 text-sm font-medium cursor-pointer transition-colors ${
                  activeCategory === cat.id
                    ? 'border-[hsl(var(--foreground))] bg-[hsl(var(--foreground))] text-white'
                    : 'border-[hsl(var(--border))] bg-white text-[hsl(var(--foreground))] hover:border-[hsl(var(--foreground))]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleFacilities.map((facility) => (
            <button
              key={facility.id}
              type="button"
              onClick={() => openFacilityModal(facility, 0)}
              className="service-card group flex flex-col text-left rounded-lg border border-[hsl(var(--border))] bg-white overflow-hidden cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full bg-slate-100">
                <Image
                  src={facility.photos[0].image}
                  alt={facility.photos[0].alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 right-3 rounded bg-black/75 px-2 py-1 text-xs font-medium text-white">
                  {facility.photos.length} photos
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <span className="text-sm font-semibold text-[hsl(var(--primary))]">{facility.service}</span>
                <h3 className="mt-2 font-semibold text-lg leading-snug group-hover:text-[hsl(var(--primary))]">
                  {facility.equipment}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))] line-clamp-3">
                  {facility.description}
                </p>
                <p className="mt-auto pt-5 flex items-center justify-between gap-3 text-sm">
                  <span className="text-[hsl(var(--muted-foreground))]">
                    {facility.facility}, {facility.location}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[hsl(var(--primary))]" aria-hidden="true" />
                </p>
              </div>
            </button>
          ))}
        </div>

        {filteredFacilities.length > INITIAL_PROJECTS && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((s) => !s)}
              aria-expanded={showAll}
              className="btn-pill-secondary cursor-pointer"
            >
              {showAll ? 'Show fewer projects' : `Show all ${filteredFacilities.length} projects`}
            </button>
          </div>
        )}
      </div>

      {/* Photo viewer */}
      {selectedFacility && active && (
        <div
          onClick={closeFacilityModal}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 sm:p-6"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedFacility.facility} project photos`}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl max-h-[100dvh] sm:max-h-[92vh] flex-col overflow-hidden bg-white sm:rounded-lg"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[hsl(var(--border))] px-5 py-4 sm:px-6 shrink-0">
              <div className="min-w-0">
                <h3 className="font-semibold text-base sm:text-lg leading-snug">{selectedFacility.facility}</h3>
                <p className="mt-0.5 text-sm text-[hsl(var(--muted-foreground))]">
                  {selectedFacility.location}
                  {selectedFacility.dateRange && ` · ${selectedFacility.dateRange}`}
                </p>
              </div>
              <button
                type="button"
                onClick={closeFacilityModal}
                aria-label="Close"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[hsl(var(--border))] hover:border-[hsl(var(--foreground))] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col overflow-y-auto">
              <div
                className="relative aspect-[4/3] sm:aspect-[16/9] w-full shrink-0 bg-slate-950 select-none"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <Image
                  src={active.image}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 900px"
                  className="object-contain"
                />
                {selectedFacility.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevPhoto}
                      aria-label="Previous photo"
                      className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-md bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextPhoto}
                      aria-label="Next photo"
                      className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-md bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
                <span className="absolute bottom-3 left-3 rounded bg-black/75 px-2 py-1 text-xs text-white">
                  {activePhotoIndex + 1} / {selectedFacility.photos.length}
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto border-b border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-3 shrink-0">
                {selectedFacility.photos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`Show photo ${idx + 1}`}
                    aria-current={activePhotoIndex === idx}
                    className={`relative aspect-[4/3] w-20 sm:w-24 shrink-0 overflow-hidden rounded-md border-2 cursor-pointer ${
                      activePhotoIndex === idx ? 'border-[hsl(var(--primary))]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={photo.image} alt="" fill sizes="96px" className="object-cover" />
                  </button>
                ))}
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div>
                  <h4 className="font-semibold text-base sm:text-lg">{active.title}</h4>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {active.caption}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[hsl(var(--border))] pt-4">
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">
                    <span className="font-semibold text-[hsl(var(--foreground))]">Equipment:</span>{' '}
                    {selectedFacility.equipment}
                  </p>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Medwise, I saw your project at ${selectedFacility.facility} with the ${selectedFacility.equipment}. I would like to ask about similar services for our facility.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill-primary"
                  >
                    Ask about this service
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
