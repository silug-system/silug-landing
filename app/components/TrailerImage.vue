<script setup lang="ts">
withDefaults(defineProps<{ alt: string; sizes?: string; priority?: boolean }>(), {
  sizes: '(max-width: 760px) calc(100vw - 40px), (max-width: 1376px) calc(50vw - 74px), 615px',
  priority: false,
})
const widths = [480, 800, 1200, 1600]
const sourceSet = (format: string) => widths.map(width => `/images/silug-trailer-${width}.${format} ${width}w`).join(', ')
</script>
<template>
  <picture class="trailer-picture">
    <source type="image/avif" :srcset="sourceSet('avif')" :sizes="sizes">
    <source type="image/webp" :srcset="sourceSet('webp')" :sizes="sizes">
    <img src="/images/silug-trailer.jpg" :alt="alt" width="1600" height="1601" :loading="priority ? 'eager' : 'lazy'" :fetchpriority="priority ? 'high' : 'auto'" decoding="async">
  </picture>
</template>
