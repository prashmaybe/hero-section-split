# hero-section-split

Split-screen editorial **Hero Section** organism built for the [Boodoo Component Registry](https://boodooframework.com/registry/) using native Boodoo components, `var(--boodoo-*)` tokens, and `haticons`.

## Installation

```bash
npx create-boodoo add hero-section-split
npx create-boodoo add hero-section-split --stack react
npx create-boodoo add hero-section-split --stack vue
npx create-boodoo add hero-section-split --stack react-native
```

## Included Stacks

- `html/hero-section-split.html` + `html/hero-section-split.css` — Complete HTML document with Boodoo CDN links, minimal custom CSS, and `haticons`
- `js/hero-section-split.js` — Zero-dependency script handling mobile nav collapse and `boodoo:hero-split-cta` events
- `react/HeroSectionSplit.tsx` — Typed React component
- `vue/HeroSectionSplit.vue` — Vue 3 `<script setup lang="ts">` component
- `react-native/HeroSectionSplit.tsx` — React Native component using `StyleSheet.create`
- `preview/index.html` — Standalone live preview
