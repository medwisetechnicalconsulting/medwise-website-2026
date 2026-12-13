import CategoryShowcase, { getCategoryMetadata } from '@/components/CategoryShowcase';

export const metadata = getCategoryMetadata('medical-consumables');

export default function Page() {
  return <CategoryShowcase slug="medical-consumables" />;
}
