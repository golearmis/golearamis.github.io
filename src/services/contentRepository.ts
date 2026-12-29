/**
 * Data-access facade for all catalog, wizard, and settings content.
 *
 * The UI talks only to this module. Today it reads the human-readable JSON files
 * in `src/data/` (bundled by Vite, so relative GitHub Pages paths always work).
 * A future migration to a remote API or database only needs to change this file.
 */
import categoriesJson from '../data/categories.json'
import productsJson from '../data/products.json'
import settingsJson from '../data/settings.json'
import wizardJson from '../data/wizard.json'
import type {
  CatalogData,
  Category,
  Product,
  StoreSettings,
  WizardData,
} from '../types/catalog'

const data: CatalogData = {
  categories: categoriesJson as Category[],
  products: productsJson as Product[],
  wizard: wizardJson as WizardData,
  settings: settingsJson as StoreSettings,
}

export function getCatalog(): CatalogData {
  return data
}

export function getCategories(): Category[] {
  return data.categories
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return data.categories.find((c) => c.slug === slug)
}

export function getCategoryById(id: string): Category | undefined {
  return data.categories.find((c) => c.id === id)
}

export function getProducts(): Product[] {
  return data.products
}

export function getProductBySlug(slug: string): Product | undefined {
  return data.products.find((p) => p.slug === slug)
}

export function getProductById(id: string): Product | undefined {
  return data.products.find((p) => p.id === id)
}

export function getRelatedProducts(product: Product): Product[] {
  const ids = product.relatedProductIds ?? []
  const related = ids
    .map((id) => getProductById(id))
    .filter((p): p is Product => p !== undefined && p.id !== product.id)
  if (related.length) return related
  return data.products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4)
}

export function getWizard(): WizardData {
  return data.wizard
}

export function getSettings(): StoreSettings {
  return data.settings
}

/** Digits-only international WhatsApp number, centralized in settings.json. */
export function getWhatsAppNumber(): string {
  return data.settings.whatsappNumber.replace(/\D/g, '')
}

/** Local Iranian display format (09906047480) derived from the single central number. */
export function getLocalPhone(): string {
  const digits = getWhatsAppNumber()
  return digits.length >= 10 ? `0${digits.slice(-10)}` : digits
}

export function getWhatsAppDirectUrl(): string | null {
  const number = getWhatsAppNumber()
  return number ? `https://wa.me/${number}` : null
}

export function getTelegramUrl(): string {
  return (data.settings.telegramUrl ?? '').trim()
}
