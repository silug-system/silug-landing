<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>
<template>
  <aside class="announcement" :aria-label="t('announcement.label')">
    <NuxtLink :to="`${localePath('/reservation')}#published-offer`" class="shell announcement-link">
      <span class="announcement-offer"><span class="announcement-badge">−30 %</span>{{ t('announcement.title') }}</span>
      <span class="announcement-date">{{ t('announcement.ended') }}</span>
      <span class="announcement-cta">{{ t('announcement.details') }}</span>
    </NuxtLink>
  </aside>
</template>
