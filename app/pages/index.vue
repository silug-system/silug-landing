<script setup lang="ts">
import { Play, Radar, ShieldCheck, Satellite, Smartphone, Check } from '@lucide/vue'
const { t } = useI18n()
const localePath = useLocalePath()
useSeoMeta({ title: () => t('home.seoTitle'), ogTitle: () => t('home.seoTitle') })
const capabilities = [Radar, ShieldCheck, Satellite, Smartphone]
</script>
<template>
  <div class="hero-stage"><HeroBackdrop/><section class="hero shell">
    <div v-reveal class="hero-copy"><span class="eyebrow"><span class="eyebrow-line"/>{{ t('common.eyebrow') }}</span><h1>{{ t('home.title') }}<br><span>{{ t('home.accent') }}</span></h1><p class="hero-description">{{ t('home.description') }}</p><div class="hero-buttons"><NuxtLink :to="localePath('/silug-xp')" class="button">{{ t('common.discover') }}</NuxtLink><NuxtLink :to="localePath('/videos')" class="video-link"><span><Play :size="15" fill="currentColor"/></span>{{ t('common.watch') }}</NuxtLink></div><p class="hero-note"><ShieldCheck :size="17"/>{{ t('home.note') }}</p></div>
    <div v-reveal="{ delay: 0.12 }" class="hero-visual"><img src="/images/silug-trailer.jpg" :alt="t('home.imageAlt')" width="1600" height="1744" fetchpriority="high"><div class="image-shade"/><span class="photo-label"><ShieldCheck :size="16"/>{{ t('home.imageLabel') }}</span><div class="photo-caption"><span class="eyebrow">SILUG SYSTEM</span><p>{{ t('home.imageCaption') }}</p></div><span class="photo-corner">GPS / LTE</span></div>
  </section>
  </div>
  <div class="capability-strip"><div class="shell grid grid-cols-2 lg:grid-cols-4"><div v-for="(icon, index) in capabilities" :key="index" v-reveal="{ delay: index * 0.06 }"><component :is="icon" :size="21" :stroke-width="1.5"/><span>{{ t(`home.strip${index + 1}`) }}</span></div></div></div>
  <section class="section shell"><div class="section-heading"><div><span class="eyebrow">{{ t('home.introLabel') }}</span><h2>{{ t('home.introTitle') }}<br><span class="text-muted">{{ t('home.introAccent') }}</span></h2></div><p>{{ t('home.introDescription') }}</p></div><FeatureGrid/><div class="section-link"><NuxtLink :to="localePath('/silug-xp')" class="text-link">{{ t('common.learn') }}</NuxtLink></div></section>
  <section class="hardware-section"><div class="shell hardware-grid"><div class="hardware-copy"><span class="eyebrow">{{ t('home.hardwareLabel') }}</span><h2>{{ t('home.hardwareTitle') }}</h2><p>{{ t('home.hardwareDescription') }}</p><ul class="check-list"><li v-for="index in 3" :key="index"><Check :size="18"/><span>{{ t(`product.hardware${index}`) }}</span></li></ul><NuxtLink :to="localePath('/silug-xp')" class="button button-outline">{{ t('common.discover') }}</NuxtLink></div><AppPreview/></div></section>
  <ClosingCta/>
</template>
