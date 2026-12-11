import { SITE_CONFIG } from '@/lib/seo/schema';

export interface TheaterIcuProduct {
  id: string;
  name: string;
  unit?: string;
  department: 'Theater' | 'ICU' | 'Theater & ICU';
  tagline: string;
  badge: string;
  image: string;
  description: string;
  highlights: string[];
  keySpecs: { label: string; value: string }[];
  price: number | null;
  priceFormatted: string;
  warranty?: string;
  deliveryTime: string;
}

export const THEATER_ICU_CATALOG: TheaterIcuProduct[] = [];

export function getTheaterIcuWhatsAppUrl(
  product: TheaterIcuProduct,
  options?: { customBaseUrl?: string }
): string {
  const phone = SITE_CONFIG.whatsappNumber;
  const baseUrl = options?.customBaseUrl || SITE_CONFIG.url;
  const text = `Hello Medwise Technical Consulting, I am inquiring about ${product.name} (${product.department} — ${product.priceFormatted}). Please share quotation and installation/delivery details: ${baseUrl}/products/theater-and-icu#${product.id}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
