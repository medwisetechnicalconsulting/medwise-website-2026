import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/seo/schema';

// page.tsx is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: 'Hospital Department Equipment Solutions Kenya',
  description:
    'Complete equipment packages for dental, operating theatre, maternity and ICU/HDU departments in Kenya, with price ranges in KSh, installation and calibration.',
  alternates: { canonical: '/products/solutions-by-department' },
  openGraph: {
    title: 'Dental, Theatre, Maternity & ICU Equipment Packages in Kenya',
    description:
      'Department equipment packages with KSh price ranges, installation and calibration across Kenya.',
    url: `${SITE_CONFIG.url}/products/solutions-by-department`,
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage }],
  },
};

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
