import { createRouter, createWebHistory } from 'vue-router'

import HomeView from './views/HomeView.vue'
import PrivacyView from './views/PrivacyView.vue'
import TermsView from './views/TermsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 96 }
    return { top: 0 }
  },
  routes: [
    { path: '/', redirect: '/en' },
    {
      path: '/:locale(en|fr)',
      children: [
        { path: '', name: 'home', component: HomeView },
        { path: 'privacy', name: 'privacy', component: PrivacyView },
        { path: 'terms', name: 'terms', component: TermsView },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/en' },
  ],
})

export default router
