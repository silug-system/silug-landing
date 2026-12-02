export default defineNuxtPlugin((nuxtApp) => {
  const root = document.documentElement
  let timer: ReturnType<typeof setTimeout> | undefined
  const hide = () => { root.classList.remove('scrollbar-active'); clearTimeout(timer) }
  const show = () => {
    root.classList.add('scrollbar-active')
    clearTimeout(timer)
    timer = setTimeout(hide, 900)
  }
  const onPointerMove = (event: PointerEvent) => {
    if (event.clientX >= window.innerWidth - 20 && event.clientX <= window.innerWidth) show()
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) show()
  }
  // Ignore one-pixel rounding adjustments after scrollbar styles change.
  const positions = new WeakMap<Element, { x: number; y: number }>()
  const page = document.scrollingElement
  if (page) positions.set(page, { x: page.scrollLeft, y: page.scrollTop })
  const onScroll = (event: Event) => {
    const target = event.target === document ? document.scrollingElement : event.target
    if (!(target instanceof Element)) return
    const current = { x: target.scrollLeft, y: target.scrollTop }
    const previous = positions.get(target) ?? { x: 0, y: 0 }
    if (Math.abs(current.x - previous.x) <= 1 && Math.abs(current.y - previous.y) <= 1) return
    positions.set(target, current)
    show()
  }
  document.addEventListener('scroll', onScroll, { passive: true, capture: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('keydown', onKeyDown)
  nuxtApp.vueApp.onUnmount(() => {
    hide()
    document.removeEventListener('scroll', onScroll, true)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('keydown', onKeyDown)
  })
})
