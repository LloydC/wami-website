import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import en from './locales/en'
import fr from './locales/fr'

const catalogs = { en, fr }

export function useI18n() {
  const route = useRoute()
  const router = useRouter()
  const locale = computed(() => (route.params.locale === 'fr' ? 'fr' : 'en'))
  const messages = computed(() => catalogs[locale.value])

  function setLocale(next) {
    if (next !== 'en' && next !== 'fr') return
    router.push({
      name: route.name,
      params: { ...route.params, locale: next },
      hash: route.hash,
    })
  }

  return { locale, messages, setLocale }
}
