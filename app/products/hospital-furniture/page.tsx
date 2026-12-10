import DepartmentCatalogPage, { getDepartmentMetadata } from '@/components/DepartmentCatalogPage';

export const metadata = getDepartmentMetadata('hospital-furniture');

export default function Page() {
  return <DepartmentCatalogPage slug="hospital-furniture" />;
}
