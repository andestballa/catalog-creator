// Use the relative path to where your generated folder actually is
import pkg from '@prisma/client'
import { useRuntimeConfig } from '#imports'
const { PrismaClient } = pkg

const globalForPrisma = globalThis as unknown as {
  prisma: InstanceType<typeof PrismaClient> | undefined
}

export function getPrisma() {
  if (globalForPrisma.prisma) {
    return globalForPrisma.prisma
  }

  // grab runtime config from Nuxt (loads from .env automatically)
  const config = useRuntimeConfig()
  const url = config.databaseUrl || process.env.DATABASE_URL
  console.log('>>> getPrisma runtime url', url)

  if (!url) {
    throw new Error('DATABASE_URL must be set before creating PrismaClient')
  }
  // ensure environment variable is populated for Prisma internals
  process.env.DATABASE_URL = url

  const client = new PrismaClient()
  if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = client
  }
  return client
}