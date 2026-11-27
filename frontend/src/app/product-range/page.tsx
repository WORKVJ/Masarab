import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { PRODUCT_RANGE } from '@/lib/masarContent';
import PageHero from '@/components/sections/PageHero';
import ProductRangeSection from '@/components/sections/ProductRangeSection';
import CtaBand from '@/components/sections/CtaBand';

const DESCRIPTION =
  'Pipes & fittings, drainage, valves, couplings, manhole covers and test plugs, plus industrial chemicals and ventilation fans — supplied across Saudi Arabia.';

export const metadata: Metadata = pageMetadata({ title: 'Product Range: Pipes, Valves, Chemicals & Fans', description: DESCRIPTION, path: '/product-range' });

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
        intro={`${PRODUCT_RANGE.length} product lines: thermoplastic and metal piping, drainage, valves, couplings, adhesives, access covers and test plugs, plus industrial chemicals and ventilation fans.`}
        crumbs={[{ label: 'Product Range', href: '/product-range' }]}
        image={{ src: '/images/valves-industrial.jpg', alt: 'Industrial valves and piping' }}
      />
      <ProductRangeSection />
      <CtaBand />
    </>
  );
}
