/** Single-order draft: either a ready-made product or a custom arrangement. No cart. */

export type DeliveryMethod = 'pickup' | 'delivery'

export interface CustomSelection {
  /** flowerId -> quantity (0/absent means not selected). No min/max limits. */
  flowers: Record<string, number>
  wrappingId: string | null
  decorationIds: string[]
  decorationsNote: string
}

export interface OrderDraft {
  kind: 'product' | 'custom' | null
  /** Set when kind === 'product'. */
  productId?: string
  /** Free-text requested modifications to an existing product. */
  customizationText?: string
  /** Set when kind === 'custom'. */
  custom?: CustomSelection
  customerName?: string
  deliveryMethod: DeliveryMethod
  /** Iranian mobile number (11 digits starting with 09). Required to send an order. */
  mobileNumber: string
  /** Destination address, required when deliveryMethod === 'delivery'. */
  deliveryInfo?: string
  additionalInstructions?: string
}

export const emptyCustomSelection = (): CustomSelection => ({
  flowers: {},
  wrappingId: null,
  decorationIds: [],
  decorationsNote: '',
})

export const emptyOrderDraft = (): OrderDraft => ({
  kind: null,
  custom: emptyCustomSelection(),
  customerName: '',
  deliveryMethod: 'pickup',
  mobileNumber: '',
  deliveryInfo: '',
  additionalInstructions: '',
})
