import { useId } from 'react'
import { CREAM, WINE_DOT } from '../styles/colors'

const CORK =
  'M6 11c0-1.7 1-2.7 2.7-2.7h10.6c1.7 0 2.7 1 2.7 2.7l-0.9 19.5c0 2.2-1.3 3.5-3.5 3.5h-7.2c-2.2 0-3.5-1.3-3.5-3.5z'
const LEAF =
  'M27 16C24 15 21 13 21.5 10C20 9 20.5 6.5 22.5 6.8C23 4.5 25.5 3 27 4.5C28.5 3 31 4.5 31.5 6.8C33.5 6.5 34 9 32.5 10C33 13 30 15 27 16Z'

/** Temporary logo (final logo still being chosen). */
export function CorkLogo({ size = 32 }: { size?: number }) {
  const clipId = useId()
  const line = {
    stroke: CREAM,
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  }

  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <path d={CORK} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <path d="M0 28q2 1.4 4 0t4 0 4 0 4 0 4 0 4 0 4 0V40H0z" fill={WINE_DOT.rouge} />
      </g>
      <path d={CORK} {...line} />
      <ellipse cx="14" cy="10.2" rx="7.4" ry="1.9" {...line} />
      <path d={LEAF} {...line} />
      <path d="M27 16V6.5M27 12l-3.6-3.2M27 12l3.6-3.2" {...line} strokeWidth={1} />
      <path d="M27 16c-0.6 1.8-2.2 2.6-4.8 2.4" {...line} />
    </svg>
  )
}
