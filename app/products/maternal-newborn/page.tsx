import DepartmentCatalogPage, { getDepartmentMetadata } from '@/components/DepartmentCatalogPage';

export const metadata = getDepartmentMetadata('maternal-newborn');

export default function Page() {
  return <DepartmentCatalogPage slug="maternal-newborn" />;
}
