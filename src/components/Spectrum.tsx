import { useMemo } from 'react'

// Lorentzian peaks [position 0-1, height 0-1, half-width] loosely modelled on a 1H spectrum.
const PEAKS: [number, number, number][] = [
  [0.05, 0.18, 0.004], [0.08, 0.32, 0.003], [0.11, 0.22, 0.005],
  [0.19, 0.42, 0.003], [0.205, 0.55, 0.0025], [0.22, 0.38, 0.003],
  [0.31, 0.16, 0.006], [0.36, 0.26, 0.004], [0.43, 0.12, 0.008],
  [0.52, 0.2, 0.004], [0.555, 0.3, 0.003], [0.6, 0.14, 0.006],
  [0.69, 0.48, 0.0025], [0.705, 0.92, 0.002], [0.72, 0.5, 0.0025],
  [0.8, 0.24, 0.004], [0.86, 0.66, 0.0022], [0.875, 0.34, 0.003], [0.93, 0.12, 0.006],
]

const W = 1200
const H = 120

function buildPath(): string {
  const n = 600
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const x = i / n
    let y = 0
    for (const [p, h, w] of PEAKS) y += h / (1 + ((x - p) / w) ** 2)
    pts.push(`${(x * W).toFixed(1)},${(H - 4 - Math.min(y, 1) * (H - 10)).toFixed(1)}`)
  }
  return `M${pts.join('L')}`
}

interface SpectrumProps {
  className?: string
  animate?: boolean
}

/** Decorative NMR-style spectrum line. Purely presentational. */
export default function Spectrum({ className = '', animate = false }: SpectrumProps) {
  const d = useMemo(buildPath, [])
  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.25}
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        className={animate ? 'animate-draw' : undefined}
      />
    </svg>
  )
}
