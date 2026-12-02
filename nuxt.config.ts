import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-03',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxtjs/i18n'],
  vite: { plugins: [tailwindcss()] },
  i18n: {
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'fr', language: 'fr-CA', name: 'Français', file: 'fr.json' },
      { code: 'en', language: 'en-CA', name: 'English', file: 'en.json' },
    ],
  },
  app: {
    head: {
      meta: [{ name: 'theme-color', content: '#e9edf0' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      script: [{ innerHTML: `try{var t=localStorage.getItem('silug-theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light'}catch(e){}` }],
    },
  },
  routeRules: {
    '/home-1': { redirect: '/' },
    '/réservation': { redirect: '/reservation' },
    '/vidéos': { redirect: '/videos' },
  },
})
