<template>
  <input type="range" min="0" max="100" v-model="sliderValue" />
</template>

<script setup lang="ts">
const sliderValue = defineModel("sliderValue")
</script>
