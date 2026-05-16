<template>
  <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
    <div class="flex items-center justify-between">
      <h3 class="text-base font-semibold">{{ title }}</h3>
      <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">{{ status }}</span>
    </div>
    <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">示例任务描述，显示任务进度和当前状态。</p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  title: { type: String, required: true },
  status: { type: String, required: true }
})
</script>
