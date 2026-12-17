import type { Entry } from './catalog';

const pageTitles: Record<string, string> = {
  'bois-chiffons': 'Bois & Chiffons — Shopify Furniture Store',
  itauti: 'Itauti — Furniture E-commerce Website',
  bellru: 'Bellru — Shopify Furniture Store',
  debori: 'Debori — Furniture Website Design',
  'blogy-vlogy': 'Blogy Vlogy — Blogging Website',
  'life-mentore': 'Life Mentore — Mentoring Website',
  'pg-management': 'PG Management — Accommodation Booking',
  'dhora-cinema': 'Dhora Cinema — Production Showcase',
  'beauty-store': 'Beauty Store — Cosmetics E-commerce',
  'dot-seller': 'Dot Seller — Meesho Label Sorter & Profit Analyzer',
};

const pageDescriptions: Record<string, string> = {
  'dot-seller': 'Sort Meesho shipping labels by courier and SKU, print four labels per A4 sheet, export packing picklists, and analyze payments and RTO profit.',
  ledger: 'Track daily spending, EMIs and phone recharges around your salary cycle. See what is safe to spend and review weekly or monthly reports.',
};

export function productMetadata(product: Entry) {
  const suffix = ' | Dot Workspace';
  const fullTitle = `${product.name} — ${product.menuDescription || product.tagline || 'Product details'}`;
  const title = pageTitles[product.slug ?? ''] ?? (
    fullTitle.length + suffix.length < 70 ? fullTitle : product.name
  );
  const description = pageDescriptions[product.slug ?? ''] ?? product.description;

  return { title: title + suffix, description };
}
