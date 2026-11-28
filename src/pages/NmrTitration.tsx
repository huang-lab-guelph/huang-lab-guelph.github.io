import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { boundFraction, fitShifts, planSwaps, type Observation } from '../lib/nmrTitration'

const fieldClass = 'mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring'
const panelClass = 'rounded-2xl border border-border bg-card p-5 shadow-organic sm:p-7'
const cellClass = 'whitespace-nowrap px-3 py-2 text-left'
const numberFormat = new Intl.NumberFormat('en', { maximumSignificantDigits: 6, useGrouping: false })
const format = (value: number) => value !== 0 && (Math.abs(value) < 0.001 || Math.abs(value) >= 1e6)
  ? value.toExponential(3) : numberFormat.format(value)
const readNumber = (value: string) => value.trim() === '' ? NaN : Number(value)
const inRange = (value: number) => Number.isFinite(value) && value >= 0 && value <= 1e9 && (value === 0 || value >= 1e-9)

function NumberField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input className={fieldClass} type="number" step="any" min="0" value={value} onChange={event => onChange(event.target.value)} />
    </label>
  )
}

function Curve({ maximum, yMin, yMax, curve, observations = [], label }: {
  maximum: number
  yMin: number
  yMax: number
  curve: (ligand: number) => number
  observations?: Observation[]
  label: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current
    const ctx = element?.getContext('2d')
    if (!element || !ctx) return

    function draw() {
      if (!element || !ctx) return
      const width = element.clientWidth
      if (width === 0) return
      const height = 260
      const ratio = window.devicePixelRatio || 1
      element.width = width * ratio
      element.height = height * ratio
      ctx.scale(ratio, ratio)
      const colors = getComputedStyle(element)
      const color = (token: string) => `hsl(${colors.getPropertyValue(`--${token}`).trim()})`
      const left = width < 420 ? 70 : 84
      const right = width - 24
      const top = 20
      const bottom = height - 47
      const x = (value: number) => left + value / maximum * (right - left)
      const y = (value: number) => bottom - (value - yMin) / (yMax - yMin) * (bottom - top)
      ctx.font = '12px system-ui'
      ctx.lineWidth = 1
      for (let tick = 0; tick <= 4; tick++) {
        const fraction = tick / 4
        const value = yMin + fraction * (yMax - yMin)
        ctx.strokeStyle = color('border')
        ctx.beginPath()
        ctx.moveTo(left, y(value))
        ctx.lineTo(right, y(value))
        ctx.stroke()
        ctx.fillStyle = color('foreground')
        ctx.textAlign = 'right'
        ctx.fillText(format(value), left - 8, y(value) + 4, left - 10)
        ctx.textAlign = 'center'
        ctx.fillText(format(maximum * fraction), x(maximum * fraction), bottom + 18, (right - left) / 4 - 4)
      }
      ctx.fillText('Total ligand (µM)', (left + right) / 2, height - 7)
      ctx.strokeStyle = color('primary')
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(x(0), y(curve(0)))
      for (let index = 1; index <= 160; index++) {
        const ligand = maximum * index / 160
        ctx.lineTo(x(ligand), y(curve(ligand)))
      }
      ctx.stroke()
      ctx.fillStyle = color('foreground')
      for (const point of observations) {
        ctx.beginPath()
        ctx.arc(x(point.ligand), y(point.shift), 4, 0, 2 * Math.PI)
        ctx.fill()
      }
    }

    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(element)
    return () => observer.disconnect()
  }, [maximum, yMin, yMax, curve, observations])

  return (
    <figure className="mt-5">
      <figcaption className="text-sm font-semibold">{label}</figcaption>
      <canvas ref={canvas} className="block h-[260px] w-full" role="img" aria-label={label} />
    </figure>
  )
}

