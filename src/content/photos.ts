/**
 * Photos of گلفروشی آرامیس (Aramis Flower Shop).
 * Hero background: decorative dark-floral image from Wikimedia Commons (CC0).
 * Everything else: the shop's own Instagram reels
 * (https://www.instagram.com/gole.aramis.ard/) — high-resolution frames
 * extracted from the reel videos (owner directed Instagram-first sourcing,
 * Dec 2026). See `public/photos/CREDITS.md`.
 * The previous temporary placeholder photos are archived in `assets-src/temp-photos/`.
 */

import type { Localized } from './site'

export interface Photo {
  src: string
  alt: Localized
  caption: Localized
  aspect?: 'portrait' | 'square' | 'landscape'
}

const shopAlt: Localized = {
  fa: 'گلفروشی آرامیس',
  en: 'Aramis Flower Shop',
}

export const photos = {
  hero: {
    src: './photos/store/hero-floral.webp',
    alt: {
      fa: 'پس‌زمینهٔ گل‌های تیره و مرموز',
      en: 'Dark moody flowers background',
    },
    caption: { fa: 'گلفروشی آرامیس', en: 'Aramis Flower Shop' },
  },
  about: {
    src: './photos/store/about-hamper.webp',
    alt: {
      fa: 'سبد گل و هدیه از گلفروشی آرامیس',
      en: 'Flower hamper by Aramis Flower Shop',
    },
    caption: { fa: 'دسته‌گل و هدیه', en: 'Bouquet & hamper' },
  },
  gallery: [
    ...Array.from({ length: 15 }, (_, i) => {
      const n = String(i + 1).padStart(2, '0')
      return {
        src: `./photos/store/gallery-${n}.webp`,
        alt: { fa: 'عکس از گلفروشی آرامیس', en: 'Photo from Aramis Flower Shop' },
        caption: { fa: 'گلفروشی آرامیس', en: 'Aramis Flower Shop' },
        aspect: 'portrait',
      } satisfies Photo
    }),
    {
      src: './photos/store/gallery-16.webp',
      alt: shopAlt,
      caption: { fa: 'گلفروشی آرامیس', en: 'Aramis Flower Shop' },
      aspect: 'landscape',
    },
    {
      src: './photos/store/gallery-17.webp',
      alt: {
        fa: 'میوه‌آرایی گلفروشی آرامیس',
        en: 'Fruit arrangement by Aramis Flower Shop',
      },
      caption: { fa: 'میوه‌آرایی', en: 'Fruit arrangement' },
      aspect: 'portrait',
    },
  ] satisfies Photo[],
} as const
