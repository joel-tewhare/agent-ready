import { Router } from 'express'

import * as db from '../db/catalogue.ts'
import { sendProblem } from '../http/errors.ts'
import { readBoundedString } from '../http/validate.ts'

const router = Router()

router.get('/', async (_req, res) => {
  try {
    const products = await db.listProducts()
    res.json({ products })
  } catch (error) {
    console.error(error)
    sendProblem(res, 500, 'Catalogue unavailable', 'The catalogue could not be loaded.')
  }
})

router.get('/search', async (req, res) => {
  try {
    const raw = req.query.q == null ? '' : String(req.query.q)
    if (raw.length > 80) {
      sendProblem(res, 400, 'Invalid search', 'The search query is too long.')
      return
    }
    const query = raw ? readBoundedString(raw, 80) ?? '' : ''
    const products = query ? await db.searchProducts(query) : await db.listProducts()
    res.json({ products, query })
  } catch (error) {
    console.error(error)
    sendProblem(res, 500, 'Search unavailable', 'The search could not be completed.')
  }
})

router.get('/:slug', async (req, res) => {
  try {
    const product = await db.getProductBySlug(req.params.slug)
    if (!product) {
      sendProblem(res, 404, 'Unknown product', 'This product is not in the catalogue.')
      return
    }
    const inventory = await db.getInventory(product.id)
    res.json({ product, inventory })
  } catch (error) {
    console.error(error)
    sendProblem(res, 500, 'Product unavailable', 'The product could not be loaded.')
  }
})

export default router
