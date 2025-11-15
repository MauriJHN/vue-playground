import { computed, reactive, readonly, type ComputedRef } from "vue"

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  impage?: string
}

export interface CartState {
  items: CartItem[]
  taxRate: number
  discountType: 'percentage' | 'fixed'
  discountValue: number
}

export const useCartCalculator = () => {
  const state = reactive<CartState>({
    items: [],
    taxRate: 0.0825,
    discountType: 'percentage',
    discountValue: 0
  })

  const discountAmount: ComputedRef = computed(() => {
    if (state.discountType == 'percentage') {
      return subtotal.value * state.discountValue
    } else {
      return state.discountValue
    }
  })

  const subtotal: ComputedRef = computed(() => {
    let subtotal = 0
    state.items.forEach((cartItem: CartItem) => {
      subtotal += (cartItem.price * cartItem.quantity)
    });
    return subtotal
  })

  const taxAmount: ComputedRef = computed(() => {
    return (subtotal.value - discountAmount.value) * state.taxRate
  })

  const total: ComputedRef = computed(() => {
    return subtotal.value + taxAmount.value
  })

  const addItem = (product: CartItem) => {
    state.items.push(product)
  }

  const updateQuantity = (id: string, quantity: number) => {
    const item = state.items.find(item => item.id === id)
    if (item) {
      item.quantity = quantity
    }
  }

  const removeItem = (id: number) => {
    state.items.pop()
  }

  const updateTaxRate = (rate: number) => {
    state.taxRate = rate
  }

  return {
    state: readonly(state),
    subtotal,
    discountAmount,
    taxAmount,
    total,
    addItem
  }
}
