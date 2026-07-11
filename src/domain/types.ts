export const undertones = ['warm', 'cool', 'neutral', 'olive'] as const;
export type Undertone = (typeof undertones)[number];

export const shadeDepths = [
  'very-fair',
  'fair',
  'light',
  'medium',
  'tan',
  'deep',
  'very-deep',
] as const;
export type ShadeDepth = (typeof shadeDepths)[number];

export const skinTypes = ['dry', 'normal', 'combination', 'oily'] as const;
export type SkinType = (typeof skinTypes)[number];

export const finishes = ['natural', 'matte', 'radiant'] as const;
export type Finish = (typeof finishes)[number];

export const coverages = ['light', 'medium', 'full'] as const;
export type Coverage = (typeof coverages)[number];

export const colorIntensities = ['soft', 'defined', 'bold'] as const;
export type ColorIntensity = (typeof colorIntensities)[number];

export const categories = [
  'foundation',
  'concealer',
  'blush',
  'mascara',
  'lip',
] as const;
export type Category = (typeof categories)[number];

export const productSubtypes = [
  'foundation',
  'concealer',
  'blush',
  'mascara',
  'lipstick',
  'lip-gloss',
  'lip-balm',
] as const;
export type ProductSubtype = (typeof productSubtypes)[number];

export const looks = ['everyday', 'night-out'] as const;
export type Look = (typeof looks)[number];

export const priceTiers = ['drugstore', 'mid', 'prestige'] as const;
export type PriceTier = (typeof priceTiers)[number];

export const claimStatuses = ['required', 'not-required'] as const;
export type ClaimRequirement = (typeof claimStatuses)[number];

export const tagProvenances = [
  'brand-stated',
  'human-verified',
  'merchant',
  'inferred',
] as const;
export type TagProvenance = (typeof tagProvenances)[number];

export const tagConfidences = [
  'low',
  'medium',
  'high',
  'user-confirmed',
] as const;
export type TagConfidence = (typeof tagConfidences)[number];

export type KnownOrUnknown<T> = T | 'unknown';

export interface Evidence {
  url: string;
  note: string;
}

export interface TaggedValue<T> {
  value: KnownOrUnknown<T>;
  provenance: TagProvenance;
  confidence: TagConfidence;
  verifiedAt: string;
  evidence: Evidence;
}
