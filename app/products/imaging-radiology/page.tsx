import CategoryShowcase, { getCategoryMetadata } from '@/components/CategoryShowcase';

export const metadata = getCategoryMetadata('imaging-radiology');

export default function Page() {
  return <CategoryShowcase slug="imaging-radiology" />;
}
