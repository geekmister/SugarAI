<template>
  <header class="flex items-center justify-between border-b border-slate-200/80 bg-[var(--panel)] px-6 py-4 dark:border-slate-700/80 dark:bg-slate-900">
    <div class="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
      <span class="font-medium">AI 控制台</span>
      <span class="hidden sm:inline">|</span>
      <span class="hidden sm:inline">GitHub 风格控制台</span>
    </div>
    <div class="flex items-center gap-3">
      <LanguageSwitcher />
      <ThemeToggle />
    </div>
  </header>
</template>

<script setup lang="ts">
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
import ThemeToggle from '@/components/common/ThemeToggle.vue'
</script>
