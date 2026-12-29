import { createMemoryHistory, createRouter } from 'vue-router'
import { MainPage, SettingsPage } from '@/pages'
import { EPages } from '@/shared'

const router = createRouter({
  history: createMemoryHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'mainPage',
      component: MainPage,
      path: EPages.MAIN_PAGE,
    },
    {
      name: 'settings',
      component: SettingsPage,
      path: EPages.SETTINGS_PAGE,
    },
  ],
})

export default router
