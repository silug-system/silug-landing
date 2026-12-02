<script setup lang="ts">
import { Check, Radio, ShieldCheck } from '@lucide/vue'
const { t } = useI18n()
const localePath = useLocalePath()
useSeoMeta({ title: () => t('product.seoTitle'), description: () => t('product.description') })
</script>
<template>
  <section class="page-intro shell hero-stage"><HeroBackdrop/><span class="eyebrow">{{ t('product.label') }}</span><h1>{{ t('product.title') }}</h1><p>{{ t('product.description') }}</p><NuxtLink :to="localePath('/reservation')" class="button">{{ t('nav.reserve') }}</NuxtLink></section>
  <section class="shell product-photo"><img src="/images/silug-trailer.jpg" :alt="t('home.imageAlt')" width="1600" height="1744"><div class="product-photo-caption"><ShieldCheck :size="26"/><span>{{ t('home.imageLabel') }}</span></div></section>
  <section class="section shell"><div class="section-heading"><div><span class="eyebrow">{{ t('home.introLabel') }}</span><h2>{{ t('home.introTitle') }}<br><span class="text-muted">{{ t('home.introAccent') }}</span></h2></div><p>{{ t('home.introDescription') }}</p></div><FeatureGrid full/></section>
  <section class="hardware-section"><div class="shell hardware-grid"><div class="hardware-copy"><div class="feature-icon"><Radio :size="27"/></div><h2>{{ t('product.hardwareTitle') }}</h2><p>{{ t('product.hardwareText') }}</p><ul class="check-list"><li v-for="index in 3" :key="index"><Check :size="18"/><span>{{ t(`product.hardware${index}`) }}</span></li></ul></div><div class="hardware-copy"><span class="eyebrow">{{ t('product.appLabel') }}</span><h2>{{ t('product.appTitle') }}</h2><p>{{ t('product.appText') }}</p><ul class="check-list"><li v-for="index in 4" :key="index"><Check :size="18"/><span>{{ t(`product.app${index}`) }}</span></li></ul></div></div></section>
  <ClosingCta/>
</template>
