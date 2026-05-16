export default defineEventHandler(() => {
  return {
    status: 'ok',
    models: [
      { id: 'gpt-4', name: 'GPT-4' },
      { id: 'gpt-4o', name: 'GPT-4o' },
      { id: 'claude-3', name: 'Claude 3' }
    ]
  }
})
