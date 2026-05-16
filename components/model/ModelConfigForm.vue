<template>
  <div class="space-y-4">
    <h2 class="text-lg font-semibold">默认模型设置</h2>
    <label class="block text-sm text-slate-600 dark:text-slate-300">
      模型
      <select class="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
        <option>gpt-4</option>
        <option>gpt-4o</option>
        <option>claude-3</option>
      </select>
    </label>
    <label class="block text-sm text-slate-600 dark:text-slate-300">
      温度
      <input type="range" min="0" max="1" step="0.05" class="mt-2 w-full" />
    </label>
  </div>
</template>

<script setup lang="ts"></script>
