<template>
  <div class="container">
    <h2 class="display-6 text-center">Shopping Cart <code>v-model</code> demo</h2>
    <ProductCard />
  </div>
</template>

<script setup lang="ts">
import ProductCard from './ProductCard.vue';
import { useCartCalculator } from '@/composables/useCartCalculator'

const items = [
  { id: 1, name: 'Laptop', price: 999.99, quantity: 1 },
  { id: 2, name: 'Mouse', price: 29.99, quantity: 2 },
  { id: 3, name: 'Keyboard', price: 79.99, quantity: 1 }
]

const { subtotal, tax, total } = useCartCalculator(items)
</script>
