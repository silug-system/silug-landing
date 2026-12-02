<script setup lang="ts">
import { ShieldCheck, MapPin, Radio, Bluetooth, Bell } from '@lucide/vue'
const { t } = useI18n()
</script>
<template>
  <div v-reveal class="app-preview">
    <div class="preview-heading"><span class="preview-wordmark">SILUG<span> SYSTEM</span></span><span class="preview-model">XP</span></div>
    <div class="shield-orbit"><ShieldCheck :size="56" :stroke-width="1.2"/></div>
    <h3>{{ t('product.appStatus') }}</h3><p>{{ t('product.appSub') }}</p>
    <div class="preview-features"><span><MapPin :size="18"/>{{ t('product.appLocation') }}</span><span><Radio :size="18"/>{{ t('product.appConnection') }}</span><span><Bluetooth :size="18"/>{{ t('product.appBluetooth') }}</span><span><Bell :size="18"/>{{ t('product.appNotification') }}</span></div>
    <small>{{ t('common.illustration') }}</small>
  </div>
</template>
