/*
 * Product type illustrations for Product Library cards (PR #33, Dec 10, 2026).
 *
 * The one place that decides which illustration a product record shows. Cards read it
 * through productTypeImageFor(); nothing is hard-coded per card.
 *
 * Files: shared/brand/illustrations/product-types/type-*.webp, the 63 Cuidance app product
 * type illustrations (ChatGPT illustrations by Alyssa, Nov 17, Week 12 Mobile Art Library
 * board). See shared/brand/illustrations/README.md for where they came from.
 *
 * These are illustrations of a product type, not photos of the product. Product photos stay
 * out until Team 03 decides how to handle image rights (CLAUDE.md, Product boundaries).
 *
 * How a record finds its image:
 * 1. productTypeByProduct, for a record whose product type is clearer than its category
 *    (for example an after-shave oil filed under Hair removal).
 * 2. productTypeByCategory, by the record's full category path.
 * 3. No match: the card keeps the current placeholder. productTypeUnmatched lists the sample
 *    records that have no clear match, with the closest candidate, for Team 03 to decide.
 */

// Only the illustrations the mapping uses. Add a file here (and its import in
// admin-web/app/_productLibrary/productTypeArt.ts) before mapping a record to it.
export type ProductTypeFile =
  | 'type-blush.webp'
  | 'type-body-butter.webp'
  | 'type-body-lotion.webp'
  | 'type-body-mist.webp'
  | 'type-body-oil.webp'
  | 'type-body-wash.webp'
  | 'type-concealer.webp'
  | 'type-essence.webp'
  | 'type-foundation.webp'
  | 'type-hair-color.webp'
  | 'type-hairspray.webp'
  | 'type-hand-cream.webp'
  | 'type-heat-protectant.webp'
  | 'type-leave-in.webp'
  | 'type-lip-balm-oil.webp'
  | 'type-moisturizer-jar.webp'
  | 'type-serum-dropper.webp'
  | 'type-setting-spray.webp'
  | 'type-shampoo.webp'
  | 'type-sunscreen.webp'
  | 'type-toner.webp';

// Alt text describes what the illustration shows, from the product type
export const productTypeAlt: Record<ProductTypeFile, string> = {
  'type-blush.webp': 'Illustration of an open blush compact',
  'type-body-butter.webp': 'Illustration of an open jar of body butter',
  'type-body-lotion.webp': 'Illustration of a body lotion pump bottle',
  'type-body-mist.webp': 'Illustration of a body mist spray bottle',
  'type-body-oil.webp': 'Illustration of a body oil bottle',
  'type-body-wash.webp': 'Illustration of a body wash pump bottle',
  'type-concealer.webp': 'Illustration of a concealer tube with a wand applicator',
  'type-essence.webp': 'Illustration of an essence bottle',
  'type-foundation.webp': 'Illustration of a foundation bottle with shade swatches',
  'type-hair-color.webp': 'Illustration of a hair color box with a mixing bowl and brush',
  'type-hairspray.webp': 'Illustration of a hair spray can',
  'type-hand-cream.webp': 'Illustration of a hand cream tube',
  'type-heat-protectant.webp': 'Illustration of a heat protectant spray bottle',
  'type-leave-in.webp': 'Illustration of a leave-in hair treatment spray bottle',
  'type-lip-balm-oil.webp': 'Illustration of a lip balm and a lip oil',
  'type-moisturizer-jar.webp': 'Illustration of a moisturizer jar',
  'type-serum-dropper.webp': 'Illustration of a serum bottle with a dropper',
  'type-setting-spray.webp': 'Illustration of a setting spray bottle',
  'type-shampoo.webp': 'Illustration of a shampoo pump bottle',
  'type-sunscreen.webp': 'Illustration of a sunscreen tube',
  'type-toner.webp': 'Illustration of a toner bottle',
};

// Category path (product-categories.ts) to illustration
export const productTypeByCategory: Record<string, ProductTypeFile> = {
  'makeup/face/foundation': 'type-foundation.webp',
  'makeup/face/concealer': 'type-concealer.webp',
  'makeup/face/blush': 'type-blush.webp',
  'makeup/face/setting': 'type-setting-spray.webp',
  'makeup/lips/oil': 'type-lip-balm-oil.webp',
  'skin/sun/sunscreen': 'type-sunscreen.webp',
  'skin/moisturizers/face-moisturizer': 'type-moisturizer-jar.webp',
  'skin/moisturizers/mists-essences': 'type-essence.webp',
  'skin/cleansers/toner': 'type-toner.webp',
  'hair/wash/shampoo': 'type-shampoo.webp',
  'hair/treatment/leave-in': 'type-leave-in.webp',
  'hair/treatment/oils-serums': 'type-serum-dropper.webp',
  'hair/styling/heat-protectant': 'type-heat-protectant.webp',
  'hair/color/color-bleach': 'type-hair-color.webp',
  'fragrance/mists': 'type-body-mist.webp',
  'body/bath/body-wash': 'type-body-wash.webp',
  'body/moisturizers/body-butters': 'type-body-butter.webp',
  'body/moisturizers/lotions': 'type-body-lotion.webp',
  'body/moisturizers/serums-oils': 'type-body-oil.webp',
  'body/hand-foot/hand-foot-cream': 'type-hand-cream.webp',
};

// Records whose product type is clearer than their category (the category alone has no
// single matching illustration)
export const productTypeByProduct: Record<string, ProductTypeFile> = {
  // Hair > Styling > Volume covers mousse, powder and sprays; this one is a spray
  'living-proof-full-dry-volume-spray': 'type-hairspray.webp',
  // Hair > Treatment > Thinning hair; this one is a dropper serum
  'ordinary-multi-peptide-hair-serum': 'type-serum-dropper.webp',
  // Body > Personal care > Hair removal; this one is an after-shave oil, not a razor
  'truly-soft-serve-after-shave-oil': 'type-body-oil.webp',
};

// Sample records with no clear match: they keep the placeholder until Team 03 decides
export const productTypeUnmatched: { id: string; category: string; closest: string }[] = [
  { id: 'milk-quick-sculpt-contour', category: 'makeup/face/contour', closest: 'type-bronzer.webp (a compact; Bronzer is a separate category from Contour)' },
  { id: 'topicals-faded-eye-masks', category: 'skin/eyes/eye-masks', closest: 'type-sheet-mask.webp (a full-face sheet mask, not under-eye patches)' },
];

export function productTypeImageFor(record: { id: string; category: string }): { file: ProductTypeFile; alt: string } | null {
  const file = productTypeByProduct[record.id] ?? productTypeByCategory[record.category];
  return file ? { file, alt: productTypeAlt[file] } : null;
}
