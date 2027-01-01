import type { ReactNode } from 'react'

export default function AssistantShell({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="environment environment-assistant">
      <div className="assistant-chrome">
        <span className="assistant-mark" aria-hidden="true" />
        <p>Personal assistant · Simulated</p>
      </div>
      <div className="assistant-body">{children}</div>
    </div>
  )
}
