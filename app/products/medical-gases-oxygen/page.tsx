import CategoryShowcase, { getCategoryMetadata } from '@/components/CategoryShowcase';

export const metadata = getCategoryMetadata('medical-gases-oxygen');

export default function Page() {
  return <CategoryShowcase slug="medical-gases-oxygen" />;
}
