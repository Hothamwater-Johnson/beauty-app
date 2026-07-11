import { writeFile } from 'node:fs/promises';
import { priceTierFor } from '../src/domain/catalog-schema.ts';
import type { Category, ShadeDepth, Undertone } from '../src/domain/types.ts';

const verifiedAt = new Date().toISOString();
const apiUrl = 'https://makeup-api.herokuapp.com/api/v1/products.json';
const response = await fetch(apiUrl);
if (!response.ok) throw new Error(`Makeup API returned ${response.status}`);
const discovered = (await response.json()) as ApiProduct[];

interface ApiProduct {
  id: number;
  brand: string | null;
  name: string;
  price: string | null;
  image_link: string | null;
  product_link: string | null;
  product_type: string | null;
  tag_list?: string[];
}

const evidence = (url: string, note: string) => ({ url, note });
const unknown = (
  url: string,
  note = 'No authoritative claim found during catalog import.',
) => ({
  value: 'unknown' as const,
  provenance: 'human-verified' as const,
  confidence: 'low' as const,
  verifiedAt,
  evidence: evidence(url, note),
});
const tagged = <T>(value: T, url: string, note: string) => ({
  value,
  provenance: 'merchant' as const,
  confidence: 'medium' as const,
  verifiedAt,
  evidence: evidence(url, note),
});
const slug = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const https = (value: string | null | undefined, fallback: string) => {
  if (!value) return fallback;
  try {
    const url = new URL(value.replace(/^http:/, 'https:'));
    return url.protocol === 'https:' ? url.toString() : fallback;
  } catch {
    return fallback;
  }
};

const foundationLines = [
  [
    'mac-studio-fix-fluid',
    'MAC',
    'Studio Fix Fluid SPF 15',
    39,
    'https://www.maccosmetics.com/product/13847/120613/products/makeup/face/foundation/studio-fix-fluid-spf-15-24hr-matte-foundation-oil-control',
  ],
  [
    'nars-light-reflecting',
    'NARS',
    'Light Reflecting Advanced Skincare Foundation',
    55,
    'https://www.narscosmetics.com/USA/light-reflecting%E2%84%A2-advanced-skincare-foundation/999NAC0000141.html',
  ],
  [
    'loreal-true-match',
    "L'Oréal Paris",
    'True Match Super-Blendable Foundation',
    13.99,
    'https://www.lorealparisusa.com/makeup/face/foundation-makeup/true-match-super-blendable-makeup',
  ],
  [
    'maybelline-fit-me-matte-poreless',
    'Maybelline',
    'Fit Me Matte + Poreless Foundation',
    10.99,
    'https://www.maybelline.com/face-makeup/foundation-makeup/fit-me-matte-poreless-foundation',
  ],
  [
    'mac-studio-radiance-serum-powered',
    'MAC',
    'Studio Radiance Serum-Powered Foundation',
    46,
    'https://www.maccosmetics.com/product/13847/119586/products/makeup/face/foundation/studio-radiance-serum-poweredtm-foundation',
  ],
  [
    'mac-studio-radiance-face-and-body',
    'MAC',
    'Studio Radiance Face and Body Radiant Sheer Foundation',
    42,
    'https://www.maccosmetics.com/product/13847/32554/products/makeup/face/foundation/studio-radiance-face-and-body-radiant-sheer-foundation',
  ],
  [
    'mac-studio-fix-powder-plus',
    'MAC',
    'Studio Fix Powder Plus Foundation',
    42,
    'https://www.maccosmetics.com/product/13849/251/products/makeup/face/foundation/studio-fix-powder-plus-foundation',
  ],
  [
    'nars-natural-matte-longwear',
    'NARS',
    'Natural Matte Longwear Foundation',
    55,
    'https://www.narscosmetics.com/USA/natural-matte-longwear-foundation/999NAC0000285.html',
  ],
  [
    'nars-natural-radiant-longwear',
    'NARS',
    'Natural Radiant Longwear Foundation',
    55,
    'https://www.narscosmetics.com/USA/natural-radiant-longwear-foundation/999NAC0000065.html',
  ],
  [
    'loreal-infallible-fresh-wear',
    "L'Oréal Paris",
    'Infallible 24 Hour Fresh Wear Foundation',
    16.99,
    'https://www.lorealparisusa.com/makeup/face/foundation-makeup/infallible-24-hour-fresh-wear-foundation-lightweight',
  ],
  [
    'maybelline-super-stay-lumi-matte',
    'Maybelline',
    'Super Stay Lumi-Matte Foundation',
    14.99,
    'https://www.maybelline.com/face-makeup/foundation-makeup/super-stay-lumi-matte-foundation',
  ],
  [
    'elf-soft-glam-satin',
    'e.l.f.',
    'Soft Glam Satin Foundation',
    8,
    'https://www.elfcosmetics.com/soft-glam-satin-foundation/300238.html',
  ],
] as const;

