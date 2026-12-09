<script setup>
import { ref } from 'vue'

import SiteFooter from '@/components/SiteFooter.vue'
import SiteHeader from '@/components/SiteHeader.vue'
import { useI18n } from '@/i18n'

const { messages } = useI18n()
const mapMode = ref('week')
const selectedChip = ref(0)

const neighborhoods = [
  { label: 'DEUX PLATEAUX', style: 'top: 16px; left: 42%;' },
  { label: 'COCODY', style: 'top: 80px; left: 16px;' },
  { label: 'RIVIÉRA', style: 'top: 128px; right: 16px;' },
  { label: 'AMBASSADE', style: 'bottom: 16px; left: 16px;' },
]
</script>

<template>
  <SiteHeader page="home" />
  <main>
    <section class="wrap hero">
      <div class="stack">
        <div class="badge">
          <span class="live-dot" aria-hidden="true"><span class="pulse"></span><i class="pulse-core"></i></span>
          {{ messages.home.badge }}
        </div>
        <h1>{{ messages.home.title }}</h1>
        <p class="lead">{{ messages.home.lead }}</p>
        <div class="actions">
          <a class="btn btn-primary" href="#download">
            <span class="material-symbols-outlined" aria-hidden="true">phone_iphone</span>
            {{ messages.home.ios }}
          </a>
          <a class="btn btn-cream" href="#download">
            <span class="material-symbols-outlined" aria-hidden="true">android</span>
            {{ messages.home.android }}
          </a>
          <a class="btn btn-ghost" href="#events">{{ messages.home.tonight }}</a>
        </div>
        <div class="promises">
          <span><span class="material-symbols-outlined" aria-hidden="true">near_me</span>{{ messages.home.radius }}</span>
          <span><span class="material-symbols-outlined" aria-hidden="true">lock</span>{{ messages.home.noPassword }}</span>
          <span><span class="material-symbols-outlined" aria-hidden="true">visibility_off</span>{{ messages.home.locationPrivate }}</span>
        </div>
      </div>

      <div class="phone-col">
        <div class="phone">
          <div class="toast">
            <span class="toast-mark" aria-hidden="true"><i></i></span>
            <div>
              <p>{{ messages.home.toastTitle }}</p>
              <p>{{ messages.home.toastBody }}</p>
            </div>
          </div>
          <div class="device">
            <div class="device-top">
              <div class="tabs" role="tablist" :aria-label="messages.home.mapModes">
                <button
                  v-for="mode in ['vybe', 'week', 'commu']"
                  :key="mode"
                  type="button"
                  role="tab"
                  :aria-selected="mapMode === mode"
                  @click="mapMode = mode"
                >
                  <i v-if="mode === 'vybe'" class="pulse-core" style="position: static; width: 8px; height: 8px"></i>
                  {{ messages.home.tabs[mode] }}
                </button>
              </div>
              <span class="tune" aria-hidden="true"><span class="material-symbols-outlined">tune</span></span>
            </div>
            <div class="map" aria-hidden="true">
              <span v-for="place in neighborhoods" :key="place.label" class="map-label" :style="place.style">
                {{ place.label }}
              </span>
              <div class="pin" style="top: 44px; left: 34%">
                <b style="background: var(--cream); color: var(--ink)">La Fabrique · 3</b>
                <i style="background: var(--orange); border: 2px solid var(--surface)"></i>
              </div>
              <div class="pin" style="top: 112px; left: 12%">
                <b class="tone-theatre">Tue. 8</b>
                <i style="background: var(--on-theatre)"></i>
              </div>
              <div class="pin" style="top: 80px; right: 10%">
                <b style="background: var(--surface-container); color: var(--orange); border: 1px solid var(--line)">Sat. 12</b>
                <i style="background: var(--orange)"></i>
              </div>
              <div class="pin" style="bottom: 40px; left: 28%">
                <b class="tone-commu">Expats · Thu. 10</b>
                <i style="background: var(--on-commu); transform: rotate(45deg); border-radius: 2px"></i>
              </div>
            </div>
            <div class="sheet">
              <div>
                <p class="sheet-kicker">{{ messages.home.sheet.weather }}</p>
                <div class="sheet-head">
                  <h2>{{ messages.home.sheet.titles[mapMode] }}</h2>
                  <span class="see-all">{{ messages.home.sheet.seeAll }}</span>
                </div>
              </div>
              <div class="mini-row">
                <article v-for="card in messages.home.mini" :key="card.title" class="mini">
                  <div class="mini-art" :class="`tone-${card.tone}`">
                    <span>{{ card.when }}</span>
                    <strong>{{ card.kind }}</strong>
                  </div>
                  <div>
                    <p>{{ card.title }}</p>
                    <p>{{ card.meta }}</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="strip">
      <div class="wrap strip-inner">
        <span>{{ messages.home.tastes }}</span>
        <div class="chips">
          <button
            v-for="(chip, index) in messages.home.chips"
            :key="chip"
            type="button"
            class="chip"
            :aria-pressed="selectedChip === index"
            @click="selectedChip = index"
          >
            {{ chip }}
          </button>
        </div>
      </div>
    </section>

    <section id="features" class="wrap section">
      <div class="stack" style="max-width: 40rem; margin-bottom: 56px">
        <p class="kicker">{{ messages.home.featuresEyebrow }}</p>
        <h2>{{ messages.home.featuresTitle }}</h2>
      </div>
      <div class="cards-3">
        <article v-for="feature in messages.home.features" :key="feature.title" class="card">
          <div class="stack" style="gap: 16px">
            <span class="icon-box" :class="`text-${feature.tone}`">
              <span class="material-symbols-outlined" aria-hidden="true">{{ feature.icon }}</span>
            </span>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.body }}</p>
          </div>
          <span class="mono" :class="`text-${feature.tone}`">{{ feature.tag }}</span>
        </article>
      </div>
    </section>

    <section id="events" class="band">
      <div class="wrap section">
        <div class="band-head" style="margin-bottom: 48px; align-items: flex-end">
          <div>
            <p class="kicker">{{ messages.home.eventsEyebrow }}</p>
            <h2>{{ messages.home.eventsTitle }}</h2>
          </div>
          <p class="muted" style="max-width: 28rem">{{ messages.home.eventsLead }}</p>
        </div>
        <div class="events">
          <article v-for="event in messages.home.events" :key="event.title" class="event">
            <div class="poster" :class="`tone-${event.tone}`">
              <span>{{ event.when }}</span>
              <div>
                <small>{{ event.kind }}</small>
                <strong>{{ event.poster }}</strong>
              </div>
            </div>
            <div class="event-body">
              <div>
                <h3>{{ event.title }}</h3>
                <p>{{ event.place }}</p>
              </div>
              <div class="event-foot">
                <span>{{ event.price }}</span>
                <span :class="`text-${event.tone}`">{{ event.aside }}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="communities" class="wrap section">
      <div class="split">
        <div class="stack">
          <p class="kicker" style="color: var(--on-commu)">{{ messages.home.communitiesEyebrow }}</p>
          <h2>{{ messages.home.communitiesTitle }}</h2>
          <p class="lead">{{ messages.home.communitiesLead }}</p>
          <div class="pills">
            <span class="pill mono">{{ messages.home.invite }}</span>
            <span class="pill plain">{{ messages.home.join }}</span>
          </div>
        </div>
        <div class="communities">
          <article v-for="group in messages.home.communities" :key="group.title" class="community">
            <span class="tag" :class="group.tone === 'blue' ? 'tone-commu' : 'tone-ziguehi'">{{ group.badge }}</span>
            <h3>{{ group.title }}</h3>
            <p>{{ group.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <section id="download" class="wrap cta-band">
      <div class="cta">
        <div class="stack" style="gap: 16px">
          <h2>{{ messages.home.ctaTitle }}</h2>
          <p>{{ messages.home.ctaBody }}</p>
        </div>
        <div class="actions">
          <a class="btn btn-primary" href="#download-ios">
            <span class="material-symbols-outlined" aria-hidden="true">phone_iphone</span>
            {{ messages.home.ios }}
          </a>
          <a class="btn btn-cream" href="#download-android">
            <span class="material-symbols-outlined" aria-hidden="true">android</span>
            {{ messages.home.android }}
          </a>
        </div>
      </div>
    </section>
  </main>
  <SiteFooter page="home" />
</template>
