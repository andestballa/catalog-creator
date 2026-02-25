import { z } from 'zod'

const bodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

export default defineEventHandler(async (event) => {
  const { email, password } =
    await readValidatedBody(event, bodySchema.parse)

  if (email === 'admin@admin.com' && password === 'iamtheadmin') {
    const session = await useSession(event, { password: '' })

    await session.update({
      user: { name: 'John Doe' },
    })

    return {}
  }

  throw createError({
    statusCode: 401,
    statusMessage: 'Bad credentials',
  })
})
