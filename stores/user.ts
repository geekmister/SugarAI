import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    profile: { name: 'Guest' },
    locale: 'zh'
  }),
  actions: {
    setLocale(locale: string) {
      this.locale = locale
    }
  }
})
