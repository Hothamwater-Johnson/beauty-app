import { describe, expect, it } from 'vitest';
import type { Catalog } from './catalog-schema';
import { analyzeCatalogCoverage, coreFoundationIds } from './catalog-coverage';
import { categories, shadeDepths, undertones, type Category } from './types';

const tagged = {
  value: 'unknown' as const,
  provenance: 'human-verified' as const,
  confidence: 'low' as const,
  verifiedAt: '2026-07-11T20:00:00.000Z',
  evidence: { url: 'https://example.com', note: 'Checked.' },
};
const product = (id: string, category: Category) => ({
  id,
  brand: id,
  name: 'Product',
  category,
  subtype: category === 'lip' ? ('lipstick' as const) : category,
  imageUrl: 'https://example.com/image.jpg',
  priceUsd: category === 'lip' ? 12 : 15,
  priceTier: 'drugstore' as const,
  priceVerifiedAt: tagged.verifiedAt,
  crueltyFree: tagged,
  vegan: tagged,
  fragranceFree: tagged,
  finishes: tagged,
  coverages: tagged,
  colorIntensities: tagged,
  suitableSkinTypes: tagged,
  longwear: tagged,
  offers: [
    {
      merchant: 'Brand',
      url: 'https://example.com',
      available: true,
      verifiedAt: tagged.verifiedAt,
    },
  ],
  ...(category === 'foundation'
    ? {
        shades: shadeDepths.flatMap((depth) =>
          undertones.map((undertone) => ({
            id: `${depth}-${undertone}`,
            label: `${depth} ${undertone}`,
            depth,
            undertones: [undertone],
            provenance: 'human-verified' as const,
            confidence: 'high' as const,
            verifiedAt: tagged.verifiedAt,
            evidence: tagged.evidence,
          })),
        ),
      }
    : {}),
});

const completeCatalog = (): Catalog => ({
  schemaVersion: 1,
  catalogVersion: '2026.07.11',
  generatedAt: tagged.verifiedAt,
  products: [
    ...coreFoundationIds.map((id) => product(id, 'foundation')),
    ...(['concealer', 'blush', 'mascara', 'lip'] as const).flatMap((category) =>
      Array.from({ length: 27 }, (_, index) =>
        product(`${category}-${index}`, category),
      ),
    ),
  ],
});

describe('analyzeCatalogCoverage', () => {
  it('passes the complete 120-product distribution and all 28 profiles', () => {
    const report = analyzeCatalogCoverage(completeCatalog());
    expect(report.errors).toEqual([]);
    expect(Object.keys(report.profileCoverage)).toHaveLength(28);
    expect(
      categories.every((category) => report.categoryCounts[category] > 0),
    ).toBe(true);
  });

  it.each([
    ['count and core line', (catalog: Catalog) => catalog.products.shift()],
    [
      'category distribution',
      (catalog: Catalog) => {
        catalog.products[12]!.category = 'blush';
      },
    ],
    [
      'profile coverage',
      (catalog: Catalog) => {
        for (const foundation of catalog.products.slice(0, 12))
          foundation.shades = foundation.shades?.filter(
            (shade) => shade.depth !== 'very-deep' && shade.depth !== 'deep',
          );
      },
    ],
  ])('reports %s failures', (_label, mutate) => {
    const catalog = completeCatalog();
    mutate(catalog);
    expect(analyzeCatalogCoverage(catalog).errors.length).toBeGreaterThan(0);
  });
});
