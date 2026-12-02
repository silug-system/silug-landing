export function useTheme() {
  const dark = useState('silug-dark', () => false)
  const switching = useState('silug-theme-switching', () => false)

  onMounted(() => {
    dark.value = document.documentElement.dataset.theme === 'dark'
  })

  async function toggleTheme(event: MouseEvent) {
    if (switching.value) return
    const next = !dark.value
    const apply = () => {
      dark.value = next
      document.documentElement.dataset.theme = next ? 'dark' : 'light'
      try { localStorage.setItem('silug-theme', next ? 'dark' : 'light') } catch { /* Storage can be disabled. */ }
    }

    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !document.startViewTransition) {
      apply()
      return
    }

    const button = event.currentTarget as HTMLElement | null
    const bounds = button?.getBoundingClientRect()
    const x = event.clientX || (bounds ? bounds.left + bounds.width / 2 : innerWidth / 2)
    const y = event.clientY || (bounds ? bounds.top + bounds.height / 2 : 40)
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    switching.value = true
    document.documentElement.classList.add('theme-revealing')
    try {
      const transition = document.startViewTransition(apply)
      await transition.ready
      await document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 620, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)', fill: 'both' },
      ).finished
      await transition.finished
    } catch {
      apply()
    } finally {
      document.documentElement.classList.remove('theme-revealing')
      switching.value = false
    }
  }

  return { dark, switching, toggleTheme }
}
