export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  return { status: 'ok', updated: body }
})
