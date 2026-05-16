<template>
  <div class="min-h-screen flex bg-[var(--bg)] text-[var(--text)]">
    <AppShell>
      <slot />
    </AppShell>
  </div>
</template>

<script setup lang="ts">
import AppShell from '@/components/layout/AppShell.vue'
</script>
