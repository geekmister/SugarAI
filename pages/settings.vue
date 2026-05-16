<template>
  <div class="p-6 space-y-6">
    <header class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-semibold">设置</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400">主题、语言和系统偏好设置。</p>
      </div>
      <div class="flex items-center gap-3">
        <ThemeToggle />
        <LanguageSwitcher />
      </div>
    </header>

    <div class="grid gap-4 lg:grid-cols-2">
      <div class="page-panel rounded-2xl border p-5 shadow-panel">
        <h2 class="text-lg font-medium mb-3">主题设置</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">切换暗/亮主题，体验 GitHub 风格控制台界面。</p>
      </div>
      <div class="page-panel rounded-2xl border p-5 shadow-panel">
        <h2 class="text-lg font-medium mb-3">语言设置</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">支持中文、英文、日语、韩语。</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ThemeToggle from '@/components/common/ThemeToggle.vue'
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
</script>