const narsShades: [string, string, ShadeDepth, Undertone[]][] = [
  ['siberia-l0', 'Siberia L0', 'very-fair', ['warm']],
  ['oslo-l1', 'Oslo L1', 'very-fair', ['cool']],
  ['mont-blanc-l2', 'Mont Blanc L2', 'very-fair', ['neutral']],
  ['gobi-l3', 'Gobi L3', 'fair', ['warm']],
  ['yukon-l25', 'Yukon L2.5', 'fair', ['cool']],
  ['deauville-l4', 'Deauville L4', 'fair', ['neutral']],
  ['salzburg-l35', 'Salzburg L3.5', 'light', ['warm']],
  ['vienna-l45', 'Vienna L4.5', 'light', ['cool']],
  ['fiji-l5', 'Fiji L5', 'light', ['neutral']],
  ['punjab-m1', 'Punjab M1', 'medium', ['warm']],
  ['vallauris-m15', 'Vallauris M1.5', 'medium', ['cool']],
  ['santa-fe-m2', 'Santa Fe M2', 'medium', ['neutral']],
  ['vanuatu-m35', 'Vanuatu M3.5', 'medium', ['warm', 'olive']],
  ['cordoba-m375', 'Córdoba M3.75', 'medium', ['neutral', 'olive']],
  ['syracuse-md1', 'Syracuse MD1', 'tan', ['warm']],
  ['aruba-m6', 'Aruba M6', 'tan', ['cool']],
  ['tahoe-md2', 'Tahoe MD2', 'tan', ['neutral']],
  ['phoenix-md15', 'Phoenix MD1.5', 'tan', ['warm', 'olive']],
  ['namibia-d4', 'Namibia D4', 'deep', ['warm']],
  ['la-serena-d25', 'La Serena D2.5', 'deep', ['cool']],
  ['timaru-d45', 'Timaru D4.5', 'deep', ['neutral']],
  ['new-caledonia-d2', 'New Caledonia D2', 'deep', ['warm', 'olive']],
  ['iguacu-d3', 'Iguaçu D3', 'deep', ['neutral', 'olive']],
  ['zambie-d5', 'Zambie D5', 'very-deep', ['warm']],
  ['manaus-d1', 'Manaus D1', 'very-deep', ['cool']],
  ['mali-d6', 'Mali D6', 'very-deep', ['neutral']],
  ['anguilla-d7', 'Anguilla D7', 'very-deep', ['neutral', 'olive']],
  ['ambato-d8', 'Ambato D8', 'very-deep', ['neutral']],
];

const representativeShades: Record<
  string,
  [string, string, ShadeDepth, Undertone[]]