export default function NmrTitration() {
  const [protein, setProtein] = useState('50')
  const [expectedKd, setExpectedKd] = useState('25')
  const [maxLigand, setMaxLigand] = useState('250')
  const [volume, setVolume] = useState('500')
  const [targets, setTargets] = useState('0, 25, 50, 100, 250')
  const [measurements, setMeasurements] = useState('')
  const p = readNumber(protein)
  const kd = readNumber(expectedKd)
  const maximum = readNumber(maxLigand)
  const sampleVolume = readNumber(volume)
  const canSimulate = [p, kd, maximum].every(value => inRange(value) && value > 0)
  const concentrations = targets.trim().split(/[,\s]+/).filter(Boolean).map(readNumber)
  const canPlan = concentrations.length >= 2 && concentrations.length <= 100
    && concentrations.every((value, index) => inRange(value) && (index === 0 || value > concentrations[index - 1]))
    && inRange(sampleVolume) && sampleVolume > 0
  const steps = canPlan ? planSwaps(concentrations, sampleVolume) : []

  const rows = measurements.trim().split(/\r?\n/).filter(row => row.trim()).map(row => row.trim().split(/[,\t ]+/))
  const observations = rows.map(([ligand, shift]) => ({ ligand: readNumber(ligand ?? ''), shift: readNumber(shift ?? '') }))
  const distinct = new Set(observations.map(point => point.ligand)).size
  const canFit = inRange(p) && p > 0 && distinct >= 3 && rows.length <= 500
    && rows.every(row => row.length === 2)
    && observations.every(point => inRange(point.ligand) && inRange(point.shift))
  const fit = canFit ? fitShifts(p, observations) : undefined
  const fitMaximum = fit ? Math.max(...observations.map(point => point.ligand)) : 1
  const predict = (ligand: number) => fit ? fit.baseline + fit.amplitude * boundFraction(p, ligand, fit.kd) : 0
  const fitMin = Math.min(0, predict(0))
  const fitMax = Math.max(0.001, predict(fitMaximum), ...observations.filter(point => Number.isFinite(point.shift)).map(point => point.shift))

  return (
    <div className="nmr-titration mx-auto max-w-5xl space-y-7 px-4 py-10 sm:px-6 print:p-0">
      <header className="print:hidden">
        <Link to="/labbuddy" className="text-sm font-semibold text-primary underline underline-offset-4">LabBuddy</Link>
        <h1 className="mt-3 text-4xl font-bold">NMR Titration Planner</h1>
        <p className="mt-3 text-muted-foreground">Plan a 1:1 binding titration, calculate sample swaps, and fit chemical shift perturbations. Calculations run in your browser.</p>
      </header>

      <section className={`${panelClass} print:hidden`}>
        <h2 className="text-2xl font-semibold">Binding simulation</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <NumberField label="Total protein (µM)" value={protein} onChange={setProtein} />
          <NumberField label="Expected Kd (µM)" value={expectedKd} onChange={setExpectedKd} />
          <NumberField label="Maximum ligand (µM)" value={maxLigand} onChange={setMaxLigand} />
        </div>
        {canSimulate ? (
          <>
            <Curve maximum={maximum} yMin={0} yMax={100} curve={ligand => 100 * boundFraction(p, ligand, kd)} label="Protein bound (%)" />
            <p className="text-sm text-muted-foreground">
              {format(100 * boundFraction(p, maximum, kd))}% bound at {format(maximum)} µM ligand.
            </p>
          </>
        ) : <p className="mt-4 text-sm text-destructive">Enter positive values from 10⁻⁹ to 10⁹ µM.</p>}
      </section>

      <section className={`${panelClass} print:border-0 print:p-0 print:shadow-none`}>
        <h2 className="text-2xl font-semibold"><span className="hidden print:inline">NMR titration </span>Swap plan</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3 print:hidden">
          <NumberField label="Volume per tube (µL)" value={volume} onChange={setVolume} />
          <label className="block text-sm font-semibold sm:col-span-2">
            Target ligand concentrations (µM)
            <input className={fieldClass} value={targets} onChange={event => setTargets(event.target.value)} aria-describedby="target-help" />
          </label>
        </div>
        <p id="target-help" className="mt-3 text-sm text-muted-foreground print:hidden">Enter targets in increasing order, separated by commas or spaces. The first and last targets are the starting concentrations.</p>
        {canPlan ? (
          <>
            <p className="mt-4 text-sm leading-relaxed">
              Prepare tubes A and B with {format(sampleVolume)} µL each at {format(concentrations[0])} and {format(concentrations[concentrations.length - 1])} µM ligand, respectively.
              Use the same protein concentration and buffer in both tubes. Withdraw the listed volume from each tube before exchanging the aliquots. Mix both tubes before measuring or starting the next step.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-secondary">
                  <tr>{['Step', 'Swap per tube (µL)', 'Tube A (µM)', 'Tube B (µM)', 'Measure'].map(label => <th className={cellClass} scope="col" key={label}>{label}</th>)}</tr>
                </thead>
                <tbody>
                  {steps.map((step, index) => (
                    <tr key={index} className="border-b border-border">
                      <th scope="row" className={cellClass}>{index === 0 ? 'Start' : index}</th>
                      <td className={cellClass}>{index === 0 ? '—' : format(step.swap)}</td>
                      <td className={cellClass}>{format(step.a)}</td>
                      <td className={cellClass}>{format(step.b)}</td>
                      <td className={cellClass}>{step.measure.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button type="button" className="mt-5 rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground print:hidden" onClick={() => window.print()}>
              Print bench sheet
            </button>
          </>
        ) : <p className="mt-4 text-sm text-destructive">Enter a positive volume and 2–100 distinct, increasing targets. Nonzero values must be between 10⁻⁹ and 10⁹.</p>}
      </section>

      <section className={`${panelClass} print:hidden`}>
        <h2 className="text-2xl font-semibold">Estimate Kd from chemical shifts</h2>
        <p id="fit-help" className="mt-2 text-sm text-muted-foreground">
          Use CSPs for one resonance under fast exchange. Enter total ligand (µM) and CSP (ppm), one pair per line, with at least three distinct ligand concentrations. The fit uses the total protein concentration above and estimates a baseline and maximum shift.
        </p>
        <label className="mt-4 block text-sm font-semibold">
          Ligand, CSP
          <textarea className={`${fieldClass} font-mono`} rows={6} value={measurements} onChange={event => setMeasurements(event.target.value)} placeholder={'0, 0\n25, 0.059\n50, 0.100\n100, 0.144\n250, 0.178'} aria-describedby="fit-help" />
        </label>
        {fit ? (
          <div className="mt-4">
            {fit.amplitude === 0 ? <p className="text-sm text-destructive">The measurements do not support an increasing 1:1 binding curve.</p> : (
              <>
                <p className="font-semibold">Estimated Kd {format(fit.kd)} µM</p>
                <p className="text-sm text-muted-foreground">Root mean square residual {format(fit.rmse)} ppm</p>
                {fit.weak && <p className="mt-2 text-sm text-destructive">The data may poorly constrain Kd. Measure additional points across the binding transition and toward saturation.</p>}
                <Curve maximum={fitMaximum} yMin={fitMin} yMax={fitMax} curve={predict} observations={observations} label="CSP (ppm), measured points and fitted curve" />
              </>
            )}
          </div>
        ) : measurements.trim() && <p className="mt-4 text-sm text-destructive">Enter a valid positive protein concentration and 3–500 valid pairs, with at least three distinct ligand concentrations. Use nonnegative values.</p>}
      </section>
      <p className="text-sm text-muted-foreground print:hidden">Workflow inspired by the <a className="text-primary underline underline-offset-4" href="https://neev1512.github.io/nmr-titration/?v=2">simulation-guided NMR titration tool</a>.</p>
    </div>
  )
}
