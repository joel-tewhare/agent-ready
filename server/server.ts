import express from 'express'
import * as Path from 'node:path'

import productRoutes from './routes/products.ts'
import researchRoutes from './routes/research.ts'

const server = express()

server.use(express.json())

server.use('/api/v1/products', productRoutes)
server.use('/api/v1/research', researchRoutes)

if (process.env.NODE_ENV === 'production') {
  server.use(express.static(Path.resolve('public')))
  server.use('/assets', express.static(Path.resolve('./dist/assets')))
  server.get('*', (req, res) => {
    res.sendFile(Path.resolve('./dist/index.html'))
  })
}

export default server
