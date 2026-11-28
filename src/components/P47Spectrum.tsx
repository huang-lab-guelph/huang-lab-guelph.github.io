import spectrum from '@/data/p47-hsqc.json'

/*
 * 1H-15N amide peak map of full-length p47 from the lab's own assignments (BMRB 53127).
 * Peak positions are the deposited chemical shifts; the contour shape is drawn, not measured.
 * Teal: residues in the folded UBA, SEP and UBX domains. Gold: the disordered linkers, whose
 * peaks crowd into the narrow 1H window typical of intrinsically disordered regions.
 */

const H = { from: 10.3, to: 5.3 } // 1H runs right to left, as on a spectrometer
const N = { from: 103, to: 132 } // 15N runs top to bottom
const SIZE = 1000
const M = { l: 110, r: 20, t: 20, b: 112 }
const PW = SIZE - M.l - M.r
const PH = SIZE - M.t - M.b

const x = (h: number) => M.l + ((H.from - h) / (H.from - H.to)) * PW
const y = (n: number) => M.t + ((n - N.from) / (N.to - N.from)) * PH

const RX = (0.042 / (H.from - H.to)) * PW
const RY = (0.5 / (N.to - N.from)) * PH
const CONTOURS = [1, 0.64, 0.32]

const folded = (r: number) => spectrum.folded.some(([a, b]) => r >= a && r <= b)
const hTicks = [10, 9, 8, 7, 6]
const nTicks = [105, 110, 115, 120, 125, 130]

export default function P47Spectrum() {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
      <g className="text-border" stroke="currentColor" strokeWidth={1} vectorEffect="non-scaling-stroke">
        {hTicks.map((t) => (
          <line key={`h${t}`} x1={x(t)} x2={x(t)} y1={M.t} y2={M.t + PH} strokeDasharray="2 6" />
        ))}
        {nTicks.map((t) => (
          <line key={`n${t}`} x1={M.l} x2={M.l + PW} y1={y(t)} y2={y(t)} strokeDasharray="2 6" />
        ))}
        <rect x={M.l} y={M.t} width={PW} height={PH} fill="none" className="text-foreground/30" stroke="currentColor" />
      </g>

      <g className="fill-muted-foreground font-mono" fontSize={30}>
        {hTicks.map((t) => (
          <text key={`ht${t}`} x={x(t)} y={M.t + PH + 42} textAnchor="middle">
            {t}
          </text>
        ))}
        {nTicks.map((t) => (
          <text key={`nt${t}`} x={M.l - 16} y={y(t) + 10} textAnchor="end">
            {t}
          </text>
        ))}
        <text x={M.l + PW / 2} y={SIZE - 14} textAnchor="middle" fontSize={28} letterSpacing={2}>
          ¹H (ppm)
        </text>
        <text x={26} y={M.t + PH / 2} textAnchor="middle" fontSize={28} letterSpacing={2} transform={`rotate(-90 26 ${M.t + PH / 2})`}>
          ¹⁵N (ppm)
        </text>
      </g>

      <g fill="none" strokeWidth={1.4} vectorEffect="non-scaling-stroke">
        {spectrum.peaks.map(([r, h, n]) => {
          const cls = folded(r) ? 'stroke-primary' : 'stroke-accent'
          return (
            <g key={r} className={`${cls} animate-peak`} style={{ animationDelay: `${300 + (r / 370) * 1400}ms` }}>
              {CONTOURS.map((k) => (
                <ellipse key={k} cx={x(h)} cy={y(n)} rx={RX * k} ry={RY * k} opacity={0.45 + (1 - k) * 0.55} />
              ))}
            </g>
          )
        })}
      </g>
    </svg>
  )
}
