import type {
  Category,
  ClaimRequirement,
  Look,
  PriceTier,
  ProductSubtype,
  ShadeDepth,
  SkinType,
  TaggedValue,
  Undertone,
} from './types';

export interface Profile {
  schemaVersion: 1;
  undertone: Undertone;
  undertoneConfidence: 'calculated' | 'user-confirmed';
  depth: ShadeDepth;
  skinType: SkinType;
  flags: ('acne-prone' | 'sensitive' | 'mature' | 'hooded-eyes')[];
  updatedAt: string;
}

export interface Preferences {
  schemaVersion: 1;
  crueltyFree: ClaimRequirement;
  vegan: ClaimRequirement;
  fragranceFree: ClaimRequirement;
  priceTiers: PriceTier[];
  maximumPrice?: number;
  excludedBrands: string[];
  preferredMerchant?: string;
  updatedAt: string;
}

export interface Intent {
  schemaVersion: 1;
  look: Look;
  requestedCategories: Category[];
  finish?: 'natural' | 'matte' | 'radiant';
  coverage?: 'light' | 'medium' | 'full';
  colorIntensity?: 'soft' | 'defined' | 'bold';
}

export interface Shade {
  id: string;
  label: string;
  depth: ShadeDepth;
  undertones: Undertone[];
}

export interface MerchantOffer {
  merchant: string;
  url: string;
  available: boolean;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  category: Category;
  subtype: ProductSubtype;
  priceUsd: number;
  priceTier: PriceTier;
  crueltyFree: TaggedValue<boolean>;
  vegan: TaggedValue<boolean>;
  fragranceFree: TaggedValue<boolean>;
  offers: MerchantOffer[];
  shades?: Shade[];
}

export interface RecommendationPick {
  productId: string;
  shadeId?: string;
  rank: number;
  budgetPick: boolean;
  explanations: string[];
}

export type EmptyCategoryReason =
  | 'no-catalog-candidates'
  | 'profile-incompatible'
  | 'preference-filtered'
  | 'intent-incompatible';

export interface CategoryRecommendation {
  category: Category;
  picks: RecommendationPick[];
  emptyReason?: EmptyCategoryReason;
  bindingFilter?: string;
}

export interface RecommendationResult {
  categories: CategoryRecommendation[];
}
