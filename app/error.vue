<script setup lang="ts">
import type { NuxtError } from '#app'
import { SITE_LANGUAGES } from '#shared/utils/seo'
import type { SiteLocale } from '#shared/utils/seo'
const props = defineProps<{ error: NuxtError & { url?: string } }>()
const errorUrl = props.error.url || useRequestURL().pathname
const prefix = new URL(errorUrl, 'http://localhost').pathname.split('/')[1]
const locale: SiteLocale = prefix === 'en' || prefix === 'es' ? prefix : 'fr'
const home = locale === 'fr' ? '/' : `/${locale}`
const messages = {
  fr: { missing: 'Page introuvable', failure: 'Une erreur est survenue', description: 'Revenez à l’accueil pour découvrir SILUG XP.', back: 'Retour à l’accueil' },
  en: { missing: 'Page not found', failure: 'Something went wrong', description: 'Return to the home page to explore SILUG XP.', back: 'Back to home' },
  es: { missing: 'Página no encontrada', failure: 'Se ha producido un error', description: 'Vuelve al inicio para descubrir SILUG XP.', back: 'Volver al inicio' },
}[locale]
const missing = props.error.statusCode === 404
const title = missing ? messages.missing : messages.failure
useSeoMeta({ title: `${title} | Silug System`, robots: 'noindex, nofollow' })
useResponseHeader('X-Robots-Tag').value = 'noindex, nofollow'
useHead({ htmlAttrs: { lang: SITE_LANGUAGES[locale] } })
</script>
<template>
  <main class="error-page shell">
    <img src="/images/silug-logo.png" alt="Silug System" width="150" height="59">
    <span class="eyebrow">{{ error.statusCode }}</span>
    <h1>{{ title }}</h1>
    <p>{{ messages.description }}</p>
    <button class="button" @click="clearError({ redirect: home })">{{ messages.back }}</button>
  </main>
</template>
