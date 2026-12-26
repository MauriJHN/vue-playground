<script setup lang="ts">
import { RouterView } from 'vue-router';
import RouterDropdown from './components/Navigation/RouterDropdown.vue';
</script>

<template>
  <nav class="navbar navbar-expand-lg sticky-top bg-light mb-4 p-2">
    <RouterLink to="/" class="navbar-brand p-3 rounded-3">
      <h1 class="display-6 mb-0">Vue Playground</h1>
    </RouterLink>
    <RouterDropdown />
  </nav>

  <main>
    <RouterView />
  </main>
</template>
