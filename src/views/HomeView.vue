<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="container d-flex justify-content-center align-items-center gap-4">
    <RouterLink to="/svg-breathing"
      class="view-card btn btn-primary card d-flex justify-content-center align-items-center">SVG Breathing Exercise
    </RouterLink>

    <RouterLink to="/v-model-components"
      class="view-card btn btn-primary card d-flex justify-content-center align-items-center">V Model Demo
    </RouterLink>
  </div>
</template>
