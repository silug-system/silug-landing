<script setup lang="ts">
import { Phone, MapPin } from '@lucide/vue'
const { t } = useI18n()
const localePath = useLocalePath()
</script>
<template>
  <footer class="site-footer">
    <div class="shell footer-top">
      <div><NuxtLink :to="localePath('/')" class="brand"><img src="/images/silug-logo.png" alt="SILUG SYSTEM" width="150" height="63" loading="lazy"></NuxtLink><p>{{ t('common.tagline') }}</p></div>
      <nav :aria-label="t('nav.menu')"><NuxtLink :to="localePath('/silug-xp')">{{ t('nav.product') }}</NuxtLink><NuxtLink :to="localePath('/reservation')">{{ t('nav.reservation') }}</NuxtLink><NuxtLink :to="localePath('/videos')">{{ t('nav.videos') }}</NuxtLink></nav>
      <div class="footer-contact"><span class="eyebrow">{{ t('common.contact') }}</span><a href="tel:+14185738872"><Phone :size="16"/> (418) 573-8872</a><span><MapPin :size="16"/> Québec, Canada</span></div>
    </div>
    <div class="shell footer-bottom"><span>© {{ new Date().getFullYear() }} Silug System. {{ t('common.rights') }}</span><NuxtLink :to="localePath('/privacy')" class="text-link">{{ t('nav.privacy') }}</NuxtLink></div>
  </footer>
</template>
