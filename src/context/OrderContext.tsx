import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import {
  emptyCustomSelection,
  emptyOrderDraft,
  type CustomSelection,
  type OrderDraft,
} from '../types/order'

const STORAGE_KEY = 'aramis-order-draft'

function loadDraft(): OrderDraft {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyOrderDraft()
    const parsed = JSON.parse(raw) as Partial<OrderDraft>
    return {
      ...emptyOrderDraft(),
      ...parsed,
      deliveryMethod:
        parsed.deliveryMethod === 'delivery' ? 'delivery' : 'pickup',
      mobileNumber:
        typeof parsed.mobileNumber === 'string' ? parsed.mobileNumber : '',
      custom: { ...emptyCustomSelection(), ...(parsed.custom ?? {}) },
    }
  } catch {
    return emptyOrderDraft()
  }
}

interface OrderContextValue {
  draft: OrderDraft
  setDraft: (updater: (prev: OrderDraft) => OrderDraft) => void
  startProductOrder: (productId: string) => void
  setCustomizationText: (text: string) => void
  setCustom: (updater: (prev: CustomSelection) => CustomSelection) => void
  startCustomOrder: () => void
  clear: () => void
}

const OrderContext = createContext<OrderContextValue | null>(null)

export function OrderProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<OrderDraft>(loadDraft)

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
    } catch {
      // sessionStorage disabled — in-memory draft still works.
    }
  }, [draft])

  const startProductOrder = useCallback((productId: string) => {
    setDraft((prev) => ({
      ...emptyOrderDraft(),
      kind: 'product',
      productId,
      customizationText: prev.productId === productId ? prev.customizationText : '',
      customerName: prev.customerName,
      deliveryMethod: prev.deliveryMethod,
      mobileNumber: prev.mobileNumber,
      deliveryInfo: prev.deliveryInfo,
      additionalInstructions: prev.additionalInstructions,
    }))
  }, [])

  const setCustomizationText = useCallback((text: string) => {
    setDraft((prev) => ({ ...prev, customizationText: text }))
  }, [])

  const setCustom = useCallback(
    (updater: (prev: CustomSelection) => CustomSelection) => {
      setDraft((prev) => ({
        ...prev,
        kind: 'custom',
        productId: undefined,
        customizationText: undefined,
        custom: updater(prev.custom ?? emptyCustomSelection()),
      }))
    },
    [],
  )

  const startCustomOrder = useCallback(() => {
    setDraft((prev) => ({
      ...emptyOrderDraft(),
      kind: 'custom',
      customerName: prev.customerName,
      deliveryMethod: prev.deliveryMethod,
      mobileNumber: prev.mobileNumber,
      deliveryInfo: prev.deliveryInfo,
      additionalInstructions: prev.additionalInstructions,
    }))
  }, [])

  const clear = useCallback(() => setDraft(emptyOrderDraft()), [])

  return (
    <OrderContext.Provider
      value={{
        draft,
        setDraft,
        startProductOrder,
        setCustomizationText,
        setCustom,
        startCustomOrder,
        clear,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}

export function useOrder() {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('useOrder must be used inside OrderProvider')
  return ctx
}
