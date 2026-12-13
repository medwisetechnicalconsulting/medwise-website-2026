import { SITE_CONFIG } from '@/lib/seo/schema';

export interface MaternityProduct {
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

export const MATERNITY_CATALOG: MaternityProduct[] = [];

export function getMaternityWhatsAppUrl(
  product: MaternityProduct,
  options?: { customBaseUrl?: string }
): string {
  const phone = SITE_CONFIG.whatsappNumber;
  const baseUrl = options?.customBaseUrl || SITE_CONFIG.url;
  const text = `Hello Medwise Technical Consulting, I am inquiring about ${product.name} (${product.priceFormatted}). Please share availability, specifications, and delivery details: ${baseUrl}/products/maternal-newborn#${product.id}`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
