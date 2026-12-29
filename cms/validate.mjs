/**
 * Schema validation for local CMS content.
 * Pure functions — no filesystem access, so they can be reused/tested easily.
 */
export const DATA_FILES = ['categories', 'products', 'wizard', 'settings']

/** Public-facing image directories (relative to public/, as used in JSON). */
export const IMAGE_DIRS = {
  products: 'images/products',
  categories: 'images/categories',
  flowers: 'images/wizard/flowers',
  wrappings: 'images/wizard/wrappings',
  decorations: 'images/wizard/decorations',
}

/** Filesystem directories (relative to repo root) corresponding to IMAGE_DIRS. */
export const IMAGE_FS_DIRS = Object.fromEntries(
  Object.entries(IMAGE_DIRS).map(([key, dir]) => [key, `public/${dir}`]),
)

const IMAGE_EXT = /\.(webp|jpe?g|png)$/i
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const ID = /^[a-z0-9][a-z0-9_-]*$/i

const fail = (msg) => {
  throw new Error(msg)
}
const isObj = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v)
const isStr = (v) => typeof v === 'string' && v.trim().length > 0
const allowedKeys = (obj, keys, label) => {
  for (const k of Object.keys(obj)) {
    if (!keys.includes(k)) fail(`${label}: unexpected field "${k}"`)
  }
}

export function validateLocalized(v, label) {
  if (!isObj(v)) fail(`${label} must be an object with "fa" and "en"`)
  allowedKeys(v, ['fa', 'en'], label)
  if (!isStr(v.fa) || !isStr(v.en)) fail(`${label} needs non-empty fa and en strings`)
  return { fa: v.fa.trim(), en: v.en.trim() }
}

export function validateImagePath(v, dirKey, label) {
  if (!isStr(v)) fail(`${label}: image is required`)
  const rel = v.trim()
  if (!rel.startsWith(`./${IMAGE_DIRS[dirKey]}/`)) {
    fail(`${label}: image must be under ./${IMAGE_DIRS[dirKey]}/`)
  }
  if (rel.includes('..') || rel.includes('\\') || rel.includes('\0')) {
    fail(`${label}: invalid image path`)
  }
  if (!IMAGE_EXT.test(rel)) fail(`${label}: image must be .webp, .jpg, .jpeg or .png`)
  return rel
}

function validateIdSlug(item, label) {
  if (!isStr(item.id) || !ID.test(item.id)) fail(`${label}: invalid id`)
  if (!isStr(item.slug) || !SLUG.test(item.slug)) fail(`${label}: invalid slug`)
}

function unique(items, label) {
  const ids = new Set()
  const slugs = new Set()
  for (const item of items) {
    if (ids.has(item.id)) fail(`${label}: duplicate id "${item.id}"`)
    if (slugs.has(item.slug)) fail(`${label}: duplicate slug "${item.slug}"`)
    ids.add(item.id)
    slugs.add(item.slug)
  }
}

export function validateCategories(data) {
  if (!Array.isArray(data) || !data.length) fail('categories must be a non-empty array')
  return data.map((c, i) => {
    const label = `categories[${i}]`
    if (!isObj(c)) fail(`${label} must be an object`)
    allowedKeys(c, ['id', 'slug', 'name', 'description', 'image'], label)
    validateIdSlug(c, label)
    return {
      id: c.id,
      slug: c.slug,
      name: validateLocalized(c.name, `${label}.name`),
      description: validateLocalized(c.description, `${label}.description`),
      image: validateImagePath(c.image, 'categories', label),
    }
  })
}

export function validateProducts(data, categories) {
  if (!Array.isArray(data)) fail('products must be an array')
  const catIds = new Set(categories.map((c) => c.id))
  return data.map((p, i) => {
    const label = `products[${i}]`
    if (!isObj(p)) fail(`${label} must be an object`)
    allowedKeys(
      p,
      [
        'id',
        'slug',
        'categoryId',
        'name',
        'shortDescription',
        'description',
        'mainImage',
        'images',
        'tags',
        'customizationInstructions',
        'relatedProductIds',
        'sample',
      ],
      label,
    )
    validateIdSlug(p, label)
    if (!catIds.has(p.categoryId)) {
      fail(`${label}: unknown categoryId "${p.categoryId}"`)
    }
    if (!Array.isArray(p.images) || !p.images.length) {
      fail(`${label}: images must be a non-empty array`)
    }
    if (!Array.isArray(p.tags) || p.tags.some((t) => typeof t !== 'string')) {
      fail(`${label}: tags must be an array of strings`)
    }
    const out = {
      id: p.id,
      slug: p.slug,
      categoryId: p.categoryId,
      name: validateLocalized(p.name, `${label}.name`),
      shortDescription: validateLocalized(
        p.shortDescription,
        `${label}.shortDescription`,
      ),
      description: validateLocalized(p.description, `${label}.description`),
      mainImage: validateImagePath(p.mainImage, 'products', label),
      images: p.images.map((img, j) =>
        validateImagePath(img, 'products', `${label}.images[${j}]`),
      ),
      tags: p.tags.map((t) => t.trim()).filter(Boolean),
    }
    if (!out.images.includes(out.mainImage)) {
      fail(`${label}: mainImage must be included in images`)
    }
    if (p.customizationInstructions !== undefined) {
      out.customizationInstructions = validateLocalized(
        p.customizationInstructions,
        `${label}.customizationInstructions`,
      )
    }
    if (p.relatedProductIds !== undefined) {
      if (
        !Array.isArray(p.relatedProductIds) ||
        p.relatedProductIds.some((x) => typeof x !== 'string')
      ) {
        fail(`${label}: relatedProductIds must be an array of strings`)
      }
      out.relatedProductIds = p.relatedProductIds
    }
    if (p.sample !== undefined) {
      if (typeof p.sample !== 'boolean') fail(`${label}: sample must be boolean`)
      out.sample = p.sample
    }
    return out
  })
}

