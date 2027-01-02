import type { Response } from 'express'

export function sendProblem(
  res: Response,
  status: number,
  title: string,
  detail: string,
) {
  res.status(status).json({
    type: 'about:blank',
    title,
    status,
    detail,
  })
}
