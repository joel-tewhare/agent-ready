import express from 'express'
import * as Path from 'node:path'

import productRoutes from './routes/products.ts'
import researchRoutes from './routes/research.ts'
import evidenceRoutes from './routes/evidence.ts'
import operatorRoutes from './routes/operator.ts'
import demonstrationRoutes from './routes/demonstration.ts'
import { retailerOpenApi } from './openapi.ts'
import { sendProblem } from './http/errors.ts'
import { requireLocalHost } from './http/local.ts'
import { securityHeaders } from './http/headers.ts'

const server = express()

server.disable('x-powered-by')
server.use(securityHeaders)
server.use(requireLocalHost)
server.use(express.json({ limit: '20kb' }))

server.get('/openapi.json', (_req, res) => {
  res.setHeader('Cache-Control', 'private, no-store')
  res.json(retailerOpenApi)
})

server.use('/api/v1/products', productRoutes)
server.use('/api/v1/research', researchRoutes)
server.use('/api/v1/evidence', evidenceRoutes)
server.use('/api/v1/operator', operatorRoutes)
server.use('/api/v1/demonstration', demonstrationRoutes)

server.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (res.headersSent) {
    next(err)
    return
  }
  const status =
    typeof err === 'object' && err && 'status' in err && typeof err.status === 'number'
      ? err.status
      : 400
  if (status === 413) {
    sendProblem(res, 413, 'Payload too large', 'The request body is too large.')
    return
  }
  sendProblem(res, 400, 'Invalid request', 'The request could not be read.')
})

if (process.env.NODE_ENV === 'production') {
  server.use(express.static(Path.resolve('public')))
  server.use('/assets', express.static(Path.resolve('./dist/assets')))
  server.get('*', (req, res) => {
    res.sendFile(Path.resolve('./dist/index.html'))
  })
}

export default server