function validateWizardList(list, dirKey, label) {
  if (!Array.isArray(list)) fail(`${label} must be an array`)
  return list.map((item, i) => {
    const itemLabel = `${label}[${i}]`
    if (!isObj(item)) fail(`${itemLabel} must be an object`)
    allowedKeys(item, ['id', 'slug', 'name', 'description', 'image', 'sample'], itemLabel)
    validateIdSlug(item, itemLabel)
    const out = {
      id: item.id,
      slug: item.slug,
      name: validateLocalized(item.name, `${itemLabel}.name`),
      description: validateLocalized(item.description, `${itemLabel}.description`),
      image: validateImagePath(item.image, dirKey, itemLabel),
    }
    if (item.sample !== undefined) {
      if (typeof item.sample !== 'boolean') fail(`${itemLabel}: sample must be boolean`)
      out.sample = item.sample
    }
    return out
  })
}

export function validateWizard(data) {
  if (!isObj(data)) fail('wizard must be an object')
  allowedKeys(data, ['flowers', 'wrappings', 'decorations'], 'wizard')
  const flowers = validateWizardList(data.flowers, 'flowers', 'wizard.flowers')
  const wrappings = validateWizardList(data.wrappings, 'wrappings', 'wizard.wrappings')
  const decorations = validateWizardList(
    data.decorations,
    'decorations',
    'wizard.decorations',
  )
  unique(flowers, 'wizard.flowers')
  unique(wrappings, 'wizard.wrappings')
  unique(decorations, 'wizard.decorations')
  return { flowers, wrappings, decorations }
}

export function validateSettings(data) {
  if (!isObj(data)) fail('settings must be an object')
  allowedKeys(data, ['whatsappNumber', 'storeName', 'instagramUrl', 'telegramUrl', 'mapsUrl'], 'settings')
  if (typeof data.whatsappNumber !== 'string') {
    fail('settings.whatsappNumber must be a string')
  }
  const digits = data.whatsappNumber.replace(/\D/g, '')
  if (digits && (digits.length < 8 || digits.length > 15)) {
    fail('settings.whatsappNumber must be empty or 8–15 digits')
  }
  for (const key of ['instagramUrl', 'mapsUrl']) {
    if (!isStr(data[key]) || !/^https?:\/\//.test(data[key])) {
      fail(`settings.${key} must be an http(s) URL`)
    }
  }
  if (data.telegramUrl !== undefined) {
    if (typeof data.telegramUrl !== 'string') {
      fail('settings.telegramUrl must be a string')
    }
    if (data.telegramUrl.trim() && !/^https?:\/\//.test(data.telegramUrl.trim())) {
      fail('settings.telegramUrl must be empty or an http(s) URL')
    }
  }
  return {
    whatsappNumber: digits,
    storeName: validateLocalized(data.storeName, 'settings.storeName'),
    instagramUrl: data.instagramUrl.trim(),
    telegramUrl: (data.telegramUrl ?? '').trim(),
    mapsUrl: data.mapsUrl.trim(),
  }
}

/** Validate an entire dataset (used before any save). */
export function validateDataset(data) {
  const categories = validateCategories(data.categories)
  const products = validateProducts(data.products, categories)
  unique(categories, 'categories')
  unique(products, 'products')
  const wizard = validateWizard(data.wizard)
  const settings = validateSettings(data.settings)
  return { categories, products, wizard, settings }
}

export function validateSingleFile(name, value, allData) {
  switch (name) {
    case 'categories':
      return validateCategories(value)
    case 'products':
      return validateProducts(value, allData.categories)
    case 'wizard':
      return validateWizard(value)
    case 'settings':
      return validateSettings(value)
    default:
      fail(`Unsupported data file "${name}"`)
  }
}
