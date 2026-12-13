import CategoryShowcase, { getCategoryMetadata } from '@/components/CategoryShowcase';

export const metadata = getCategoryMetadata('orthopaedics-home-care');

export default function Page() {
  return <CategoryShowcase slug="orthopaedics-home-care" />;
}
