<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>
<template><section v-reveal class="closing-cta shell"><div><span class="eyebrow">SILUG SYSTEM</span><h2>{{ t('home.closingTitle') }}</h2><p>{{ t('home.closingText') }}</p></div><NuxtLink :to="localePath('/reservation')" class="button">{{ t('nav.reserve') }}</NuxtLink></section></template>
