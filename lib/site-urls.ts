export const SITE_ORIGIN = 'https://dotworkspace.vercel.app';

export function productPath(slug: string) {
  return '/products/' + encodeURIComponent(slug);
}
