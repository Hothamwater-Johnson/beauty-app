import { describe, expect, it } from 'vitest';
import { catalogSchema } from './catalog-schema';

const evidence = {
  url: 'https://example.com/product',
  note: 'Official product page.',
};
const tagged = {
  value: 'unknown',
  provenance: 'human-verified',
  confidence: 'low',
  verifiedAt: '2026-07-11T20:00:00.000Z',
  evidence,
};
const product = {
  id: 'lip-1',
  brand: 'Fixture',
  name: 'Lip',
  category: 'lip',
  subtype: 'lipstick',
  imageUrl: 'https://example.com/image.jpg',
  priceUsd: 12,
  priceTier: 'drugstore',
  priceVerifiedAt: '2026-07-11T20:00:00.000Z',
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
      merchant: 'Fixture',
      url: 'https://example.com/product',
      available: true,
      verifiedAt: '2026-07-11T20:00:00.000Z',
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
        products: [{ ...product, imageUrl: 'http://example.com/image.jpg' }],
      },
    ],
    [
      'claim state',
      {
        ...catalog,
        products: [{ ...product, vegan: { ...tagged, value: 'maybe' } }],
      },
    ],
    [
      'evidence',
      {
        ...catalog,
        products: [{ ...product, vegan: { ...tagged, evidence: undefined } }],
      },
    ],
    ['subtype', { ...catalog, products: [{ ...product, subtype: 'mascara' }] }],
    [
      'price tier',
      { ...catalog, products: [{ ...product, priceTier: 'prestige' }] },
    ],
    [
      'available offer',
      {
        ...catalog,
        products: [
          { ...product, offers: [{ ...product.offers[0], available: false }] },
        ],
      },
    ],
  ])('rejects invalid %s data', (_label, candidate) =>
    expect(catalogSchema.safeParse(candidate).success).toBe(false),
  );

  it('requires shades for foundation', () =>
    expect(
      catalogSchema.safeParse({
        ...catalog,
        products: [
          {
            ...product,
            id: 'foundation-1',
            category: 'foundation',
            subtype: 'foundation',
          },
        ],
      }).success,
    ).toBe(false));

  it.each([
    ['product IDs', [product, { ...product }]],
    [
      'brand/product names',
      [product, { ...product, id: 'lip-2', brand: ' fixture ', name: 'LIP!' }],
    ],
  ])('rejects duplicate %s', (_label, products) =>
    expect(catalogSchema.safeParse({ ...catalog, products }).success).toBe(
      false,
    ),
  );
});
