<script setup lang="ts">
import { Radar, ShieldCheck, Satellite, BrainCircuit, BellRing, Smartphone } from '@lucide/vue'
const { t } = useI18n()
withDefaults(defineProps<{ full?: boolean }>(), { full: false })
const features = [{ key: 'detection', icon: Radar }, { key: 'deterrence', icon: ShieldCheck }, { key: 'connected', icon: Satellite }, { key: 'intelligence', icon: BrainCircuit }, { key: 'alert', icon: BellRing }, { key: 'control', icon: Smartphone }]
</script>
<template>
  <div class="feature-grid"><article v-for="(feature, index) in full ? features : features.slice(0, 3)" :key="feature.key" v-reveal="{ delay: (index % 3) * 0.07 }" class="feature-card"><div class="feature-icon"><component :is="feature.icon" :size="25" :stroke-width="1.6"/></div><h3>{{ t(`features.${feature.key}Title`) }}</h3><p>{{ t(`features.${feature.key}Text`) }}</p></article></div>
</template>
