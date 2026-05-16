<template>
  <div class="p-6 space-y-6">
    <div class="flex flex-col gap-4 lg:flex-row">
      <div class="w-full lg:w-1/3 page-panel rounded-2xl border p-4 shadow-panel">
        <h2 class="text-lg font-semibold mb-3">会话列表</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">选择会话，查看聊天记录。</p>
      </div>
      <div class="w-full lg:w-2/3 page-panel rounded-2xl border p-4 shadow-panel">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="text-lg font-semibold">对话窗口</h2>
            <p class="text-sm text-slate-500 dark:text-slate-400">当前会话消息流。</p>
          </div>
          <ModelSwitcher />
        </div>
        <ChatPanel />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ChatPanel from '@/components/chat/ChatPanel.vue'
import ModelSwitcher from '@/components/model/ModelSwitcher.vue'
</script>
