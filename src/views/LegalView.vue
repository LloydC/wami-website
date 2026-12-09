<script setup>
import { computed } from 'vue'

import SiteFooter from '@/components/SiteFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import { useI18n } from '@/i18n'

const props = defineProps({
  page: { type: String, required: true },
})

const { messages } = useI18n()
const copy = computed(() => messages.value[props.page])

function withContact(section) {
  if (!section.contact) return section.body
  const [before, after] = section.body.split(section.contact)
  return { before, after }
}
</script>

<template>
  <SiteHeader :page="page" />
  <main class="wrap page">
    <header class="page-head">
      <p class="kicker">{{ copy.eyebrow }}</p>
      <h1>{{ copy.title }}</h1>
      <p class="updated">{{ copy.updated }}</p>
    </header>

    <section
      v-if="copy.commitments"
      class="commitments"
      :aria-label="copy.commitmentsLabel"
    >
      <article v-for="item in copy.commitments" :key="item.title" class="commitment">
        <span class="material-symbols-outlined" aria-hidden="true">{{ item.icon }}</span>
        <h2>{{ item.title }}</h2>
        <p>{{ item.body }}</p>
      </article>
    </section>

    <div class="legal">
      <aside class="toc">
        <h2>{{ copy.toc }}</h2>
        <nav :aria-label="copy.tocLabel">
          <a v-for="section in copy.sections" :key="section.id" :href="`#${section.id}`">
            {{ section.title }}
          </a>
        </nav>
      </aside>
      <div class="sections">
        <section
          v-for="section in copy.sections"
          :id="section.id"
          :key="section.id"
          :class="{ 'contact-card': section.contact }"
        >
          <h2>{{ section.title }}</h2>
          <p v-if="section.contact">{{ withContact(section).before }}<a :href="`mailto:${section.contact}`">{{ section.contact }}</a>{{ withContact(section).after }}</p>
          <p v-else>{{ section.body }}</p>
        </section>
      </div>
    </div>
  </main>
  <SiteFooter :page="page" />
</template>
