import DepartmentCatalogPage, { getDepartmentMetadata } from '@/components/DepartmentCatalogPage';

export const metadata = getDepartmentMetadata('icu-critical-care');

export default function Page() {
  return <DepartmentCatalogPage slug="icu-critical-care" />;
}
