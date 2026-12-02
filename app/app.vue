<script setup lang="ts">
const { locale, t } = useI18n()
useHead({ htmlAttrs: { lang: () => locale.value === 'fr' ? 'fr-CA' : 'en-CA' } })
useSeoMeta({ description: () => t('home.seoDescription'), ogSiteName: 'Silug System', ogType: 'website' })
</script>

<template>
  <a class="skip-link" href="#main">{{ t('nav.skip') }}</a>
  <SiteHeader />
  <main id="main"><NuxtPage /></main>
  <SiteFooter />
</template>
