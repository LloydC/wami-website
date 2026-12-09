<script setup>
import { useI18n } from '@/i18n'

defineProps({
  page: { type: String, default: 'home' },
})

const { locale, messages } = useI18n()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap footer-bar">
      <div class="footer-brand">
        <RouterLink class="logo small" :to="{ name: 'home', params: { locale } }" :aria-label="messages.nav.home">
          wami
          <span class="logo-dot" aria-hidden="true"><i></i></span>
        </RouterLink>
        <p>{{ messages.footer.tagline }}</p>
      </div>
      <nav class="footer-nav" :aria-label="messages.nav.footer">
        <RouterLink :to="{ name: 'home', params: { locale } }" :aria-current="page === 'home' ? 'page' : undefined">
          {{ messages.nav.homeLink }}
        </RouterLink>
        <RouterLink :to="{ name: 'privacy', params: { locale } }" :aria-current="page === 'privacy' ? 'page' : undefined">
          {{ messages.nav.privacy }}
        </RouterLink>
        <RouterLink :to="{ name: 'terms', params: { locale } }" :aria-current="page === 'terms' ? 'page' : undefined">
          {{ messages.nav.terms }}
        </RouterLink>
      </nav>
    </div>
  </footer>
</template>
