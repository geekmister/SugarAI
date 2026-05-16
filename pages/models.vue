<template>
  <div class="p-6 space-y-6">
    <header class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-semibold">模型配置</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400">管理默认模型和会话级模型设置。</p>
      </div>
    </header>

    <div class="grid gap-4 lg:grid-cols-2">
      <div class="page-panel rounded-2xl border p-5 shadow-panel">
        <ModelConfigForm />
      </div>
      <div class="page-panel rounded-2xl border p-5 shadow-panel">
        <ModelSceneSelector />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ModelConfigForm from '@/components/model/ModelConfigForm.vue'
import ModelSceneSelector from '@/components/model/ModelSceneSelector.vue'
</script>
