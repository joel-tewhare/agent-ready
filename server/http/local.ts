import type { NextFunction, Request, Response } from 'express'

const thisComputer = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i

export function requireLocalHost(req: Request, res: Response, next: NextFunction) {
  if (thisComputer.test(req.headers.host ?? '')) {
    next()
    return
  }

  res.status(403).json({
    type: 'about:blank',
    title: 'Not local',
    status: 403,
    detail: 'This demonstration answers requests addressed to this computer only.',
  })
}
