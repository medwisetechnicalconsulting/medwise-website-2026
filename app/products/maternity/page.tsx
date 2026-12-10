import DepartmentCatalogPage, { getDepartmentMetadata } from '@/components/DepartmentCatalogPage';

export const metadata = getDepartmentMetadata('maternity');

export default function Page() {
  return <DepartmentCatalogPage slug="maternity" />;
}
