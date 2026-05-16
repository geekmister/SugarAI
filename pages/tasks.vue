<template>
  <div class="p-6 space-y-6">
    <header class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-semibold">任务执行</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400">查看任务状态并管理执行流程。</p>
      </div>
    </header>

    <div class="page-panel rounded-2xl border p-5 shadow-panel">
      <h2 class="text-lg font-medium mb-4">任务看板</h2>
      <TaskBoard />
    </div>
  </div>
</template>

<script setup lang="ts">
import TaskBoard from '@/components/task/TaskBoard.vue'
</script>
