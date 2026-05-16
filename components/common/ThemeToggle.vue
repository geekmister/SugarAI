<template>
  <button @click="toggle" class="inline-flex items-center rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
    {{ currentMode === 'dark' ? 'Dark' : 'Light' }}
  </button>
</template>

<script setup lang="ts">
const colorMode = useColorMode()
const currentMode = computed(() => colorMode.value)
const toggle = () => colorMode.preference = colorMode.preference === 'dark' ? 'light' : 'dark'
</script>
