<script setup lang="ts">
const { dark, switching } = useTheme()
const container = ref<HTMLElement | null>(null)
const inView = ref(false)
const visible = ref(false)
const motionAllowed = ref(false)
const scrolling = ref(false)
const activated = ref(false)
const rendererReady = ref(false)
const desktop = ref(false)
const running = computed(() => inView.value && visible.value && motionAllowed.value && !scrolling.value && !switching.value)
let observer: IntersectionObserver | undefined
let preference: MediaQueryList | undefined
let device: MediaQueryList | undefined
let scrollTimer: ReturnType<typeof setTimeout> | undefined
function updatePreference() {
  motionAllowed.value = preference?.matches ?? false
  desktop.value = device?.matches ?? false
}
watch(running, value => { if (value) activated.value = true })
watch(motionAllowed, value => { if (!value) rendererReady.value = false })
function updateVisibility() { visible.value = !document.hidden }
function onScroll() {
  if (!motionAllowed.value || !inView.value) return
  scrolling.value = true
  clearTimeout(scrollTimer)
  scrollTimer = setTimeout(() => { scrolling.value = false }, 180)
}
onMounted(() => {
  preference = matchMedia('(prefers-reduced-motion: no-preference)')
  device = matchMedia('(min-width: 900px) and (pointer: fine)')
  updatePreference()
  updateVisibility()
  observer = new IntersectionObserver(entries => { inView.value = entries.some(entry => entry.isIntersecting) }, { threshold: 0.05 })
  if (container.value) observer.observe(container.value)
  preference.addEventListener('change', updatePreference)
  device.addEventListener('change', updatePreference)
  document.addEventListener('visibilitychange', updateVisibility)
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => {
  observer?.disconnect()
  clearTimeout(scrollTimer)
  preference?.removeEventListener('change', updatePreference)
  device?.removeEventListener('change', updatePreference)
  document.removeEventListener('visibilitychange', updateVisibility)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div ref="container" class="hero-backdrop" :data-animate="running" aria-hidden="true">
    <div v-if="!rendererReady || !motionAllowed" class="hero-contour-sheet"/>
    <ClientOnly>
      <LazyTopography
        v-if="activated && motionAllowed"
        class="hero-terrain"
        :color="dark ? '#f97316' : '#ad481e'"
        :line-count="12"
        :line-width="dark ? 1.5 : 1.8"
        :elevation="0.4"
        :foreground="0.2"
        :tilt="32"
        :speed="0.25"
        direction="backward"
        :morph="0.3"
        :detail="0.2"
        :glow="0"
        :depth-of-field="0"
        :fog="dark ? 0.8 : 0.65"
        :brightness="dark ? 1.3 : 1.35"
        :opacity="dark ? 0.55 : 0.62"
        :light-mode="!dark"
        :mouse-interaction="false"
        :parallax="0"
        click-effect="none"
        :intro="false"
        :dpr="desktop ? 0.75 : 0.65"
        :paused="!running"
        :max-fps="desktop ? 24 : 15"
        :max-cells="desktop ? 8000 : 4000"
        :max-render-width="desktop ? 960 : 480"
        :max-render-height="desktop ? 540 : 400"
        @ready="rendererReady = true"
      />
    </ClientOnly>
  </div>
</template>
