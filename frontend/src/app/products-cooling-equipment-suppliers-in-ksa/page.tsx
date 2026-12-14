import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { CATEGORIES } from '@/lib/masarContent';
import PageHero from '@/components/sections/PageHero';
import SolutionsExplorer from '@/components/sections/SolutionsExplorer';
import CtaBand from '@/components/sections/CtaBand';

import { PAGES } from '@/lib/routes';
const DESCRIPTION =
  "Explore Masar Arabia's industrial products: cooling solutions, water treatment, chemicals, electrical, instrumentation, mechanical and safety equipment.";

export const metadata: Metadata = pageMetadata({ title: `Industrial Products Catalog – ${CATEGORIES.length} Disciplines`, description: DESCRIPTION, path: PAGES.products });

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products Catalog"
        title={
          <>
            High-Quality Products to <span className="text-[#0d7cae]">Elevate Your Industry</span>
          </>
        }
        intro="Empowering Industries with Durable and Reliable Solutions. Premium Safety Equipment for Your Needs. Innovative Industrial Products to Enhance Safety and Efficiency."
        crumbs={[{ label: 'Products', href: PAGES.products }]}
      />
      <SolutionsExplorer />
      <CtaBand />
    </>
  );
}
