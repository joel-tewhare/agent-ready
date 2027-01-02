import type { NextFunction, Request, Response } from 'express'

export function securityHeaders(_req: Request, res: Response, next: NextFunction) {
  res.setHeader('Referrer-Policy', 'no-referrer')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.removeHeader('X-Powered-By')
  next()
}

export function noStore(res: Response) {
  res.setHeader('Cache-Control', 'private, no-store')
}
