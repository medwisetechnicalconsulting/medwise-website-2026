import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/seo/schema';

// page.tsx is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: 'Dental, Theatre, Maternity & ICU Equipment Kenya',
  description:
    'Complete equipment packages for dental, operating theatre, maternity and ICU/HDU departments in Kenya, with price ranges in KSh, installation and calibration.',
  alternates: { canonical: '/products/others' },
  openGraph: {
    title: 'Dental, Theatre, Maternity & ICU Equipment Packages in Kenya',
    description:
      'Department equipment packages with KSh price ranges, installation and calibration across Kenya.',
    url: `${SITE_CONFIG.url}/products/others`,
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630 }],
  },
};

export default function OthersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
