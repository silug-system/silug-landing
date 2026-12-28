<script setup lang="ts">
import { Check, Phone, Copy, ExternalLink, ClipboardCheck } from '@lucide/vue'
const { t } = useI18n()
const form = reactive({ name: '', email: '', phone: '', company: '', city: '', quantity: 1, comments: '', newsletter: false })
const reviewing = ref(false)
const copied = ref(false)
const copyError = ref(false)
const reviewPanel = ref<HTMLElement | null>(null)
const formPanel = ref<HTMLElement | null>(null)
usePageSeo('reservation')
const summary = computed(() => [t('reservation.label'), ...(['name', 'email', 'phone', 'company', 'city', 'quantity'] as const).map(key => `${t(`reservation.${key}`)}: ${form[key] || '—'}`), ...(form.comments ? [`${t('reservation.comments')}:\n${form.comments}`] : []), `${t('reservation.newsletter')} ${t(form.newsletter ? 'reservation.yes' : 'reservation.no')}`].join('\n'))
async function review() { reviewing.value = true; copied.value = false; copyError.value = false; await nextTick(); reviewPanel.value?.focus() }
async function edit() { reviewing.value = false; await nextTick(); formPanel.value?.focus() }
async function copySummary() { try { await navigator.clipboard.writeText(summary.value); copied.value = true; copyError.value = false } catch { copyError.value = true } }
</script>
<template>
  <section class="page-intro shell reservation-intro hero-stage"><HeroBackdrop/><span class="eyebrow">{{ t('reservation.label') }}</span><h1>{{ t('reservation.title') }}</h1><p>{{ t('reservation.description') }}</p></section>
  <div class="shell reservation-grid">
    <aside><div class="price-card"><span class="eyebrow">SILUG XP</span><h2>{{ t('reservation.pricing') }}</h2><div class="price">{{ t('reservation.price') }} <span>{{ t('common.cad') }}</span></div><p>{{ t('common.unit') }}</p><div class="price-service"><Check :size="19"/><strong>{{ t('reservation.firstYear') }}</strong></div><p>{{ t('reservation.monthly') }}</p></div><div class="reservation-help"><p>{{ t('reservation.help') }}</p><a href="tel:+14185738872"><Phone :size="17"/> (418) 573-8872</a></div></aside>
    <section class="form-card">
      <template v-if="!reviewing"><h2 ref="formPanel" tabindex="-1">{{ t('reservation.formTitle') }}</h2><p>{{ t('reservation.formText') }}</p><form @submit.prevent="review"><div class="form-grid"><label class="full-field" for="name">{{ t('reservation.name') }} *<input id="name" v-model.trim="form.name" name="name" autocomplete="name" required maxlength="120"></label><label for="email">{{ t('reservation.email') }} *<input id="email" v-model.trim="form.email" name="email" type="email" autocomplete="email" required maxlength="254"></label><label for="phone">{{ t('reservation.phone') }} *<input id="phone" v-model.trim="form.phone" name="phone" type="tel" autocomplete="tel" required maxlength="40"></label><label class="full-field" for="company">{{ t('reservation.company') }} <span>({{ t('reservation.optional') }})</span><input id="company" v-model.trim="form.company" name="company" autocomplete="organization" maxlength="160"></label><label for="city">{{ t('reservation.city') }} *<input id="city" v-model.trim="form.city" name="city" autocomplete="address-level2" required maxlength="120"></label><label for="quantity">{{ t('reservation.quantity') }} *<input id="quantity" v-model.number="form.quantity" name="quantity" type="number" min="1" max="10000" step="1" required></label><label class="full-field" for="comments">{{ t('reservation.comments') }} <span>({{ t('reservation.optional') }})</span><textarea id="comments" v-model.trim="form.comments" name="comments" rows="5" maxlength="2000" :placeholder="t('reservation.commentsPlaceholder')"/></label></div><label class="checkbox-field" for="newsletter"><input id="newsletter" v-model="form.newsletter" type="checkbox"><span>{{ t('reservation.newsletter') }}</span></label><p class="required-note">* {{ t('reservation.required') }}</p><button class="button w-full" type="submit">{{ t('reservation.prepare') }}</button></form></template>
      <div v-else ref="reviewPanel" tabindex="-1" class="review-panel"><ClipboardCheck class="review-icon" :size="40"/><h2>{{ t('reservation.summaryTitle') }}</h2><p>{{ t('reservation.summaryText') }}</p><pre>{{ summary }}</pre><div class="review-actions"><button type="button" class="button button-outline w-full" @click="copySummary"><Copy :size="17"/>{{ t(copied ? 'reservation.copied' : 'reservation.copy') }}</button><p v-if="copied || copyError" role="status">{{ t(copyError ? 'reservation.copyError' : 'reservation.copied') }}</p><a href="https://silugsystem.com/r%C3%A9servation" target="_blank" rel="noopener noreferrer" class="button w-full">{{ t('reservation.official') }}<ExternalLink :size="17"/></a><button type="button" class="text-link" @click="edit">{{ t('reservation.edit') }}</button></div></div>
    </section>
  </div>
  <section class="section shell steps-section"><span class="eyebrow">SILUG XP</span><h2>{{ t('reservation.stepsTitle') }}</h2><div class="steps-grid"><article v-for="step in 4" :key="step"><span class="step-mark"><Check :size="19"/></span><h3>{{ t(`reservation.step${step}Title`) }}</h3><p>{{ t(`reservation.step${step}Text`) }}</p></article></div></section>
</template>
