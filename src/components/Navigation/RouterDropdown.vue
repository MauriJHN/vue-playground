<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { routes } from '@/router';
</script>

<template>
  <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
    Pages
  </a>
  <ul class="dropdown-menu dropdown-menu-end">
    <li v-for="route in routes" :key="route.path">
      <RouterLink :to="route.path" class="dropdown-item">{{ route.name }}</RouterLink>
    </li>
  </ul>
</template>
