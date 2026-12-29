/**
 * Pure WhatsApp message/URL generation for a single order.
 * Nothing is sent automatically — callers must explicitly open the returned URL.
 */
import type { Lang } from '../i18n/strings'
import type { OrderDraft } from '../types/order'
import {
  getProductById,
  getWhatsAppNumber,
  getWizard,
} from './contentRepository'

export const ORDER_INTRO =
  "🌸 Hello! I found your flower shop through your website and would like to place an order.\n\nThis order was prepared using your website's order builder."

export const ORDER_CLOSING = 'Thank you!'

const labels = {
  fa: {
    typeProduct: 'نوع سفارش: محصول آماده',
    typeCustom: 'نوع سفارش: گل‌آرایی سفارشی',
    originalProduct: 'محصول اصلی',
    sampleNote: '(نمونهٔ طراحی سایت — جزئیات نهایی با فروشگاه هماهنگ شود)',
    modifications: 'تغییرات درخواستی روی محصول اصلی',
    flowers: 'گل‌ها و تعداد',
    wrapping: 'بسته‌بندی',
    decorations: 'تزئینات و لوازم',
    decorationsNote: 'توضیحات تزئینات',
    customerName: 'نام مشتری',
    mobile: 'شماره موبایل',
    deliveryMethod: 'نحوه تحویل',
    pickup: 'مراجعه حضوری',
    delivery: 'ارسال',
    address: 'نشانی مقصد',
    instructions: 'توضیحات اضافی',
    none: 'انتخاب نشده',
  },
  en: {
    typeProduct: 'Order type: Ready-made product',
    typeCustom: 'Order type: Custom arrangement',
    originalProduct: 'Original product',
    sampleNote: '(Website design sample — confirm final details with the shop)',
    modifications: 'Requested modifications to the original product',
    flowers: 'Selected flowers and quantities',
    wrapping: 'Wrapping',
    decorations: 'Decorations & accessories',
    decorationsNote: 'Decoration notes',
    customerName: 'Customer name',
    mobile: 'Mobile number',
    deliveryMethod: 'Delivery method',
    pickup: 'In-person visit',
    delivery: 'Delivery',
    address: 'Delivery address',
    instructions: 'Additional instructions',
    none: 'None selected',
  },
} as const

export function buildOrderMessage(draft: OrderDraft, lang: Lang): string {
  const l = labels[lang]
  const wizard = getWizard()
  const lines: string[] = [ORDER_INTRO, '']

  if (draft.kind === 'product') {
    const product = draft.productId ? getProductById(draft.productId) : undefined
    lines.push(l.typeProduct)
    lines.push(
      `${l.originalProduct}: ${product ? product.name[lang] : '—'}${product?.sample ? ` ${l.sampleNote}` : ''}`,
    )
    const changes = draft.customizationText?.trim()
    if (changes) {
      lines.push('')
      lines.push(`${l.modifications}:`)
      lines.push(changes)
    }
  } else if (draft.kind === 'custom') {
    const c = draft.custom
    lines.push(l.typeCustom)
    lines.push('')
    lines.push(`${l.flowers}:`)
    const chosen = wizard.flowers
      .map((f) => ({ f, qty: Math.max(0, Math.floor(c?.flowers[f.id] ?? 0)) }))
      .filter((x) => x.qty > 0)
    if (chosen.length) {
      for (const { f, qty } of chosen) lines.push(`- ${f.name[lang]} × ${qty}`)
    } else {
      lines.push(`- ${l.none}`)
    }

    const wrap = wizard.wrappings.find((w) => w.id === c?.wrappingId)
    lines.push('')
    lines.push(`${l.wrapping}: ${wrap ? wrap.name[lang] : l.none}`)

    const decorations = wizard.decorations.filter((d) =>
      c?.decorationIds.includes(d.id),
    )
    lines.push('')
    lines.push(`${l.decorations}:`)
    if (decorations.length) {
      for (const d of decorations) lines.push(`- ${d.name[lang]}`)
    } else {
      lines.push(`- ${l.none}`)
    }
    if (c?.decorationsNote?.trim()) {
      lines.push(`${l.decorationsNote}: ${c.decorationsNote.trim()}`)
    }
  }

  lines.push('')
  lines.push(`${l.customerName}: ${draft.customerName?.trim() || '—'}`)
  lines.push(`${l.mobile}: ${draft.mobileNumber?.trim() || '—'}`)
  lines.push(
    `${l.deliveryMethod}: ${draft.deliveryMethod === 'delivery' ? l.delivery : l.pickup}`,
  )

  if (draft.deliveryMethod === 'delivery' && draft.deliveryInfo?.trim()) {
    lines.push(`${l.address}: ${draft.deliveryInfo.trim()}`)
  }
  if (draft.additionalInstructions?.trim()) {
    lines.push(`${l.instructions}: ${draft.additionalInstructions.trim()}`)
  }

  lines.push('')
  lines.push(ORDER_CLOSING)
  return lines.join('\n')
}

/** Returns null when no WhatsApp number has been configured yet. */
export function getWhatsAppOrderUrl(draft: OrderDraft, lang: Lang): string | null {
  const number = getWhatsAppNumber()
  if (!number) return null
  return `https://wa.me/${number}?text=${encodeURIComponent(
    buildOrderMessage(draft, lang),
  )}`
}

/** Fallback when no direct shop Telegram URL is configured: opens Telegram's share dialog. */
export function getTelegramShareUrl(message: string): string {
  return `https://t.me/share/url?text=${encodeURIComponent(message)}`
}
