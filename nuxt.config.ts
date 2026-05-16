import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  ssr: true,
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt', '@nuxtjs/color-mode', '@nuxtjs/i18n'],
  css: ['@/assets/css/tailwind.css'],
  tailwindcss: {
    viewer: false
  },
  colorMode: {
    classSuffix: ''
  },
  i18n: {
    locales: [
      { code: 'zh', iso: 'zh-CN', file: 'zh.json', name: '中文' },
      { code: 'en', iso: 'en-US', file: 'en.json', name: 'English' },
      { code: 'ja', iso: 'ja-JP', file: 'ja.json', name: '日本語' },
      { code: 'ko', iso: 'ko-KR', file: 'ko.json', name: '한국어' }
    ],
    defaultLocale: 'zh',
    strategy: 'prefix_except_default',
    lazy: true,
    langDir: 'locales/',
    vueI18n: 'i18n.config'
  },
  app: {
    head: {
      title: 'SugarAI Console',
      meta: [
        { name: 'description', content: 'AI 控制台，支持对话、任务执行、模型管理、多语言和暗/亮主题。' }
      ]
    }
  }
})
