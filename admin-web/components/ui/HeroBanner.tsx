import type { CSSProperties, ReactNode } from 'react';
import styles from './HeroBanner.module.css';

type StaticImage = { src: string; width: number; height: number };

type HeroBannerProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  // Decorative cut-paper image from shared/brand/heroes/ (always alt="")
  image: StaticImage;
  // Optional wider image for screens 1280 px and up
  wideImage?: StaticImage;
  // Optional banner proportions when the artwork is taller than the banner (Visual
  // Package 01). The artwork fills the banner (object-fit: cover) and is cropped on
  // screen only, toward `focus`; the file itself is never cropped.
  frame?: { width: number; height: number };
  focus?: string;
  // Optional (Dashboard and Content, Dec 1, 2026): on screens 1024 px and up the whole
  // artwork stays at its own proportions, anchored to the bottom right, never cropped or
  // stretched. The rest of the banner is filled with the artwork's own plain paper area.
  // `artStart` is where the artwork's objects begin (share of the image width), so the
  // text panel always ends before them; `maxArtHeight` optionally caps the artwork height.
  // `paper` (optional): a strip of the artwork's own plain paper, mirrored, that continues the
  // paper grain and tone seamlessly to the left of the artwork.
  anchorArt?: { artStart: number; maxArtHeight?: string; paper?: StaticImage };
  actions?: ReactNode;
  // h1 by default: the banner is the page's main heading
  headingLevel?: 1 | 2;
};

// Visual Package 01 banners (Review Tasks, Metrics, Email): the 2:1 artwork is shown in a
// 5:2 banner, cropped on screen slightly below center so every object stays in view.
export const packageHeroFrame = { frame: { width: 5, height: 2 }, focus: 'right 70%' };

// Page hero banner (approved prototype). The image fills the banner; the text sits on a
// solid Warm Care panel on the left so it never depends on the photo for contrast.
// The artwork is unchanged; only its cropping, position and responsive behavior are set here.
export function HeroBanner({ title, description, eyebrow, image, wideImage, frame, focus, anchorArt, actions, headingLevel = 1 }: HeroBannerProps) {
  const Heading = headingLevel === 1 ? 'h1' : 'h2';
  // Phase 3: the banner keeps the artwork's own proportions, so it is never squashed and
  // the illustration is not cropped at the sides (the text sits over the plain paper area).
  const box = frame ?? image;
  const wide = frame ?? wideImage ?? image;
  const ratio = {
    '--hero-ratio': `${box.width} / ${box.height}`,
    '--hero-w': box.width,
    '--hero-h': box.height,
    '--hero-w-wide': wide.width,
    '--hero-h-wide': wide.height,
    ...(focus ? { '--hero-focus': focus } : {}),
    ...(anchorArt
      ? { '--hero-src': `url("${image.src}")`, '--hero-art-start': anchorArt.artStart, ...(anchorArt.maxArtHeight ? { '--hero-art-max': anchorArt.maxArtHeight } : {}), ...(anchorArt.paper ? { '--hero-paper': `url("${anchorArt.paper.src}")` } : {}) }
      : {}),
  } as CSSProperties;
  return (
    <section className={anchorArt ? `${styles.hero} ${styles.anchored}${anchorArt.paper ? ` ${styles.paper}` : ''}` : styles.hero} style={ratio}>
      <picture className={styles.art} aria-hidden="true">
        {wideImage && <source media="(min-width: 1280px)" srcSet={wideImage.src} width={wideImage.width} height={wideImage.height} />}
        <img src={image.src} width={image.width} height={image.height} alt="" className={styles.image} />
      </picture>
      <div className={styles.text}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <Heading className={styles.title}>{title}</Heading>
        {description && <p className={styles.description}>{description}</p>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </section>
  );
}
