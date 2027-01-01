import type { ContextId } from '../lib/contexts.ts'

export default function ContextIcon({
  id,
  size = 22,
}: {
  id: ContextId
  size?: number
}) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }

  if (id === 'direct') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.2" />
        <path d="M3.8 12h16.4M12 3.8c2.4 2.6 3.6 5.4 3.6 8.2S14.4 17.6 12 20.2C9.6 17.6 8.4 14.8 8.4 12S9.6 6.4 12 3.8Z" />
      </svg>
    )
  }

  if (id === 'referred') {
    return (
      <svg {...common}>
        <path d="M8 8h9.5v9.5" />
        <path d="M17.5 8 7 18.5" />
      </svg>
    )
  }

  if (id === 'delegated') {
    return (
      <svg {...common}>
        <rect x="5" y="8" width="14" height="10" rx="2" />
        <path d="M9 8V6.8A3 3 0 0 1 15 6.8V8" />
        <circle cx="12" cy="13" r="1.2" />
      </svg>
    )
  }

  if (id === 'mediated') {
    return (
      <svg {...common}>
        <rect x="4.5" y="6" width="15" height="12" rx="1.6" />
        <path d="M4.5 10h15" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="M8.2 13.2 6.4 15a2.4 2.4 0 0 0 3.4 3.4l1.6-1.6" />
      <path d="M15.8 10.8 17.6 9a2.4 2.4 0 0 0-3.4-3.4L12.6 7.2" />
      <path d="M9.4 14.6 14.6 9.4" />
    </svg>
  )
}
