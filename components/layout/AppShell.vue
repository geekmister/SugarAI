<template>
  <div class="flex min-h-screen w-full">
    <aside class="w-72 border-r border-slate-200/80 bg-[var(--panel)] p-4 dark:border-slate-700/80 dark:bg-slate-900">
      <div class="mb-8">
        <span class="text-xl font-semibold">SugarAI</span>
      </div>
      <SideNav />
    </aside>
    <main class="flex-1 p-0 bg-[var(--bg)]">
      <TopBar />
      <div class="min-h-[calc(100vh-64px)]"> <slot /></div>
    </main>
  </div>
</template>

<script setup lang="ts">
import SideNav from '@/components/layout/SideNav.vue'
import TopBar from '@/components/layout/TopBar.vue'
</script>
