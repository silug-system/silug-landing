import { animate } from 'motion/mini'
import type { ObjectDirective } from 'vue'

export default defineNuxtPlugin((nuxtApp) => {
  const cleanups = new WeakMap<HTMLElement, () => void>()
  const reveal: ObjectDirective<HTMLElement, { delay?: number } | undefined> = {
    getSSRProps: () => ({}),
    mounted(element, binding) {
      const preference = matchMedia('(prefers-reduced-motion: reduce)')
      if (preference.matches || !('IntersectionObserver' in window)) return
      let animation: ReturnType<typeof animate> | undefined
      const restore = () => {
        animation?.cancel()
        element.style.removeProperty('opacity')
        element.style.removeProperty('transform')
      }
      element.style.opacity = '0'
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some(entry => entry.isIntersecting)) return
        observer.disconnect()
        animation = animate(element, {
          opacity: [0, 1],
          transform: ['translateY(20px)', 'translateY(0px)'],
        }, {
          duration: 0.6,
          delay: Math.min(binding.value?.delay ?? 0, 0.3),
          ease: [0.22, 1, 0.36, 1],
        })
        void animation.then(restore)
      }, { threshold: 0.08 })
      const onPreferenceChange = () => {
        if (preference.matches) { observer.disconnect(); restore() }
      }
      observer.observe(element)
      preference.addEventListener('change', onPreferenceChange)
      cleanups.set(element, () => {
        observer.disconnect()
        preference.removeEventListener('change', onPreferenceChange)
        restore()
      })
    },
    unmounted(element) { cleanups.get(element)?.(); cleanups.delete(element) },
  }
  nuxtApp.vueApp.directive('reveal', reveal)
})
