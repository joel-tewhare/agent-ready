import { Router } from 'express'

import * as db from '../db/catalogue.ts'

const router = Router()

router.get('/', async (_req, res) => {
  try {
    const products = await db.listProducts()
    res.json({ products })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'The catalogue could not be loaded.' })
  }
})

router.get('/search', async (req, res) => {
  try {
    const query = String(req.query.q ?? '')
    const products = query ? await db.searchProducts(query) : await db.listProducts()
    await db.addActivity({
      sessionId: null,
      kind: 'search',
      summary: query
        ? `Catalogue searched for “${query}”. ${products.length} ${
            products.length === 1 ? 'product' : 'products'
          } returned.`
        : `Catalogue listed. ${products.length} ${
            products.length === 1 ? 'product' : 'products'
          } returned.`,
      outcome: 'recorded',
    })
    res.json({ products, query })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'The search could not be completed.' })
  }
})

router.get('/:slug', async (req, res) => {
  try {
    const product = await db.getProductBySlug(req.params.slug)
    if (!product) {
      res.status(404).json({ message: 'This product is not in the catalogue.' })
      return
    }
    const inventory = await db.getInventory(product.id)
    res.json({ product, inventory })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'The product could not be loaded.' })
  }
})

export default router
