# Shopping Cart Price Calculator - V-Model Demo

## Overview

A comprehensive shopping cart calculator that demonstrates Vue's `v-model` synchronization across multiple components. Users can adjust quantities, prices, and tax settings while seeing real-time updates across all connected components.

## Component Architecture

### 1. `CartContainer.vue` (Parent Component)

- **Role**: Main container holding shared state
- **State**: Cart items array, tax rate, discount percentage
- **Responsibilities**: Coordinate data flow between child components

### 2. `ProductCard.vue`

- **Props**: Product data (name, price, image)
- **V-Model**: Quantity (number)
- **Features**:
  - Quantity input/stepper controls
  - Real-time subtotal calculation
  - Remove item functionality
- **Visual**: Product image, name, unit price, quantity controls

### 3. `TaxSelector.vue`

- **V-Model**: Tax rate (percentage)
- **Features**:
  - Dropdown with common tax rates (0%, 5%, 8.25%, 10%)
  - Custom tax rate input
  - Visual tax amount display
- **Visual**: Select dropdown or radio buttons

### 4. `DiscountInput.vue`

- **V-Model**: Discount percentage or fixed amount
- **Features**:
  - Toggle between percentage and fixed amount
  - Input validation (0-100% or positive dollar amounts)
  - Coupon code simulation
- **Visual**: Input field with toggle switch

### 5. `CartSummary.vue`

- **Props**: All cart data (read-only)
- **Features**:
  - Subtotal calculation
  - Tax calculation display
  - Discount application
  - Final total with prominent styling
- **Visual**: Breakdown table with clear typography

### 6. `QuantityControls.vue` (Reusable)

- **V-Model**: Item quantity
- **Features**:
  - Increment/decrement buttons
  - Direct input field
  - Min/max validation
  - Disabled states
- **Visual**: Button group with number input

### Component Relationships

```mermaid
graph TB
  CC[CartContainer.vue<br/>Parent Component]
  PC[ProductCard.vue]
  TS[TaxSelector.vue]
  DI[DiscountInput.vue]
  CS[CartSummary.vue]
  QC[QuantityControls.vue<br/>Reusable]
  
  CC -->|v-model:quantity| PC
  CC -->|v-model:taxRate| TS
  CC -->|v-model:discount| DI
  CC -->|:cartData props| CS
  PC -->|v-model:quantity| QC
  
  CC -.->|shared state| Composable[useCartCalculator]
  
  style CC fill:#e1f5ff
  style Composable fill:#fff4e1
  style QC fill:#f0f0f0
```

**Legend:**

- Solid arrows (→): Data flow via v-model (bidirectional)
- Dashed arrows (⇢): Props (unidirectional) or composable usage
- Blue: Parent container
- Yellow: Shared composable
- Gray: Reusable component

## State Management Strategy

### Shared Composable: `useCartCalculator()`

```typescript
interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
}

interface CartState {
  items: CartItem[]
  taxRate: number
  discountType: 'percentage' | 'fixed'
  discountValue: number
}

const useCartCalculator = () => {
  const state = reactive<CartState>({
    items: [],
    taxRate: 0.0825, // Default 8.25%
    discountType: 'percentage',
    discountValue: 0
  })
  
  // Computed properties for calculations
  const subtotal = computed(...)
  const taxAmount = computed(...)
  const discountAmount = computed(...)
  const total = computed(...)
  
  // Methods for state manipulation
  const addItem = (product) => { ... }
  const updateQuantity = (id, quantity) => { ... }
  const removeItem = (id) => { ... }
  const updateTaxRate = (rate) => { ... }
  const updateDiscount = (type, value) => { ... }
  
  return {
    state: readonly(state),
    subtotal,
    taxAmount,
    discountAmount,
    total,
    addItem,
    updateQuantity,
    removeItem,
    updateTaxRate,
    updateDiscount
  }
}
```

## Implementation Features

### V-Model Demonstrations

1. **Bidirectional Quantity Sync**
   - `ProductCard` quantity input ↔ Cart state
   - `QuantityControls` stepper ↔ Same quantity value
   - Multiple components controlling same data

2. **Tax Rate Synchronization**
   - `TaxSelector` dropdown ↔ Tax calculation
   - `CartSummary` reflects tax changes immediately
   - Visual feedback in tax amount display

3. **Cross-Component Updates**
   - Change quantity → Update subtotal, tax, total
   - Change tax rate → Update tax amount, total
   - Change discount → Update discount amount, total

### User Interactions

1. **Add Products**: Pre-populated product catalog
2. **Adjust Quantities**: Stepper controls and direct input
3. **Modify Tax**: Dropdown selection or custom input
4. **Apply Discounts**: Percentage or fixed amount
5. **Remove Items**: Clear individual items from cart

### Visual Design

- **Layout**: Two-column layout (cart items + summary)
- **Styling**: Bootstrap cards for products, highlighted totals
- **Feedback**: Smooth transitions for value changes
- **Responsive**: Mobile-friendly stacked layout

## Demo Flow

1. **Initial State**: Empty cart with sample products available
2. **Add Items**: Click "Add to Cart" on sample products
3. **Modify Quantities**: Use various quantity controls
4. **Adjust Tax**: Change tax rate and see immediate updates
5. **Apply Discount**: Toggle discount types and values
6. **Observe Sync**: Highlight how all components update together

## Learning Objectives

- **V-Model Mastery**: Bidirectional data binding across components
- **State Management**: Centralized state with multiple consumer components
- **Computed Properties**: Reactive calculations based on shared state
- **Component Communication**: Parent-child data flow patterns
- **Real-World Application**: E-commerce cart functionality

## Technical Implementation Notes

### Bootstrap Integration

- Use Bootstrap's grid system for responsive layout
- Card components for product display
- Form controls for inputs
- Table component for summary breakdown

### TypeScript Benefits

- Strong typing for cart state and product interfaces
- Better IDE support and error catching
- Clear API contracts between components

### Accessibility Considerations

- Proper ARIA labels for quantity controls
- Keyboard navigation support
- Screen reader friendly price announcements
- Focus management for interactive elements

## Extension Possibilities

1. **Local Storage**: Persist cart state across sessions
2. **Animations**: Smooth transitions for value changes
3. **Validation**: Input validation with error states
4. **Shipping Calculator**: Additional cost calculations
5. **Currency Support**: Multiple currency displays
6. **Product Variants**: Size, color options with different pricing

This demo effectively showcases Vue's `v-model` capabilities while building a practical, real-world component that developers can relate to and potentially use in production applications.
