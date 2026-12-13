import CategoryShowcase, { getCategoryMetadata } from '@/components/CategoryShowcase';

export const metadata = getCategoryMetadata('sterilization');

export default function Page() {
  return <CategoryShowcase slug="sterilization" />;
}
