// Product type illustrations used by Product Library cards (PR #33). Which record shows which
// file is decided in shared/content/product-type-images.ts; this file only loads the images.
// Typed by ProductTypeFile, so a mapped file without an import fails the type check.
import type { StaticImageData } from 'next/image';
import type { ProductTypeFile } from '../../../shared/content/product-type-images';
import blush from '../../../shared/brand/illustrations/product-types/type-blush.webp';
import bodyButter from '../../../shared/brand/illustrations/product-types/type-body-butter.webp';
import bodyLotion from '../../../shared/brand/illustrations/product-types/type-body-lotion.webp';
import bodyMist from '../../../shared/brand/illustrations/product-types/type-body-mist.webp';
import bodyOil from '../../../shared/brand/illustrations/product-types/type-body-oil.webp';
import bodyWash from '../../../shared/brand/illustrations/product-types/type-body-wash.webp';
import concealer from '../../../shared/brand/illustrations/product-types/type-concealer.webp';
import essence from '../../../shared/brand/illustrations/product-types/type-essence.webp';
import foundation from '../../../shared/brand/illustrations/product-types/type-foundation.webp';
import hairColor from '../../../shared/brand/illustrations/product-types/type-hair-color.webp';
import hairspray from '../../../shared/brand/illustrations/product-types/type-hairspray.webp';
import handCream from '../../../shared/brand/illustrations/product-types/type-hand-cream.webp';
import heatProtectant from '../../../shared/brand/illustrations/product-types/type-heat-protectant.webp';
import leaveIn from '../../../shared/brand/illustrations/product-types/type-leave-in.webp';
import lipBalmOil from '../../../shared/brand/illustrations/product-types/type-lip-balm-oil.webp';
import moisturizerJar from '../../../shared/brand/illustrations/product-types/type-moisturizer-jar.webp';
import serumDropper from '../../../shared/brand/illustrations/product-types/type-serum-dropper.webp';
import settingSpray from '../../../shared/brand/illustrations/product-types/type-setting-spray.webp';
import shampoo from '../../../shared/brand/illustrations/product-types/type-shampoo.webp';
import sunscreen from '../../../shared/brand/illustrations/product-types/type-sunscreen.webp';
import toner from '../../../shared/brand/illustrations/product-types/type-toner.webp';

export const productTypeArt: Record<ProductTypeFile, StaticImageData> = {
  'type-blush.webp': blush,
  'type-body-butter.webp': bodyButter,
  'type-body-lotion.webp': bodyLotion,
  'type-body-mist.webp': bodyMist,
  'type-body-oil.webp': bodyOil,
  'type-body-wash.webp': bodyWash,
  'type-concealer.webp': concealer,
  'type-essence.webp': essence,
  'type-foundation.webp': foundation,
  'type-hair-color.webp': hairColor,
  'type-hairspray.webp': hairspray,
  'type-hand-cream.webp': handCream,
  'type-heat-protectant.webp': heatProtectant,
  'type-leave-in.webp': leaveIn,
  'type-lip-balm-oil.webp': lipBalmOil,
  'type-moisturizer-jar.webp': moisturizerJar,
  'type-serum-dropper.webp': serumDropper,
  'type-setting-spray.webp': settingSpray,
  'type-shampoo.webp': shampoo,
  'type-sunscreen.webp': sunscreen,
  'type-toner.webp': toner,
};
