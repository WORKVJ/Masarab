import PAGE_URLS from './pageUrls.json';

export const SITE_URL = 'https://masararabia.com';

/** The site's main pages, at the SEO addresses the client chose (old addresses redirect here). */
export const PAGES = {
  about: PAGE_URLS.pages['/about'],
  products: PAGE_URLS.pages['/products'],
  productRange: PAGE_URLS.pages['/product-range'],
  industries: PAGE_URLS.pages['/industries'],
  clients: PAGE_URLS.pages['/clients'],
  blog: PAGE_URLS.pages['/blog'],
  contact: PAGE_URLS.pages['/contact'],
} as const;

export interface NavItem {
  href: string;
  label: string;
  /** sub-pages that also light this item up in the menu, e.g. every /blog/… article */
  section?: string;
  /** shows the categories dropdown */
  dropdown?: boolean;
}

/** Primary navigation — one real page per item. */
export const NAV: NavItem[] = [
  { href: PAGES.about, label: 'About' },
  { href: PAGES.products, label: 'Products', section: '/products', dropdown: true },
  { href: PAGES.productRange, label: 'Product Range', section: '/product-range' },
  { href: PAGES.industries, label: 'Industries', section: '/industries' },
  { href: PAGES.clients, label: 'Clients', section: '/clients' },
  { href: PAGES.blog, label: 'Blog', section: '/blog' },
  { href: PAGES.contact, label: 'Contact', section: '/contact' },
];

const CATEGORY_PAGES: Record<string, string> = PAGE_URLS.categories;

/** A division page, e.g. /products/cooling-solutions-ksa (its products stay under /products/<category slug>/…). */
export const categoryHref = (slug: string) => `/products/${CATEGORY_PAGES[slug] ?? slug}`;

/** The URL segment of a division page → the division's slug (undefined if it isn't one). */
export const categorySlugFromPage = (page: string) => Object.keys(CATEGORY_PAGES).find((k) => CATEGORY_PAGES[k] === page);

/** Contact page, opened at the quote form (#quote-form) and pre-filled for a product / category. */
export const quoteHref = (product?: string) =>
  product ? `${PAGES.contact}?product=${encodeURIComponent(product)}#quote-form` : `${PAGES.contact}#quote-form`;

/** A Product Range line's own page. */
export const rangeHref = (id: string) => `/product-range/${id}`;

/** True when `pathname` is this nav item's page (or one of its sub-pages). */
export const isActive = (pathname: string, href: string, section?: string) => {
  if (href === '/') return pathname === '/';
  if (pathname === href || pathname.startsWith(`${href}/`)) return true;
  return Boolean(section) && (pathname === section || pathname.startsWith(`${section}/`));
};
