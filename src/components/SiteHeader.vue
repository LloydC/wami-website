<script setup>
import { useI18n } from '@/i18n'

defineProps({
  page: { type: String, default: 'home' },
})

const { locale, messages, setLocale } = useI18n()
</script>

<template>
  <header class="site-header">
    <div class="wrap header-bar">
      <RouterLink class="logo" :to="{ name: 'home', params: { locale } }" :aria-label="messages.nav.home">
        wami
        <span class="logo-dot" aria-hidden="true"><span></span><i></i></span>
      </RouterLink>

      <nav class="nav" :aria-label="messages.nav.primary">
        <a v-if="page === 'home'" href="#features">{{ messages.nav.features }}</a>
        <RouterLink v-else :to="{ name: 'home', params: { locale }, hash: '#features' }">
          {{ messages.nav.features }}
        </RouterLink>
        <RouterLink :to="{ name: 'privacy', params: { locale } }" :aria-current="page === 'privacy' ? 'page' : undefined">
          {{ messages.nav.privacy }}
        </RouterLink>
        <RouterLink :to="{ name: 'terms', params: { locale } }" :aria-current="page === 'terms' ? 'page' : undefined">
          {{ messages.nav.terms }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <div class="lang" role="group" :aria-label="messages.nav.language">
          <button type="button" :aria-pressed="locale === 'en'" @click="setLocale('en')">EN</button>
          <button type="button" :aria-pressed="locale === 'fr'" @click="setLocale('fr')">FR</button>
        </div>
        <RouterLink class="btn btn-primary compact" :to="{ name: 'home', params: { locale }, hash: '#download' }">
          {{ messages.nav.getApp }}
        </RouterLink>
      </div>
    </div>
  </header>
</template>
