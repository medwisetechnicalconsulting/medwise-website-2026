import { SITE_CONFIG } from '@/lib/seo/schema';

export interface IcuProduct {
  id: string;
  name: string;
  unit?: string;
  department: string;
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

export const ICU_CATALOG: IcuProduct[] = [];

export function getIcuWhatsAppUrl(
  product: IcuProduct,
  options?: { customBaseUrl?: string }
): string {
  const phone = SITE_CONFIG.whatsappNumber;
  const baseUrl = options?.customBaseUrl || SITE_CONFIG.url;
  const text = `Hello Medwise Technical Consulting, I am inquiring about ${product.name} (${product.priceFormatted}). Please share quotation and installation/delivery details: ${baseUrl}/products/icu-critical-care#${product.id}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
