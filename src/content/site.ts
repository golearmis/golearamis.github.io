/**
 * Single source of truth for store facts.
 * Confirmed from the owner's Google Maps place link and Instagram profile,
 * plus the owner's branch details (Vali branch, phone, slogans).
 * Unconfirmed fields are intentionally `null` — never render guessed details.
 * See CONTENT.md before editing.
 */

export type Localized = { fa: string; en: string }

export interface offering {
  id: string
  title: Localized
  description: Localized
  icon: 'bouquet' | 'box' | 'ceremony' | 'plant'
}

export const site = {
  name: {
    fa: 'گلفروشی آرامیس',
    en: 'Aramis Flower Shop',
  } satisfies Localized,

  shortName: {
    fa: 'آرامیس',
    en: 'Aramis',
  } satisfies Localized,

  branch: {
    fa: 'گل آرامیس/شعبه والی',
    en: 'Aramis Flowers / Vali Branch',
  } satisfies Localized,

  tagline: {
    fa: 'از دل گل‌ها، عشق هدیه بده',
    en: 'Give love from the heart of flowers',
  } satisfies Localized,

  slogan: {
    fa: '💐از دل گل‌ها، عشق هدیه بده',
    en: '💐 Give love from the heart of flowers',
  } satisfies Localized,

  promises: [
    { fa: '🌸 ارسال فوری در اردبیل', en: '🌸 Fast delivery in Ardabil' },
    {
      fa: '💬 ثبت سفارش فقط با یک پیام یا تماس',
      en: '💬 Order with just one message or call',
    },
  ] satisfies Localized[],

  description: {
    fa: 'گل آرامیس/شعبه والی در اردبیل، جایی برای انتخاب دسته گل، باکس گل، رز جاویدان، بونسای و گل‌آرایی برای لحظه‌های مهم شماست. ارسال فوری در اردبیل و ثبت سفارش فقط با یک پیام یا تماس.',
    en: 'Aramis Flowers / Vali Branch in Ardabil is a place to choose bouquets, flower boxes, preserved roses, bonsai, and floral arrangements for life’s special moments. Fast delivery in Ardabil, and ordering with just one message or call.',
  } satisfies Localized,

  city: {
    fa: 'اردبیل',
    en: 'Ardabil',
  } satisfies Localized,

  address: {
    fa: '📍 اردبیل | خیابان والی',
    en: '📍 Ardabil | Vali Street',
  } satisfies Localized,

  addressNote: {
    fa: 'شعبه والی — ارسال فوری در اردبیل',
    en: 'Vali branch — fast delivery in Ardabil',
  } satisfies Localized,

  mapsUrl: 'https://maps.app.goo.gl/SgHmWy28WjLvByEb7',
  mapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(
    'گلفروشی آرامیس، اردبیل، خیابان والی',
  )}&z=16&output=embed`,

  instagram: {
    url: 'https://www.instagram.com/gole.aramis.ard',
    handle: '@gole.aramis.ard',
  },

  // Display name for the owner-provided phone; the number itself lives in
  // src/data/settings.json (whatsappNumber) and is shared by phone/WhatsApp links.
  contactPerson: {
    fa: 'امیری',
    en: 'Amiri',
  } satisfies Localized,

  // Unconfirmed — keep null until the owner provides tested values.
  // The WhatsApp ordering number is centralized in src/data/settings.json.
  phone: null as string | null,
  whatsapp: null as string | null,
  telegram: null as string | null,
  rubika: null as string | null,
  hours: {
    fa: 'همه‌روزه از ۹ صبح تا ۱۰ شب',
    en: 'Open daily, 9 AM – 10 PM',
  } as Localized | null,

  contactNote: {
    fa: 'ثبت سفارش فقط با یک پیام یا تماس',
    en: 'Order with just one message or call',
  } satisfies Localized,

  photoDisclaimer: {
    fa: 'عکس‌های این بخش، عکس‌های واقعی گلفروشی آرامیس هستند.',
    en: 'The photos in this section are real photos of Aramis Flower Shop.',
  } satisfies Localized,

  offerings: [
    {
      id: 'bouquets',
      title: { fa: 'دسته گل', en: 'Bouquets' },
      description: {
        fa: 'دسته گل‌های تازه برای تولد، دیدار و هدیه',
        en: 'Fresh hand-tied bouquets for birthdays, visits, and gifts',
      },
      icon: 'bouquet',
    },
    {
      id: 'boxes',
      title: { fa: 'باکس گل', en: 'Flower Boxes' },
      description: {
        fa: 'گل‌آرایی‌های جعبه‌ای شیک و آمادهٔ هدیه',
        en: 'Stylish boxed arrangements, ready to give',
      },
      icon: 'box',
    },
    {
      id: 'events',
      title: { fa: 'گل‌آرایی مراسم', en: 'Event Flowers' },
      description: {
        fa: 'گل‌آرایی عروسی و مناسبت‌های خاص',
        en: 'Floral styling for weddings and special occasions',
      },
      icon: 'ceremony',
    },
    {
      id: 'preserved',
      title: { fa: 'رز جاویدان و بونسای', en: 'Preserved Roses & Bonsai' },
      description: {
        fa: 'رز جاویدان و بونسای برای هدیه و تزئین خانه',
        en: 'Preserved roses and bonsai for gifts and home décor',
      },
      icon: 'plant',
    },
  ] satisfies offering[],
}
