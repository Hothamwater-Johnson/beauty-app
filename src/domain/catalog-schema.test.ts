import { describe, expect, it } from 'vitest';
import { catalogSchema } from './catalog-schema';

const tagged = {
  value: 'unknown',
  provenance: 'human-verified',
  confidence: 'low',
};
const product = {
  id: 'lip-1',
  brand: 'Fixture',
  name: 'Lip',
  category: 'lip',
  subtype: 'lipstick',
  priceUsd: 12,
  priceTier: 'drugstore',
  crueltyFree: tagged,
  vegan: tagged,
  fragranceFree: tagged,
  offers: [
    {
      merchant: 'Fixture',
      url: 'https://example.com/product',
      available: true,
    },
  ],
};
const catalog = {
  schemaVersion: 1,
  catalogVersion: '2026.07.11',
  generatedAt: '2026-07-11T20:00:00.000Z',
  products: [product],
};

describe('catalogSchema', () => {
  it('accepts a valid versioned catalog', () =>
    expect(catalogSchema.safeParse(catalog).success).toBe(true));

  it.each([
    ['version', { ...catalog, schemaVersion: 2 }],
    ['enum', { ...catalog, products: [{ ...product, category: 'eyeshadow' }] }],
    ['price', { ...catalog, products: [{ ...product, priceUsd: 0 }] }],
    [
      'URL',
      {
        ...catalog,
        products: [
          {
            ...product,
            offers: [
              {
                merchant: 'Fixture',
                url: 'http://example.com',
                available: true,
              },
            ],
          },
        ],
      },
    ],
    [
      'claim state',
      {
        ...catalog,
        products: [{ ...product, vegan: { ...tagged, value: 'maybe' } }],
      },
    ],
  ])('rejects an invalid %s', (_label, candidate) =>
    expect(catalogSchema.safeParse(candidate).success).toBe(false),
  );

  it('rejects duplicate product IDs', () => {
    const result = catalogSchema.safeParse({
      ...catalog,
      products: [product, { ...product }],
    });
    expect(result.success).toBe(false);
    if (!result.success)
      expect(result.error.issues[0]?.message).toContain('Duplicate product id');
  });
});
