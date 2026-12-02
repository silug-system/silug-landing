<script setup lang="ts">
import { Play, ExternalLink } from '@lucide/vue'
const { t } = useI18n()
const playing = ref(false)
useSeoMeta({ title: () => t('video.seoTitle'), description: () => t('video.description') })
</script>
<template>
  <section class="page-intro shell hero-stage"><HeroBackdrop/><span class="eyebrow">{{ t('video.label') }}</span><h1>{{ t('video.title') }}</h1><p>{{ t('video.description') }}</p></section>
  <section class="shell video-section"><div class="video-player"><iframe v-if="playing" src="https://www.youtube-nocookie.com/embed/8j0dQMRKYLg?autoplay=1&rel=0" :title="t('video.playerTitle')" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"/><button v-else class="video-poster" :aria-label="t('video.play')" @click="playing = true"><img src="/images/silug-trailer.jpg" :alt="t('home.imageAlt')" width="1600" height="1744"><span class="video-poster-shade"/><span class="play-button"><Play :size="32" fill="currentColor"/></span><span class="video-poster-title">SILUG XP</span></button></div><div class="video-meta"><p>{{ t('video.privacy') }}</p><a class="text-link inline-flex items-center gap-2" href="https://www.youtube.com/watch?v=8j0dQMRKYLg" target="_blank" rel="noopener noreferrer">{{ t('video.external') }}<ExternalLink :size="16"/></a></div></section><ClosingCta/>
</template>
