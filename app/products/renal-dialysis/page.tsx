import CategoryShowcase, { getCategoryMetadata } from '@/components/CategoryShowcase';

export const metadata = getCategoryMetadata('renal-dialysis');

export default function Page() {
  return <CategoryShowcase slug="renal-dialysis" />;
}
