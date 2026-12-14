import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { PRODUCT_RANGE } from '@/lib/masarContent';
import PageHero from '@/components/sections/PageHero';
import ProductRangeSection from '@/components/sections/ProductRangeSection';
import CtaBand from '@/components/sections/CtaBand';

import { PAGES } from '@/lib/routes';
const DESCRIPTION =
  'Copper pipes, drains, valves, couplings, instrumentation, industrial chemicals and ventilation fans — supplied across Saudi Arabia.';

export const metadata: Metadata = pageMetadata({ title: 'Product Range: Pipes, Valves, Chemicals & Fans', description: DESCRIPTION, path: PAGES.productRange });

export default function ProductRangePage() {
  return (
    <>
      <PageHero
        eyebrow="Product Range"
        title={
          <>
            Pipes, Valves, Chemicals &amp; <span className="text-[#0d7cae]">More</span>
          </>
        }
        intro={`${PRODUCT_RANGE.length} product lines: copper piping, drains, valves, couplings and pressure-reducing equipment, plus instrumentation, industrial chemicals and ventilation fans.`}
        crumbs={[{ label: 'Product Range', href: PAGES.productRange }]}
        image={{ src: '/images/valves-industrial.jpg', alt: 'Industrial valves and piping' }}
      />
      <ProductRangeSection />
      <CtaBand />
    </>
  );
}
