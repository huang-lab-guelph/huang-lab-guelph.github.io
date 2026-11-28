export function boundFraction(protein: number, ligand: number, kd: number) {
  const scale = Math.max(protein, ligand, kd)
  const p = protein / scale
  const l = ligand / scale
  const k = kd / scale
  const sum = p + l + k
  return 2 * l / (sum + Math.sqrt((p - l) ** 2 + k * (2 * (p + l) + k)))
}

export function planSwaps(targets: number[], volume: number) {
  let left = 1
  let right = targets.length - 2
  let a = targets[0]
  let b = targets[targets.length - 1]
  const steps = [{ swap: 0, a, b, measure: ['A₀', 'B₀'] }]

  while (left <= right) {
    const gap = b - a
    const towardA = (targets[left] - a) / gap
    const towardB = (b - targets[right]) / gap
    const fraction = Math.min(towardA, towardB)
    const step = steps.length
    const measure: string[] = []
    a += gap * fraction
    b -= gap * fraction
    const tolerance = 1e-12 * Math.max(towardA, towardB)
    if (towardA - fraction <= tolerance) {
      measure.push(`A${step}`)
      left++
    }
    if (towardB - fraction <= tolerance && left <= right) {
      measure.push(`B${step}`)
      right--
    }
    steps.push({ swap: volume * fraction, a, b, measure })
  }
  return steps
}

export type Observation = { ligand: number; shift: number }

export function fitShifts(protein: number, observations: Observation[]) {
  const count = observations.length
  const averageShift = observations.reduce((sum, point) => sum + point.shift, 0) / count
  const scale = Math.max(protein, ...observations.map(point => point.ligand))
  const smallest = Math.min(protein, ...observations.filter(point => point.ligand > 0).map(point => point.ligand))
  const minimum = Math.log(smallest) - Math.log(1e5)
  const maximum = Math.log(scale) + Math.log(1e5)
  const increment = (maximum - minimum) / 300

  function evaluate(logKd: number) {
    const kd = Math.exp(logKd)
    const fractions = observations.map(point => boundFraction(protein, point.ligand, kd))
    const averageFraction = fractions.reduce((sum, value) => sum + value, 0) / count
    const variance = fractions.reduce((sum, value) => sum + (value - averageFraction) ** 2, 0)
    const covariance = fractions.reduce(
      (sum, value, index) => sum + (value - averageFraction) * (observations[index].shift - averageShift), 0,
    )
    const amplitude = variance > 0 ? Math.max(0, covariance / variance) : 0
    const baseline = averageShift - amplitude * averageFraction
    const error = fractions.reduce(
      (sum, value, index) => sum + (baseline + amplitude * value - observations[index].shift) ** 2, 0,
    )
    return { kd, amplitude, baseline, error }
  }

  const profile = Array.from({ length: 301 }, (_, index) => evaluate(minimum + index * increment))
  const bestIndex = profile.reduce((best, fit, index) => fit.error < profile[best].error ? index : best, 0)
  let low = minimum + Math.max(0, bestIndex - 1) * increment
  let high = minimum + Math.min(300, bestIndex + 1) * increment
  for (let index = 0; index < 35; index++) {
    const first = (2 * low + high) / 3
    const second = (low + 2 * high) / 3
    if (evaluate(first).error < evaluate(second).error) high = second
    else low = first
  }

  const fit = evaluate((low + high) / 2)
  const spread = Math.max(...observations.map(point => point.shift)) - Math.min(...observations.map(point => point.shift))
  const threshold = Math.hypot(Math.sqrt(fit.error / count), 0.02 * spread)
  const similar = profile.filter(point => Math.sqrt(point.error / count) <= threshold)
  return {
    ...fit,
    rmse: Math.sqrt(fit.error / count),
    weak: count === 3 || bestIndex === 0 || bestIndex === 300
      || fit.amplitude === 0
      || similar[similar.length - 1]?.kd / similar[0]?.kd > 10,
  }
}
