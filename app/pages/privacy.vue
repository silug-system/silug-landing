<script setup lang="ts">
import { ArrowDown, ArrowUpRight, Mail, ShieldCheck } from '@lucide/vue'

const { t } = useI18n()
usePageSeo('privacy')

const sections = ['data', 'permissions', 'sharing', 'retention', 'delete-data', 'rights', 'website', 'changes', 'contact'] as const
const dataTypes = ['pairing', 'equipment', 'notifications', 'diagnostics', 'support'] as const
const permissions = ['bluetooth', 'location', 'camera', 'notifications'] as const
const providers = ['hosting', 'push', 'maps', 'diagnostics'] as const
const deletionEmail = computed(() => `mailto:info@silugsystem.com?subject=${encodeURIComponent(t('privacy.sections.delete-data.subject'))}`)
</script>

<template>
  <div class="shell privacy-page">
    <header class="privacy-intro">
      <span class="eyebrow"><ShieldCheck :size="17" /> SILUG SYSTEM</span>
      <h1>{{ t('privacy.title') }}</h1>
      <p class="privacy-description">{{ t('privacy.description') }}</p>
      <p class="privacy-date">{{ t('privacy.updated') }} <time datetime="2026-12-15">{{ t('privacy.date') }}</time></p>
      <a class="text-link privacy-jump" href="#delete-data">{{ t('privacy.deleteLink') }} <ArrowDown :size="16" /></a>
    </header>

    <div class="privacy-layout">
      <aside class="privacy-sidebar">
        <nav :aria-label="t('privacy.contents')" class="privacy-toc">
          <h2>{{ t('privacy.contents') }}</h2>
          <ol>
            <li v-for="section in sections" :key="section"><a :href="`#${section}`">{{ t(`privacy.sections.${section}.title`) }}</a></li>
          </ol>
        </nav>
        <div class="privacy-help">
          <Mail :size="20" aria-hidden="true" />
          <p>{{ t('privacy.question') }}</p>
          <a href="mailto:info@silugsystem.com">info@silugsystem.com</a>
        </div>
      </aside>

      <div class="privacy-body">
        <div class="privacy-summary">
          <ShieldCheck :size="25" aria-hidden="true" />
          <div><h2>{{ t('privacy.summaryTitle') }}</h2><p>{{ t('privacy.summary') }}</p></div>
        </div>

        <section id="data" aria-labelledby="data-heading">
          <h2 id="data-heading">{{ t('privacy.sections.data.title') }}</h2>
          <p>{{ t('privacy.sections.data.intro') }}</p>
          <dl class="privacy-data-list">
            <div v-for="type in dataTypes" :key="type">
              <dt>{{ t(`privacy.sections.data.${type}Label`) }}</dt>
              <dd>{{ t(`privacy.sections.data.${type}`) }}</dd>
            </div>
          </dl>
        </section>

        <section id="permissions" aria-labelledby="permissions-heading">
          <h2 id="permissions-heading">{{ t('privacy.sections.permissions.title') }}</h2>
          <p>{{ t('privacy.sections.permissions.intro') }}</p>
          <ul><li v-for="permission in permissions" :key="permission"><strong>{{ t(`privacy.sections.permissions.${permission}Label`) }}</strong> {{ t(`privacy.sections.permissions.${permission}`) }}</li></ul>
          <p>{{ t('privacy.sections.permissions.controls') }}</p>
        </section>

        <section id="sharing" aria-labelledby="sharing-heading">
          <h2 id="sharing-heading">{{ t('privacy.sections.sharing.title') }}</h2>
          <p>{{ t('privacy.sections.sharing.intro') }}</p>
          <ul><li v-for="provider in providers" :key="provider"><strong>{{ t(`privacy.sections.sharing.${provider}Label`) }}</strong> {{ t(`privacy.sections.sharing.${provider}`) }}</li></ul>
          <p>{{ t('privacy.sections.sharing.legal') }}</p>
          <p>{{ t('privacy.sections.sharing.international') }}</p>
        </section>

        <section id="retention" aria-labelledby="retention-heading">
          <h2 id="retention-heading">{{ t('privacy.sections.retention.title') }}</h2>
          <p>{{ t('privacy.sections.retention.local') }}</p>
          <p>{{ t('privacy.sections.retention.server') }}</p>
          <p>{{ t('privacy.sections.retention.security') }}</p>
        </section>

        <section id="delete-data" class="privacy-deletion" aria-labelledby="deletion-heading">
          <span class="eyebrow">{{ t('privacy.sections.delete-data.label') }}</span>
          <h2 id="deletion-heading">{{ t('privacy.sections.delete-data.title') }}</h2>
          <p>{{ t('privacy.sections.delete-data.intro') }}</p>
          <ol><li v-for="step in ['request', 'identify', 'verify']" :key="step">{{ t(`privacy.sections.delete-data.${step}`) }}</li></ol>
          <a class="button" :href="deletionEmail">{{ t('privacy.sections.delete-data.action') }} <ArrowUpRight :size="17" /></a>
          <a class="privacy-email" href="mailto:info@silugsystem.com">info@silugsystem.com</a>
          <p>{{ t('privacy.sections.delete-data.timing') }}</p>
          <p>{{ t('privacy.sections.delete-data.scope') }}</p>
          <p>{{ t('privacy.sections.delete-data.local') }}</p>
          <p>{{ t('privacy.sections.delete-data.retained') }}</p>
        </section>

        <section id="rights" aria-labelledby="rights-heading">
          <h2 id="rights-heading">{{ t('privacy.sections.rights.title') }}</h2>
          <p>{{ t('privacy.sections.rights.text') }}</p>
          <p>{{ t('privacy.sections.rights.children') }}</p>
        </section>

        <section id="website" aria-labelledby="website-heading">
          <h2 id="website-heading">{{ t('privacy.sections.website.title') }}</h2>
          <p>{{ t('privacy.sections.website.storage') }}</p>
          <p>{{ t('privacy.sections.website.form') }}</p>
          <p>{{ t('privacy.sections.website.video') }} <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">{{ t('privacy.sections.website.google') }}</a>.</p>
        </section>

        <section id="changes" aria-labelledby="changes-heading">
          <h2 id="changes-heading">{{ t('privacy.sections.changes.title') }}</h2>
          <p>{{ t('privacy.sections.changes.text') }}</p>
        </section>

        <section id="contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading">{{ t('privacy.sections.contact.title') }}</h2>
          <p>{{ t('privacy.sections.contact.text') }}</p>
          <address><strong>Silug System</strong><span>Québec, Canada</span><a href="mailto:info@silugsystem.com">info@silugsystem.com</a><a href="tel:+14185738872">+1 (418) 573-8872</a></address>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.privacy-page { max-width:1180px; padding-bottom:90px; }
