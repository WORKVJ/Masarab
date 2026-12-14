import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, PhoneCall } from 'lucide-react';
import { PRODUCT_RANGE, type RangeGroup } from '@/lib/masarContent';
import { categoryHref, PAGES, quoteHref, rangeHref, SITE_URL } from '@/lib/routes';
import { fitDescription, fitTitle, pageMetadata } from '@/lib/seo';
import { getSiteContact } from '@/lib/siteSettings';
import PageHero from '@/components/sections/PageHero';
import ProductRangeSection from '@/components/sections/ProductRangeSection';
import CtaBand from '@/components/sections/CtaBand';

type Params = { id: string };

const GROUP_LABEL: Record<RangeGroup, string> = {
  piping: 'Pipes & Fittings',
  drainage: 'Drainage',
  valves: 'Valves',
  accessories: 'Accessories',
  instrumentation: 'Instrumentation',
  chemicals: 'Industrial Chemicals',
  ventilation: 'Ventilation Fans',
};

/** Lines with their own page here (the fan lines open the Cooling Solutions product page instead). */
const RANGE_PAGES = PRODUCT_RANGE.filter((p) => !p.href);

/** One page per Product Range line (all pre-rendered). */
export function generateStaticParams(): Params[] {
  return RANGE_PAGES.map((p) => ({ id: p.id }));
}
export const dynamicParams = false;

const find = (id: string) => RANGE_PAGES.find((p) => p.id === id);

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = find((await params).id);
  if (!p) return {};
  return pageMetadata({
    title: fitTitle(`${p.name} Supplier in Saudi Arabia`, `${p.name} in Saudi Arabia`, p.name),
    description: p.items?.length
      ? fitDescription(`${p.name}: ${p.items.join(', ')} — industrial chemicals from Masar Arabia, supplied across Saudi Arabia. Request a quote.`)
      : p.description
        ? fitDescription(`${p.name}: ${p.description} Masar Arabia, Saudi Arabia.`)
        : `${p.name} from the Masar Arabia product range — pipes, fittings and valves supplied across Saudi Arabia. Request a quote.`,
    path: rangeHref(p.id),
    image: p.image ? { url: p.image, alt: `${p.name} — Masar Arabia` } : undefined,
  });
}

export default async function RangeProductPage({ params }: { params: Promise<Params> }) {
  const p = find((await params).id);
  if (!p) notFound();
  const CONTACT = await getSiteContact();
  const words = p.name.split(' ');
  const last = words.pop();

  return (
    <>
      <PageHero
        eyebrow={`Product Range · ${GROUP_LABEL[p.group]}`}
        title={
          <>
            {words.length > 0 && `${words.join(' ')} `}
            <span className="text-[#0d7cae]">{last}</span>
          </>
        }
        intro={
          p.items?.length
            ? `${p.items.join(', ')}. Supplied by Masar Arabia across Saudi Arabia — contact us for grades, packing and pricing.`
            : p.description
              ? `${p.description} Contact us for models, specifications and pricing.`
              : `${p.name} — part of the Masar Arabia product range of pipes, fittings and valves. Contact us for sizes, specifications and pricing.`
        }
        crumbs={[
          { label: 'Product Range', href: PAGES.productRange },
          { label: p.name, href: rangeHref(p.id) },
        ]}
        image={p.image ? { src: p.image, alt: p.name } : undefined}
      >
        <Link
          href={quoteHref(p.name)}
          data-magnetic
          className="group inline-flex items-center gap-2 rounded-full bg-[#0d7cae] hover:bg-[#0b6a95] text-white px-6 py-3 text-sm font-bold shadow-[0_12px_30px_-12px_rgba(13,124,174,0.8)] transition-colors"
        >
          Request a Quote <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
        </Link>
        <a
          href={CONTACT.phoneHref}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-900 hover:border-sky-300 transition-colors"
        >
          <PhoneCall className="w-4 h-4 text-[#0d7cae]" /> {CONTACT.phoneDisplay}
        </a>
        <Link href={PAGES.productRange} className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-[#0d7cae]">
          <ArrowLeft className="w-4 h-4" /> All products
        </Link>
        {p.more && (
          <Link href={p.more.href} className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-[#0d7cae]">
            {p.more.label} <ArrowUpRight className="w-4 h-4" />
          </Link>
        )}
      </PageHero>

      {/* chemical lines: the chemicals in this category */}
      {p.items?.length ? (
        <section id="range-items" data-label="Products" className="relative py-14 sm:py-20 bg-white border-t border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-[26px] sm:text-4xl font-black uppercase tracking-[-0.025em] leading-[1.05] text-slate-950">
              {p.name} <span className="text-[#0d7cae]">We Supply</span>
            </h2>
            <ul className="mt-8 grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-3">
              {p.items.map((item) => (
                <li key={item}>
                  <Link
                    href={quoteHref(item)}
                    className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-[#f6f9fc] px-4 py-3.5 text-[15px] font-semibold text-slate-800 hover:border-[#0d7cae] hover:bg-white transition-colors"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#0d7cae]/10 text-[#0d7cae]">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">{item}</span>
                    <span className="text-xs font-bold text-[#0d7cae] opacity-0 group-hover:opacity-100 transition-opacity">Enquire</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={categoryHref('chemical')} className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#0d7cae] hover:underline">
              See all chemical categories <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      ) : null}

      {/* the rest of the range, same board as on the home page */}
      <ProductRangeSection excludeId={p.id} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: p.name,
            category: GROUP_LABEL[p.group],
            url: `${SITE_URL}${rangeHref(p.id)}`,
            ...(p.image ? { image: `${SITE_URL}${p.image}` } : {}),
            brand: { '@type': 'Brand', name: 'Masar Arabia' },
          }).replace(/</g, '\\u003c'),
        }}
      />

      <CtaBand />
    </>
  );
}
