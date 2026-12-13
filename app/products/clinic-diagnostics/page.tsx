import CategoryShowcase, { getCategoryMetadata } from '@/components/CategoryShowcase';

export const metadata = getCategoryMetadata('clinic-diagnostics');

export default function Page() {
  return <CategoryShowcase slug="clinic-diagnostics" />;
}
