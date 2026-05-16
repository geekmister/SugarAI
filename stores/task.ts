import { defineStore } from 'pinia'

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [] as Array<{ id: string; title: string; status: string }> 
  }),
  actions: {
    addTask(task: { id: string; title: string; status: string }) {
      this.tasks.push(task)
    }
  }
})