.privacy-intro { padding-block:65px 45px; border-bottom:1px solid var(--line); }
.privacy-intro h1 { font-size:clamp(38px,5vw,62px); margin-top:22px; }
.privacy-description { max-width:700px; font-size:18px; line-height:1.8; margin-top:24px; }
.privacy-date { font-size:13px; margin-top:22px; }
.privacy-jump { display:inline-flex; align-items:center; gap:10px; margin-top:22px; }
.privacy-layout { display:grid; grid-template-columns:245px minmax(0,1fr); gap:65px; padding-top:45px; align-items:start; }
.privacy-sidebar { position:sticky; top:170px; }
.privacy-toc h2 { font-size:13px; letter-spacing:.08em; text-transform:uppercase; }
.privacy-toc ol { padding-left:20px; margin:18px 0 0; color:var(--muted); font-size:14px; }
.privacy-toc li { padding-left:5px; margin-top:8px; }
.privacy-toc a { display:inline-block; padding-block:4px; }
.privacy-toc a:hover,.privacy-help a:hover { color:var(--orange); }
.privacy-help { margin-top:28px; padding-top:25px; border-top:1px solid var(--line); font-size:13px; }
.privacy-help svg { color:var(--orange); margin-bottom:9px; }
.privacy-help p { margin-bottom:5px; }
.privacy-help a { font-weight:600; overflow-wrap:anywhere; }
.privacy-body { min-width:0; }
.privacy-summary { display:flex; gap:18px; padding:25px; background:var(--surface); border:1px solid var(--line); border-radius:10px; }
.privacy-summary > svg { color:var(--orange); margin-top:3px; }
.privacy-summary h2 { font-size:21px; margin-bottom:12px; }
.privacy-summary p { font-size:15px; }
.privacy-body section { margin-top:42px; }
.privacy-body section > h2 { font-size:27px; line-height:1.3; }
.privacy-body section > p { margin-top:16px; }
.privacy-body ul,.privacy-body ol { padding-left:22px; color:var(--muted); }
.privacy-body li { margin-block:12px; padding-left:5px; }
.privacy-body strong { color:var(--text); font-weight:600; }
.privacy-body p a,.privacy-email,.privacy-body address a { text-decoration:underline; text-underline-offset:4px; text-decoration-color:var(--orange); overflow-wrap:anywhere; }
.privacy-body a:hover { color:var(--orange); }
.privacy-body .button:hover { color:white; }
.privacy-data-list { margin:25px 0 0; }
.privacy-data-list > div { padding:20px 0; border-bottom:1px solid var(--line); }
.privacy-data-list > div:first-child { border-top:1px solid var(--line); }
.privacy-data-list dt { font-weight:600; margin-bottom:8px; }
.privacy-data-list dd { color:var(--muted); margin:0; }
.privacy-body .privacy-deletion { padding:30px; background:var(--orange-soft); border:1px solid var(--orange); border-radius:10px; }
.privacy-deletion h2 { margin-top:12px; }
.privacy-deletion .button { margin-top:5px; }
.privacy-email { display:block; margin-top:14px; font-size:14px; }
.privacy-body address { display:flex; flex-direction:column; align-items:flex-start; gap:7px; margin-top:22px; font-style:normal; color:var(--muted); }
@media(max-width:940px) { .privacy-layout { gap:35px; grid-template-columns:210px minmax(0,1fr); } }
@media(max-width:760px) {
  .privacy-page { padding-bottom:55px; }
  .privacy-intro { padding-block:40px 30px; }
  .privacy-description { font-size:16px; }
  .privacy-layout { grid-template-columns:1fr; gap:30px; padding-top:30px; }
  .privacy-sidebar { position:static; }
  .privacy-toc ol { columns:2; column-gap:25px; }
  .privacy-toc li { break-inside:avoid; }
  .privacy-help { display:none; }
  .privacy-summary { padding:20px; gap:13px; }
  .privacy-body section > h2 { font-size:25px; }
  .privacy-body .privacy-deletion { padding:22px; }
}
@media(max-width:400px) { .privacy-toc ol { columns:1; } .privacy-deletion .button { width:100%; padding-inline:12px; } }
</style>
