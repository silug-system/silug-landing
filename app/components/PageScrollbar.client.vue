<script setup lang="ts">
const { locale } = useI18n()
const thumb = ref<HTMLElement | null>(null)
const viewport = ref(0)
const pageHeight = ref(0)
const scrollTop = ref(0)
const thumbHeight = computed(() => Math.min(viewport.value, Math.max(36, viewport.value ** 2 / (pageHeight.value || 1))))
const scrollRange = computed(() => Math.max(0, pageHeight.value - viewport.value))
const thumbRange = computed(() => viewport.value - thumbHeight.value)
const progress = computed(() => scrollRange.value ? Math.min(1, Math.max(0, scrollTop.value / scrollRange.value)) : 0)
let observer: ResizeObserver | undefined
let frame = 0
let drag: { pointer: number; y: number; scroll: number } | undefined

function measure() {
  viewport.value = document.documentElement.clientHeight
  pageHeight.value = document.documentElement.scrollHeight
  scrollTop.value = window.scrollY
}
function onScroll() {
  if (frame) return
  frame = requestAnimationFrame(() => { frame = 0; scrollTop.value = window.scrollY })
}
function startDrag(event: PointerEvent) {
  if (event.button !== 0) return
  thumb.value?.focus({ preventScroll: true })
  thumb.value?.setPointerCapture(event.pointerId)
  drag = { pointer: event.pointerId, y: event.clientY, scroll: window.scrollY }
  document.documentElement.classList.add('scrollbar-dragging')
}
function moveDrag(event: PointerEvent) {
  if (!drag || event.pointerId !== drag.pointer || !thumbRange.value) return
  window.scrollTo({ top: drag.scroll + (event.clientY - drag.y) * scrollRange.value / thumbRange.value, behavior: 'instant' })
}
function endDrag() {
  drag = undefined
  document.documentElement.classList.remove('scrollbar-dragging')
}
function onKeyDown(event: KeyboardEvent) {
  const steps: Record<string, number> = { ArrowDown: 40, ArrowUp: -40, PageDown: viewport.value * .9, PageUp: -viewport.value * .9 }
  const target = event.key === 'Home' ? 0 : event.key === 'End' ? scrollRange.value : steps[event.key] !== undefined ? window.scrollY + steps[event.key]! : undefined
  if (target === undefined) return
  event.preventDefault()
  window.scrollTo({ top: target, behavior: 'instant' })
}
onMounted(() => {
  document.documentElement.classList.add('overlay-scrollbar-ready')
  measure()
  observer = new ResizeObserver(measure)
  observer.observe(document.documentElement)
  observer.observe(document.body)
  window.addEventListener('resize', measure, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(frame)
  endDrag()
  window.removeEventListener('resize', measure)
  window.removeEventListener('scroll', onScroll)
  document.documentElement.classList.remove('overlay-scrollbar-ready')
})
</script>

<template>
  <div v-if="scrollRange > 0" class="page-scrollbar">
    <div
      ref="thumb" class="page-scrollbar-thumb" role="scrollbar" tabindex="0"
      aria-controls="main" aria-orientation="vertical" :aria-label="locale === 'fr' ? 'Défilement de la page' : 'Page scroll'"
      :aria-valuemin="0" :aria-valuemax="100" :aria-valuenow="Math.round(progress * 100)"
      :style="{ height: `${thumbHeight}px`, transform: `translateY(${progress * thumbRange}px)` }"
      @pointerdown.prevent="startDrag" @pointermove="moveDrag" @pointerup="endDrag" @pointercancel="endDrag" @lostpointercapture="endDrag"
      @keydown="onKeyDown"
    />
  </div>
</template>
