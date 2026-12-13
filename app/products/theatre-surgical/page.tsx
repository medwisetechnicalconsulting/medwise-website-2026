import DepartmentCatalogPage, { getDepartmentMetadata } from '@/components/DepartmentCatalogPage';

export const metadata = getDepartmentMetadata('theatre-surgical');

export default function Page() {
  return <DepartmentCatalogPage slug="theatre-surgical" />;
}
