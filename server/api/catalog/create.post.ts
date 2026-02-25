import { getPrisma } from '../../utils/prisma'
import { defineEventHandler, readBody, createError } from 'h3'

export default defineEventHandler(async (event) => {
  interface CatalogItem {
    title: string
    description?: string
    price?: string | number
    image_url?: string
  }

  const body = await readBody<{
    name: string
    rows_per_page: number
    columns_per_page: number
    items: CatalogItem[]
  }>(event)

  if (!body || !body.items) {
    throw createError({ statusCode: 400, statusMessage: "Missing catalog data" })
  }

  try {
    const prisma = getPrisma()
    return await prisma.catalogs.create({
      data: {
        name: body.name,
        rows_per_page: body.rows_per_page,
        columns_per_page: body.columns_per_page,
        catalog_items: {
          create: body.items.map((item) => ({
            title: item.title,
            description: item.description || '',
            // Convert string price from CSV to float
            price: item.price ? parseFloat(item.price.toString()) : 0,
            image_url: item.image_url || ''
          }))
        }
      }
    })
  } catch (error: any) {
    throw createError({ statusCode: 500, statusMessage: error.message })
  }
})
