<script setup lang="ts">
import { Menu, Moon, Sun, X, Globe2 } from '@lucide/vue'
import { animate } from 'motion/mini'
const { t, locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()
const open = ref(false)
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const languages = [{ code: 'fr', name: 'Français' }, { code: 'en', name: 'English' }, { code: 'es', name: 'Español' }] as const
const localeLinks = computed(() => languages.filter(language => language.code !== locale.value).map(language => {
  const destination = switchLocalePath(language.code)
  // URL fragments are unavailable to SSR. Preserve them after hydration.
  return { ...language, to: mounted.value ? destination : destination.split('#')[0] }
}))
const { dark, toggleTheme } = useTheme()
const themeIcon = ref<HTMLElement | null>(null)
const links = [{ path: '/', key: 'home' }, { path: '/silug-xp', key: 'product' }, { path: '/reservation', key: 'reservation' }, { path: '/videos', key: 'videos' }]
watch(() => route.fullPath, () => { open.value = false })
watch(dark, async () => {
  await nextTick()
  if (themeIcon.value && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animate(themeIcon.value, { transform: ['rotate(-70deg) scale(.5)', 'rotate(0deg) scale(1)'], opacity: [0, 1] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1] })
  }
})
</script>

<template>
  <header class="site-header" @keydown.esc="open = false">
    <SiteAnnouncement/>
    <div class="shell header-inner">
      <NuxtLink :to="localePath('/')" class="brand" aria-label="Silug System"><img src="/images/silug-logo.png" alt="SILUG SYSTEM" width="150" height="63"></NuxtLink>
      <nav class="desktop-nav" :aria-label="t('nav.menu')">
        <NuxtLink v-for="link in links" :key="link.key" :to="localePath(link.path)" :class="{ active: route.path === localePath(link.path) }">{{ t(`nav.${link.key}`) }}</NuxtLink>
      </nav>
      <div class="header-actions">
        <nav class="locale-switch" :aria-label="t('nav.language')"><Globe2 :size="16" aria-hidden="true"/><NuxtLink v-for="language in localeLinks" :key="language.code" :to="language.to" :aria-label="language.name" :hreflang="language.code">{{ language.code.toUpperCase() }}</NuxtLink></nav>
        <button type="button" class="icon-button theme-button" :aria-label="t(dark ? 'nav.light' : 'nav.dark')" :aria-pressed="dark" @click="toggleTheme"><span ref="themeIcon" class="theme-icon"><Sun v-if="dark" :size="19"/><Moon v-else :size="19"/></span></button>
        <NuxtLink :to="localePath('/reservation')" class="button button-small header-cta">{{ t('nav.reserve') }}</NuxtLink>
        <button class="icon-button mobile-toggle" type="button" :aria-label="t(open ? 'nav.close' : 'nav.menu')" :aria-expanded="open" aria-controls="mobile-nav" @click="open = !open"><X v-if="open"/><Menu v-else/></button>
      </div>
    </div>
    <nav v-if="open" id="mobile-nav" class="mobile-nav shell" :aria-label="t('nav.menu')">
      <NuxtLink v-for="link in links" :key="link.key" :to="localePath(link.path)">{{ t(`nav.${link.key}`) }}</NuxtLink>
      <NuxtLink :to="localePath('/reservation')" class="button">{{ t('nav.reserve') }}</NuxtLink>
    </nav>
  </header>
</template>
