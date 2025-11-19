<template>
  <input type="range" :min="min" :max="max" v-model="model" />
</template>

<script setup lang="ts">
import { defineModel, defineProps } from 'vue';

const model = defineModel();
const props = defineProps<{
  min: number;
  max: number;
}>();

</script>
