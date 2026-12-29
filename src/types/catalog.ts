/** Shared TypeScript types for the JSON files in `src/data/`. */

export interface LocalizedText {
  fa: string
  en: string
}

export interface Category {
  id: string
  slug: string
  name: LocalizedText
  description: LocalizedText
  /** Relative path from the site root, e.g. `./images/categories/category_x.webp`. */
  image: string
}

export interface Product {
  id: string
  slug: string
  categoryId: string
  name: LocalizedText
  shortDescription: LocalizedText
  description: LocalizedText
  mainImage: string
  images: string[]
  tags: string[]
  customizationInstructions?: LocalizedText
  relatedProductIds?: string[]
  /** True for design-stage samples that the owner should replace with real products. */
  sample?: boolean
}

export interface WizardOption {
  id: string
  slug: string
  name: LocalizedText
  description: LocalizedText
  image: string
  sample?: boolean
}

export interface WizardData {
  flowers: WizardOption[]
  wrappings: WizardOption[]
  decorations: WizardOption[]
}

export interface StoreSettings {
  /** Digits-only international WhatsApp number, e.g. "989XXXXXXXXX". */
  whatsappNumber: string
  storeName: LocalizedText
  instagramUrl: string
  /** Optional shop Telegram link; empty falls back to Telegram's share dialog. */
  telegramUrl?: string
  mapsUrl: string
}

export interface CatalogData {
  categories: Category[]
  products: Product[]
  wizard: WizardData
  settings: StoreSettings
}
