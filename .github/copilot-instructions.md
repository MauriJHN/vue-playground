# Vue Playground - AI Coding Instructions

## Project Overview

This is a Vue 3 + TypeScript playground for experimenting with UI components and animations, with a focus on breathing animations and component testing. The project serves as a testing ground for features before implementation in production applications.

## Key Architecture Patterns

### Tech Stack & Build System

- **Vue 3** with Composition API (`<script setup>`) - preferred pattern for all new components
- **TypeScript** - required for all `.vue` and `.ts` files
- **Vite** as build tool with Hot Module Replacement
- **Pinia** for state management (stores in `src/stores/`)
- **Vue Router** with lazy loading for views (`component: () => import(...)`)

### Styling Strategy

- **Bootstrap 5.3.8** as base CSS framework
- **SCSS customization** in `src/assets/custom-bootstrap.scss` - override Bootstrap variables here BEFORE importing
- **CSS-in-Vue** with scoped styles in components
- Import order in `main.ts`: Bootstrap CSS → Bootstrap JS → Custom SCSS

### Testing Setup

- **Vitest** for unit tests with `jsdom` environment
- **Playwright** for E2E tests
- Test files: `src/components/__tests__/*.spec.ts` for unit, `e2e/*.spec.ts` for E2E
- Use `@vue/test-utils` for component mounting and testing

## Development Workflows

### Essential Commands

```bash
npm run dev          # Development server with HMR
npm run build        # Production build (type-check + build)
npm run test:unit    # Run Vitest unit tests
npm run test:e2e     # Run Playwright E2E tests
npm run lint         # ESLint with auto-fix
```

### Component Development Pattern

1. Create components in `src/components/` with `.vue` extension
2. Use `<script setup lang="ts">` for all new components
3. Export components from views in `src/views/` for routing
4. Add corresponding test file in `src/components/__tests__/`

### Navigation Architecture

The app follows a specific navigation pattern per planning docs:

- **Top bar**: Single link to home page only (sticky navigation)
- **Home page**: Tile-based grid of available views/experiments
- **Views**: Full-screen experimental pages (like `BreathingAnimationsView`)

## Project-Specific Conventions

### Route Structure

```typescript
// Lazy-loaded routes in src/router/index.ts
{
  path: '/feature-name',
  name: 'feature-name',
  component: () => import('../views/FeatureNameView.vue')
}
```

### Component Organization

- `src/components/` - Reusable components (like `CopanRuinas.vue`)
- `src/views/` - Route-level pages (like `BreathingAnimationsView.vue`)
- `src/components/icons/` - SVG icon components
- Use PascalCase for component files and names

### State Management with Pinia

```typescript
// Use Composition API stores (not Options API)
export const useFeatureStore = defineStore('feature', () => {
  const state = ref(defaultValue)
  const computed = computed(() => state.value * 2)
  function action() {
    /* logic */
  }
  return { state, computed, action }
})
```

### SVG & Animation Focus

This project has specific focus on breathing animations and SVG manipulation:

- Large SVG components (like `CopanRuinas.vue`) are acceptable for experimentation
- Plan for expandable/collapsible animation controls
- Grid layouts for testing animations at different sizes

## Integration Points

### Asset Imports

- Use `@/` alias for `src/` directory (configured in `vite.config.ts`)
- Import order: CSS first, then JS, then custom styles
- SCSS variables must be defined before Bootstrap import

### TypeScript Configuration

- Multiple tsconfig files for different contexts:
  - `tsconfig.app.json` - Application code
  - `tsconfig.node.json` - Build tools
  - `tsconfig.vitest.json` - Testing
- Use `vue-tsc` for type checking (not `tsc`)

### ESLint & Code Quality

- Flat config format with multiple configurations for different file types
- Vue, TypeScript, Vitest, and Playwright plugins enabled
- Prettier integration for formatting (use `npm run format`)

## Critical Development Notes

- **Node.js requirement**: `^20.19.0 || >=22.12.0`
- **Type safety**: All Vue files must use TypeScript
- **Testing**: Write tests for components, especially reusable ones
- **Experimental nature**: This is a playground - rapid prototyping is encouraged
- **Bootstrap customization**: Always override variables in `custom-bootstrap.scss`, never inline
- **Vue 3 patterns**: Use Composition API with `<script setup>` for consistency

When adding new features, consider the experimental nature of this project and focus on rapid iteration and testing of UI concepts before production implementation.