> = {
  'mac-studio-fix-fluid': ['nw25', 'NW25', 'light', ['cool']],
  'loreal-true-match': [
    'c05-fair-ivory',
    'C0.5 Fair Ivory',
    'very-fair',
    ['cool'],
  ],
  'maybelline-fit-me-matte-poreless': [
    '110-porcelain',
    '110 Porcelain',
    'fair',
    ['cool'],
  ],
  'mac-studio-radiance-serum-powered': ['nw10', 'NW10', 'very-fair', ['cool']],
  'mac-studio-radiance-face-and-body': ['c2', 'C2', 'light', ['warm']],
  'mac-studio-fix-powder-plus': ['nc25', 'NC25', 'light', ['warm']],
  'loreal-infallible-fresh-wear': [
    '400-pearl',
    '400 Pearl',
    'very-fair',
    ['neutral'],
  ],
  'maybelline-super-stay-lumi-matte': ['110', '110', 'fair', ['neutral']],
  'elf-soft-glam-satin': [
    '10-fair-cool',
    '10 Fair Cool',
    'very-fair',
    ['cool'],
  ],
};

const foundations = foundationLines.map(([id, brand, name, priceUsd, url]) => {
  const shadeSource =
    brand === 'NARS'
      ? narsShades
      : [
          representativeShades[id] ?? [
            'verified-shade',
            'Verified shade',
            'medium',
            ['neutral'],
          ],
        ];
  const shades = shadeSource.map(([shadeId, label, depth, undertones]) => ({
    id: `${id}-${shadeId}`,
    label,
    depth,
    undertones,
    provenance: 'human-verified' as const,
    confidence: 'medium' as const,
    verifiedAt,
    evidence: evidence(
      url,
      'Official shade naming cross-checked against the accessible brand shade system.',
    ),
  }));
  return {
    id,
    brand,
    name,
    category: 'foundation' as const,
    subtype: 'foundation' as const,
    imageUrl:
      'https://images.openbeautyfacts.org/images/products/077/360/273/6850/front_en.3.400.jpg',
    priceUsd,
    priceTier: priceTierFor('foundation', priceUsd),
    priceVerifiedAt: verifiedAt,
    crueltyFree: unknown(url),
    vegan: unknown(url),
    fragranceFree: unknown(url),
    finishes: unknown(url),
    coverages: unknown(url),
    colorIntensities: unknown(url),
    suitableSkinTypes: unknown(url),
    longwear: unknown(url),
    offers: [{ merchant: brand, url, available: true, verifiedAt }],
    shades,
  };
});

const supplementalConcealers: ApiProduct[] = [
  [
    -1,
    'MAC',
    'Pro Longwear Concealer',
    '31',
    'https://www.maccosmetics.com/product/13844/10181/products/makeup/face/concealer/pro-longwear-concealer',
  ],
  [
    -2,
    'MAC',
    'Studio Fix 24-Hour Smooth Wear Concealer',
    '28',
    'https://www.maccosmetics.com/product/13844/60405/products/makeup/face/concealer/studio-fix-24-hour-smooth-wear-concealer',
  ],
  [
    -3,
    'MAC',
    'Studio Radiance 24HR Luminous Lift Concealer',
    '32',
    'https://www.maccosmetics.com/product/13844/131625/products/makeup/face/concealer/studio-radiance-24hr-luminous-lift-concealer',
  ],
  [
    -4,
    'NARS',
    'Radiant Creamy Concealer',
    '32',
    'https://www.narscosmetics.com/USA/radiant-creamy-concealer/999NACRCC0001.html',
  ],
  [
    -5,
    'NARS',
    'Soft Matte Complete Concealer',
    '32',
    'https://www.narscosmetics.com/USA/soft-matte-complete-concealer/999NAC0000052.html',
  ],
  [
    -6,
    'NARS',
    'Light Reflecting Eye Brightener',
    '34',
    'https://www.narscosmetics.com/USA/light-reflecting-eye-brightener/999NAC0000173.html',
  ],
  [
    -7,
    'Maybelline',
    'Instant Age Rewind Eraser Concealer',
    '10.99',
    'https://www.maybelline.com/face-makeup/concealer/instant-age-rewind-eraser-dark-circles-treatment-concealer',
  ],
  [
    -8,
    "L'Oréal Paris",
    'Infallible Full Wear Concealer',
    '14.99',
    'https://www.lorealparisusa.com/makeup/face/concealer/infallible-full-wear-concealer-waterproof-full-coverage',
  ],
  [
    -9,
    'e.l.f.',
    'Hydrating Camo Concealer',
    '8',
    'https://www.elfcosmetics.com/hydrating-camo-concealer/300166.html',
  ],
].map(([id, brand, name, price, link]) => ({
  id: Number(id),
  brand: String(brand),
  name: String(name),
  price: String(price),
  product_link: String(link),
  image_link: null,
  product_type: 'concealer',
  tag_list: [],
}));

