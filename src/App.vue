<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'

import { useI18n } from '@/i18n'

const route = useRoute()
const { locale, messages } = useI18n()

watch(
  [locale, () => route.name, messages],
  () => {
    const titles = {
      home: messages.value.meta.homeTitle,
      privacy: messages.value.meta.privacyTitle,
      terms: messages.value.meta.termsTitle,
    }
    document.title = titles[route.name] ?? messages.value.meta.homeTitle
    document.documentElement.lang = locale.value
  },
  { immediate: true },
)
</script>

<template>
  <RouterView />
</template>
