import CategoryShowcase, { getCategoryMetadata } from '@/components/CategoryShowcase';

export const metadata = getCategoryMetadata('emergency-ambulance');

export default function Page() {
  return <CategoryShowcase slug="emergency-ambulance" />;
}