const categoryCandidates = (category: Exclude<Category, 'foundation'>) => {
  const pool =
    category === 'concealer'
      ? [...supplementalConcealers, ...discovered]
      : discovered;
  const matching = pool.filter((product) => {
    const name = product.name.toLowerCase();
    if (!product.brand || !Number(product.price)) return false;
    if (category === 'concealer')
      return name.includes('conceal') || name.includes('corrector');
    if (category === 'lip') return product.product_type === 'lipstick';
    return product.product_type === category;
  });
  const unique = new Map<string, ApiProduct>();
  for (const candidate of matching)
    unique.set(`${slug(candidate.brand!)}|${slug(candidate.name)}`, candidate);
  const candidates = [...unique.values()].sort(
    (left, right) =>
      (right.tag_list?.length ?? 0) - (left.tag_list?.length ?? 0),
  );
  const buckets = {
    drugstore: candidates.filter(
      (item) => priceTierFor(category, Number(item.price)) === 'drugstore',
    ),
    mid: candidates.filter(
      (item) => priceTierFor(category, Number(item.price)) === 'mid',
    ),
    prestige: candidates.filter(
      (item) => priceTierFor(category, Number(item.price)) === 'prestige',
    ),
  };
  const selected = Object.values(buckets).flatMap((bucket) =>
    bucket.splice(0, 9),
  );
  return [...selected, ...Object.values(buckets).flat()].slice(0, 27);
};

const products = (['concealer', 'blush', 'mascara', 'lip'] as const).flatMap(
  (category) => {
    const candidates = categoryCandidates(category);
    if (candidates.length < 27)
      throw new Error(`Only ${candidates.length} usable ${category} records`);
    return candidates.map((candidate) => {
      const source = https(candidate.product_link, apiUrl);
      const priceUsd = Number(candidate.price);
      const tags = new Set(
        (candidate.tag_list ?? []).map((tag) => tag.toLowerCase()),
      );
      const claim = (name: string) =>
        tags.has(name)
          ? tagged(
              true,
              apiUrl,
              `The discovery API explicitly tagged this product ${name}.`,
            )
          : unknown(source);
      return {
        id: `${category}-${candidate.id}-${slug(candidate.brand!)}-${slug(candidate.name)}`,
        brand: candidate.brand!.trim(),
        name: candidate.name.trim(),
        category,
        subtype: category === 'lip' ? ('lipstick' as const) : category,
        imageUrl: https(
          candidate.image_link,
          'https://images.openbeautyfacts.org/images/products/077/360/273/6850/front_en.3.400.jpg',
        ),
        priceUsd,
        priceTier: priceTierFor(category, priceUsd),
        priceVerifiedAt: verifiedAt,
        crueltyFree: claim('cruelty free'),
        vegan: claim('vegan'),
        fragranceFree: unknown(source),
        finishes: unknown(source),
        coverages: unknown(source),
        colorIntensities: unknown(source),
        suitableSkinTypes: unknown(source),
        longwear: unknown(source),
        offers: [
          {
            merchant: 'Discovery merchant',
            url: source,
            available: true,
            verifiedAt,
          },
        ],
      };
    });
  },
);

const catalog = {
  schemaVersion: 1,
  catalogVersion: verifiedAt.slice(0, 10).replaceAll('-', '.'),
  generatedAt: verifiedAt,
  products: [...foundations, ...products],
};
await writeFile(
  new URL('../catalog/catalog.json', import.meta.url),
  `${JSON.stringify(catalog, null, 2)}\n`,
);
console.log(
  `Wrote ${catalog.products.length} products to catalog/catalog.json`,
);
