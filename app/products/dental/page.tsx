import DepartmentCatalogPage, { getDepartmentMetadata } from '@/components/DepartmentCatalogPage';

export const metadata = getDepartmentMetadata('dental');

export default function Page() {
  return <DepartmentCatalogPage slug="dental" />;
}
