import approvedLinks from '@/data/amazon-affiliate-links.json';

// Only manually supplied Amazon-issued Associates links belong in this map.
// Ingredient IDs here are category-wide overrides requested by the site owner.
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
  const isPomaceOliveOil = /^olive-oil-pomace(?:-|$)/i.test(id) ||
    (/\bolive[\s-]+oil\b/i.test(search) && /\bpomace\b/i.test(search));
  const hasOliveOilMatch = !isPomaceOliveOil &&
    (/^olive-oil(?:-|$)/i.test(id) || /\bolive[\s-]+oil\b/i.test(search));
  const isFractionatedCoconut = /^fractionated-coconut-oil(?:-|$)/i.test(id) ||
    (/\bcoconut[\s-]+oil\b/i.test(search) && /\bfractionated\b/i.test(search));
  const hasCoconutOilMatch = !isFractionatedCoconut &&
    (/^coconut-oil(?:-|$)/i.test(id) || /\bcoconut[\s-]+oil\b/i.test(search));
  const isPalmKernel = /^palm-kernel(?:-|$)/i.test(id) || /\bpalm[\s-]+kernel\b/i.test(search);
  const hasPalmKernelMatch = isPalmKernel &&
    (/^palm-kernel(?:-|$)/i.test(id) || /\bpalm[\s-]+kernel\b/i.test(search));
  const hasPalmOilMatch = !isPalmKernel &&
    (/^palm-oil(?:-|$)/i.test(id) || /\bpalm[\s-]+oil\b/i.test(search));
  const normalizedSearch = search.toLowerCase().replace(/[^a-z0-9]+/g, ' ');
  const hasLyeVesselMatch = /^(?:first-batch-)?lye-(?:safe-)?(?:pitcher|vessel|container)s?(?:-|$)/i.test(id) ||
    /^lye-safe-containers(?:-|$)/i.test(id) ||
    (/\blye\b.*\b(?:pitchers?|vessels?|containers?|cups?)\b/.test(normalizedSearch) ||
      /\b(?:pitchers?|vessels?|containers?|cups?)\b.*\blye\b/.test(normalizedSearch));
  const hasGlovesMatch = /\bgloves?\b/i.test(id) || /\bgloves?\b/i.test(search);
  const hasSoapMoldOrCuttingMatch =
    /^(?:(?:first-batch-)?(?:soap|loaf|supported-loaf)-mold|first-batch-mold|soap-cutter|cutting-board-knife)(?:-|$)/i.test(id) ||
    /\b(?:soap|loaf)\s+molds?\b/i.test(search) ||
    /\bsoap\s+(?:wire\s+)?cutters?\b/i.test(search) ||
    /\b(?:straight\s+(?:blade|knife)|wire\s+cutter)\b.*\bsoap\b/i.test(search);
  const hasMicaMatch =
    (/\bmica\b/i.test(id) || /\bmica\b/i.test(search)) &&
    !/\b(?:brush|container|mixer|spatula|spoon|storage|tool|tools)\b/i.test(search);
  const hasLyeChemicalName = /\b(?:sodium hydroxide|naoh)\b/i.test(search);
  const hasLyeProductTerms = /\b(?:beads|crystals|flakes|granules|pellets)\b/i.test(search) ||
    /\blye for soap making\b/i.test(search);
  const isLyeSafetyOrEquipmentSearch =
    /\b(?:burn|concentration|container|equipment|first aid|gear|goggles|gloves|handling|pitcher|ppe|protection|protective|ratio|safe|safety|scale|solution|tool|to water|water to lye)\b/i.test(search);
  const hasLyeProductMatch = /^sodium-hydroxide(?:-|$)/i.test(id) ||
    ((hasLyeChemicalName && hasLyeProductTerms) && !isLyeSafetyOrEquipmentSearch) ||
    (/\blye\s+(?:beads|crystals|flakes|granules|pellets)\b/i.test(search) && !isLyeSafetyOrEquipmentSearch);
  const categoryLinkId = isPomaceOliveOil
    ? 'olive-oil-pomace'
    : hasOliveOilMatch
      ? 'olive-oil'
      : isFractionatedCoconut
        ? 'fractionated-coconut-oil'
      : hasCoconutOilMatch
        ? 'coconut-oil'
        : hasPalmKernelMatch
          ? 'palm-kernel-oil'
          : hasPalmOilMatch
            ? 'palm-oil'
              : hasLyeVesselMatch
                ? 'lye-vessel'
                : hasGlovesMatch
                  ? 'gloves'
                : hasLyeProductMatch
                  ? 'sodium-hydroxide'
                  : hasSoapMoldOrCuttingMatch
                    ? 'soap-mold-cutting'
                      : hasMicaMatch
                        ? 'mica'
                    : undefined;
  const approved = categoryLinkId ? links[categoryLinkId] ?? links[id] : links[id];
  const searchUrl = new URL('https://www.amazon.com/s');
  searchUrl.searchParams.set('k', search);
  if (associateTag) searchUrl.searchParams.set('tag', associateTag);
  return {
    href: approved ?? searchUrl.href,
    isAffiliate: Boolean(approved || associateTag),
  };
}
