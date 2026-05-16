<template>
  <div class="space-y-4">
    <div class="page-panel rounded-2xl border p-4 shadow-panel">
      <div class="space-y-3">
        <div class="text-sm text-slate-500 dark:text-slate-400">AI: 这是示例消息，显示对话内容和代码风格文本。</div>
        <div class="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
          <p>这里是消息内容。支持多语言、模型切换与上下文展示。</p>
        </div>
      </div>
    </div>
    <div class="page-panel rounded-2xl border p-4 shadow-panel">
      <textarea rows="4" class="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" placeholder="输入对话内容..."></textarea>
      <div class="mt-3 flex justify-end">
        <button class="inline-flex items-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200">发送</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>
