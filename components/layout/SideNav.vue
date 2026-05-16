<template>
  <nav class="space-y-2 text-sm text-slate-600 dark:text-slate-300">
    <NuxtLink to="/" class="block rounded-xl px-4 py-3 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800">控制台首页</NuxtLink>
    <NuxtLink to="/chat" class="block rounded-xl px-4 py-3 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800">对话</NuxtLink>
    <NuxtLink to="/tasks" class="block rounded-xl px-4 py-3 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800">任务</NuxtLink>
    <NuxtLink to="/models" class="block rounded-xl px-4 py-3 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800">模型</NuxtLink>
    <NuxtLink to="/settings" class="block rounded-xl px-4 py-3 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800">设置</NuxtLink>
  </nav>
</template>

<script setup lang="ts"></script>
