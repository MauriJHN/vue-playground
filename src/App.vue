<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav class="navbar sticky-top bg-light mb-4 p-2">
    <RouterLink to="/" class="navbar-brand nav-link p-3 rounded-3 w-100 text-center">
      <h1 class="display-3 mb-0">Vue Playground</h1>
    </RouterLink>
  </nav>

  <main>
    <RouterView />
  </main>
</template>
