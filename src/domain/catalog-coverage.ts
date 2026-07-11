import type { Catalog } from './catalog-schema';
import {
  categories,
  priceTiers,
  shadeDepths,
  undertones,
  type Category,
  type ShadeDepth,
  type Undertone,
} from './types.ts';

export const coreFoundationIds = [
  'mac-studio-fix-fluid',
  'nars-light-reflecting',
  'loreal-true-match',
  'maybelline-fit-me-matte-poreless',
  'mac-studio-radiance-serum-powered',
  'mac-studio-radiance-face-and-body',
  'mac-studio-fix-powder-plus',
  'nars-natural-matte-longwear',
  'nars-natural-radiant-longwear',
  'loreal-infallible-fresh-wear',
  'maybelline-super-stay-lumi-matte',
  'elf-soft-glam-satin',
] as const;

export interface CoverageReport {
  errors: string[];
  categoryCounts: Record<Category, number>;
  profileCoverage: Record<string, number>;
  priceTierCounts: Record<
    Category,
    Record<(typeof priceTiers)[number], number>
  >;
  knownClaimCounts: Record<'crueltyFree' | 'vegan' | 'fragranceFree', number>;
}

const compatibleUndertone = (profile: Undertone, shade: Undertone[]) =>
  shade.includes(profile) ||
  ((profile === 'warm' || profile === 'cool') && shade.includes('neutral')) ||
  (profile === 'olive' && shade.includes('neutral'));

const compatibleDepth = (profile: ShadeDepth, shade: ShadeDepth) =>
  Math.abs(shadeDepths.indexOf(profile) - shadeDepths.indexOf(shade)) <= 1;

export function analyzeCatalogCoverage(catalog: Catalog): CoverageReport {
  const errors: string[] = [];
  const categoryCounts = Object.fromEntries(
    categories.map((category) => [category, 0]),
  ) as Record<Category, number>;
  const priceTierCounts = Object.fromEntries(
    categories.map((category) => [
      category,
      Object.fromEntries(priceTiers.map((tier) => [tier, 0])),
    ]),
  ) as CoverageReport['priceTierCounts'];
  const knownClaimCounts = { crueltyFree: 0, vegan: 0, fragranceFree: 0 };

  for (const product of catalog.products) {
    categoryCounts[product.category] += 1;
    priceTierCounts[product.category][product.priceTier] += 1;
    for (const claim of Object.keys(
      knownClaimCounts,
    ) as (keyof typeof knownClaimCounts)[])
      if (product[claim].value !== 'unknown') knownClaimCounts[claim] += 1;
  }

  const expectedCounts: Record<Category, number> = {
    foundation: 12,
    concealer: 27,
    blush: 27,
    mascara: 27,
    lip: 27,
  };
  if (catalog.products.length !== 120)
    errors.push(`Expected 120 products; found ${catalog.products.length}`);
  for (const category of categories)
    if (categoryCounts[category] !== expectedCounts[category])
      errors.push(
        `Expected ${expectedCounts[category]} ${category} products; found ${categoryCounts[category]}`,
      );

  const productIds = new Set(catalog.products.map(({ id }) => id));
  for (const id of coreFoundationIds)
    if (!productIds.has(id)) errors.push(`Missing core foundation: ${id}`);

  const foundations = catalog.products.filter(
    ({ category }) => category === 'foundation',
  );
  const profileCoverage: Record<string, number> = {};
  for (const undertone of undertones) {
    for (const depth of shadeDepths) {
      const key = `${undertone}/${depth}`;
      profileCoverage[key] = foundations.filter((product) =>
        product.shades?.some(
          (shade) =>
            compatibleUndertone(undertone, shade.undertones) &&
            compatibleDepth(depth, shade.depth),
        ),
      ).length;
      if (profileCoverage[key] === 0)
        errors.push(`No compatible foundation for ${key}`);
    }
  }

  for (const category of ['concealer', 'blush', 'mascara', 'lip'] as const)
    if (categoryCounts[category] === 0)
      errors.push(`No baseline candidate for ${category}`);

  return {
    errors,
    categoryCounts,
    profileCoverage,
    priceTierCounts,
    knownClaimCounts,
  };
}
