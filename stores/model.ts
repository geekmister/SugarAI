import { defineStore } from 'pinia'

export const useModelStore = defineStore('model', {
  state: () => ({
    models: [
      { id: 'gpt-4', name: 'GPT-4' },
      { id: 'gpt-4o', name: 'GPT-4o' },
      { id: 'claude-3', name: 'Claude 3' }
    ] as Array<{ id: string; name: string }>,
    defaultModelId: 'gpt-4'
  }),
  actions: {
    setDefaultModel(id: string) {
      this.defaultModelId = id
    }
  }
})
