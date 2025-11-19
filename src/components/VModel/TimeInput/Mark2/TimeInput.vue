<template>
  <div class="time-input mb-4">
    <label>{{ label }}</label>
    <div class="time-input-controls">
      <button @click="decrement" class="p-2 rounded-left">−</button>
      <span class="p-2 border">{{ String(Math.round(model)).padStart(2, '0') }}</span>
      <button @click="increment" class="p-2 rounded-right">+</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineModel, defineProps, type ModelRef } from 'vue';

const model: ModelRef<number> = defineModel({ type: Number, required: true });
const props = defineProps<{
  label: string;
  minRange: number;
  maxRange: number;
}>();

const increment = () => {
  if (model.value < props.maxRange) {
    model.value++;
  }
}

const decrement = () => {
  if (model.value > props.minRange) {
    model.value--;
  }
}
</script>
