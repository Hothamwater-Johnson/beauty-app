import { z } from 'zod';
import {
  categories,
  colorIntensities,
  coverages,
  finishes,
  priceTiers,
  productSubtypes,
  shadeDepths,
  skinTypes,
  tagConfidences,
  tagProvenances,
  undertones,
} from './types.ts';

const httpsUrlSchema = z.url({ protocol: /^https$/ });
const evidenceSchema = z.object({
  url: httpsUrlSchema,
  note: z.string().trim().min(1),
});
const taggedSchema = <T extends z.ZodType>(valueSchema: T) =>
  z.object({
    value: z.union([valueSchema, z.literal('unknown')]),
    provenance: z.enum(tagProvenances),
    confidence: z.enum(tagConfidences),
    verifiedAt: z.iso.datetime(),
    evidence: evidenceSchema,
  });

const taggedBooleanSchema = taggedSchema(z.boolean());

const shadeSchema = z.object({
  id: z.string().trim().min(1),
  label: z.string().trim().min(1),
  depth: z.enum(shadeDepths),
  undertones: z.array(z.enum(undertones)).min(1),
  provenance: z.enum(['brand-stated', 'human-verified']),
  confidence: z.enum(['medium', 'high']),
  verifiedAt: z.iso.datetime(),
  evidence: evidenceSchema,
});

const expectedSubtype = {
  foundation: ['foundation'],
  concealer: ['concealer'],
  blush: ['blush'],
  mascara: ['mascara'],
  lip: ['lipstick', 'lip-gloss', 'lip-balm'],
} as const;

export const priceTierFor = (
  category: keyof typeof expectedSubtype,
  price: number,
) => {
  const limits = (
    {
      foundation: [20, 40],
      concealer: [15, 30],
      blush: [15, 30],
      mascara: [15, 28],
      lip: [12, 25],
    } satisfies Record<keyof typeof expectedSubtype, readonly [number, number]>
  )[category];
  return price <= limits[0]
    ? 'drugstore'
    : price <= limits[1]
      ? 'mid'
      : 'prestige';
};

export const productSchema = z
  .object({
    id: z.string().trim().min(1),
    brand: z.string().trim().min(1),
    name: z.string().trim().min(1),
    category: z.enum(categories),
    subtype: z.enum(productSubtypes),
    imageUrl: httpsUrlSchema,
    priceUsd: z.number().positive(),
    priceTier: z.enum(priceTiers),
    priceVerifiedAt: z.iso.datetime(),
    crueltyFree: taggedBooleanSchema,
    vegan: taggedBooleanSchema,
    fragranceFree: taggedBooleanSchema,
    finishes: taggedSchema(z.array(z.enum(finishes)).min(1)),
    coverages: taggedSchema(z.array(z.enum(coverages)).min(1)),
    colorIntensities: taggedSchema(z.array(z.enum(colorIntensities)).min(1)),
    suitableSkinTypes: taggedSchema(z.array(z.enum(skinTypes)).min(1)),
    longwear: taggedBooleanSchema,
    offers: z
      .array(
        z.object({
          merchant: z.string().trim().min(1),
          url: httpsUrlSchema,
          available: z.boolean(),
          verifiedAt: z.iso.datetime(),
        }),
      )
      .min(1),
    shades: z.array(shadeSchema).optional(),
  })
  .superRefine((product, context) => {
    if (
      !(expectedSubtype[product.category] as readonly string[]).includes(
        product.subtype,
      )
    )
      context.addIssue({
        code: 'custom',
        path: ['subtype'],
        message: `Subtype ${product.subtype} does not match ${product.category}`,
      });
    const expectedTier = priceTierFor(product.category, product.priceUsd);
    if (product.priceTier !== expectedTier)
      context.addIssue({
        code: 'custom',
        path: ['priceTier'],
        message: `Expected ${expectedTier} for $${product.priceUsd}`,
      });
    if (!product.offers.some((offer) => offer.available))
      context.addIssue({
        code: 'custom',
        path: ['offers'],
        message: 'At least one offer must be available',
      });
    if (product.category === 'foundation' && !product.shades?.length)
      context.addIssue({
        code: 'custom',
        path: ['shades'],
        message: 'Foundation products require shades',
      });
    const shadeIds = new Set<string>();
    product.shades?.forEach((shade, index) => {
      if (shadeIds.has(shade.id))
        context.addIssue({
          code: 'custom',
          path: ['shades', index, 'id'],
          message: `Duplicate shade id: ${shade.id}`,
        });
      shadeIds.add(shade.id);
    });
  });

export const catalogSchema = z
  .object({
    schemaVersion: z.literal(1),
    catalogVersion: z.string().regex(/^\d{4}\.\d{2}\.\d{2}$/),
    generatedAt: z.iso.datetime(),
    products: z.array(productSchema),
  })
  .superRefine(({ products }, context) => {
    const ids = new Set<string>();
    const names = new Set<string>();
    for (const [index, product] of products.entries()) {
      if (ids.has(product.id)) {
        context.addIssue({
          code: 'custom',
          path: ['products'],
          message: `Duplicate product id: ${product.id}`,
        });
      }
      ids.add(product.id);
      const normalizedName = `${product.brand} ${product.name}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
      if (names.has(normalizedName))
        context.addIssue({
          code: 'custom',
          path: ['products', index],
          message: `Duplicate brand/product: ${product.brand} ${product.name}`,
        });
      names.add(normalizedName);
    }
  });

export type Catalog = z.infer<typeof catalogSchema>;
