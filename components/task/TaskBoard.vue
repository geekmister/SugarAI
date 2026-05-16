<template>
  <div class="space-y-4">
    <TaskCard title="数据同步任务" status="运行中" />
    <TaskCard title="报告生成" status="待执行" />
    <TaskCard title="监控巡检" status="已完成" />
  </div>
</template>

<script setup lang="ts">
import TaskCard from '@/components/task/TaskCard.vue'
</script>
