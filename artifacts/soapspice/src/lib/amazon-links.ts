import approvedLinks from '@/data/amazon-affiliate-links.json';

// Only manually supplied Amazon-issued Associates links belong in this map.
// "olive-oil" is a category-wide override requested by the site owner.
const links: Record<string, string> = approvedLinks;
// Public Associates ID from the owner's Amazon Associates account.
const associateTag = 'soapspice1-20';
for (const [id, href] of Object.entries(links)) {
  const url = new URL(href);
  if (url.protocol !== 'https:' || url.username || url.password ||
    !['amazon.com', 'www.amazon.com', 'amzn.to', 'link.amazon'].includes(url.hostname)) {
    throw new Error(`Invalid approved Amazon link for ${id}`);
  }
}

export const hasAmazonAffiliateLinks = Boolean(associateTag) || Object.keys(links).length > 0;

export function getAmazonLink(id: string, search: string) {
  const isOliveOil = /^olive-oil(?:-|$)/i.test(id) || /\bolive[\s-]+oil\b/i.test(search);
  const approved = isOliveOil ? links['olive-oil'] ?? links[id] : links[id];
  const searchUrl = new URL('https://www.amazon.com/s');
  searchUrl.searchParams.set('k', search);
  if (associateTag) searchUrl.searchParams.set('tag', associateTag);
  return {
    href: approved ?? searchUrl.href,
    isAffiliate: Boolean(approved || associateTag),
  };
}
