import { z } from 'zod';
import {
  categories,
  priceTiers,
  productSubtypes,
  shadeDepths,
  tagConfidences,
  tagProvenances,
  undertones,
} from './types.ts';

const taggedBooleanSchema = z.object({
  value: z.union([z.boolean(), z.literal('unknown')]),
  provenance: z.enum(tagProvenances),
  confidence: z.enum(tagConfidences),
  verifiedAt: z.iso.datetime().optional(),
  evidence: z.string().trim().min(1).optional(),
});

const shadeSchema = z.object({
  id: z.string().trim().min(1),
  label: z.string().trim().min(1),
  depth: z.enum(shadeDepths),
  undertones: z.array(z.enum(undertones)).min(1),
});

export const productSchema = z.object({
  id: z.string().trim().min(1),
  brand: z.string().trim().min(1),
  name: z.string().trim().min(1),
  category: z.enum(categories),
  subtype: z.enum(productSubtypes),
  priceUsd: z.number().positive(),
  priceTier: z.enum(priceTiers),
  crueltyFree: taggedBooleanSchema,
  vegan: taggedBooleanSchema,
  fragranceFree: taggedBooleanSchema,
  offers: z
    .array(
      z.object({
        merchant: z.string().trim().min(1),
        url: z.url({ protocol: /^https$/ }),
        available: z.boolean(),
      }),
    )
    .min(1),
  shades: z.array(shadeSchema).optional(),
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
    for (const product of products) {
      if (ids.has(product.id)) {
        context.addIssue({
          code: 'custom',
          path: ['products'],
          message: `Duplicate product id: ${product.id}`,
        });
      }
      ids.add(product.id);
    }
  });

export type Catalog = z.infer<typeof catalogSchema>;
