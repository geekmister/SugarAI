export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return {
    status: 'ok',
    data: {
      conversationId: body.conversationId || 'default',
      reply: '这是 AI 的回复，来自模型 ' + (body.modelId || 'gpt-4')
    }
  }
})
