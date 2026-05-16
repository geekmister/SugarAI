<template>
  <div class="p-6 space-y-6">
    <header class="flex flex-col gap-3">
      <h1 class="text-3xl font-semibold">AI 控制台</h1>
      <p class="max-w-2xl text-slate-500 dark:text-slate-400">快速访问会话、任务与模型配置，支持多语言和暗/亮主题。</p>
    </header>

    <section class="grid gap-4 lg:grid-cols-3">
      <div class="page-panel rounded-2xl border p-5 shadow-panel">
        <h2 class="text-lg font-medium mb-3">会话概览</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">当前活跃会话、最近消息和快速入口。</p>
      </div>
      <div class="page-panel rounded-2xl border p-5 shadow-panel">
        <h2 class="text-lg font-medium mb-3">任务监控</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">执行状态、失败重试与任务日志。</p>
      </div>
      <div class="page-panel rounded-2xl border p-5 shadow-panel">
        <h2 class="text-lg font-medium mb-3">模型管理</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400">选择默认模型，设置会话级模型切换。</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts"></script>
