<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const english = useRequestURL().pathname.startsWith('/en')
const home = english ? '/en' : '/'
const missing = props.error.statusCode === 404
const title = missing ? (english ? 'Page not found' : 'Page introuvable') : (english ? 'Something went wrong' : 'Une erreur est survenue')
useSeoMeta({ title: `${title} | Silug System`, robots: 'noindex, nofollow' })
useResponseHeader('X-Robots-Tag').value = 'noindex, nofollow'
useHead({ htmlAttrs: { lang: english ? 'en-CA' : 'fr-CA' } })
</script>
<template>
  <main class="error-page shell">
    <img src="/images/silug-logo.png" alt="Silug System" width="150" height="59">
    <span class="eyebrow">{{ error.statusCode }}</span>
    <h1>{{ title }}</h1>
    <p>{{ english ? 'Return to the home page to explore SILUG XP.' : 'Revenez à l’accueil pour découvrir SILUG XP.' }}</p>
    <button class="button" @click="clearError({ redirect: home })">{{ english ? 'Back to home' : 'Retour à l’accueil' }}</button>
  </main>
</template>
