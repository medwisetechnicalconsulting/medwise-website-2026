import DepartmentCatalogPage, { getDepartmentMetadata } from '@/components/DepartmentCatalogPage';

export const metadata = getDepartmentMetadata('theater-and-icu');

export default function Page() {
  return <DepartmentCatalogPage slug="theater-and-icu" />;
}
