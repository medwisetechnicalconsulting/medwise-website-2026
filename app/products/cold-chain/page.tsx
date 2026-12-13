import CategoryShowcase, { getCategoryMetadata } from '@/components/CategoryShowcase';

export const metadata = getCategoryMetadata('cold-chain');

export default function Page() {
  return <CategoryShowcase slug="cold-chain" />;
}
