import { defineStore } from 'pinia'

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [] as Array<{ id: string; title: string }>,
    currentConversationId: 'default',
    messages: [] as Array<{ role: string; content: string }>
  }),
  actions: {
    setConversation(id: string) {
      this.currentConversationId = id
    },
    sendMessage(content: string) {
      this.messages.push({ role: 'user', content })
    }
  }
})
