// A model owns the mutable state for one run. The controller supplies an integer
// frame and a seeded random stream so resetting or seeking replays the same trial.
export const subjects = [
  'Computational math|Beräkningsmatematik|Υπολογιστικά μαθηματικά',
  'Probability|Sannolikhet|Πιθανότητες',
  'Statistics|Statistik|Στατιστική',
  'Physics|Fysik|Φυσική',
  'Numerical methods|Numeriska metoder|Αριθμητικές μέθοδοι',
  'Chaos & complexity|Kaos och komplexitet|Χάος και πολυπλοκότητα',
  'Human biology|Människans biologi|Βιολογία του ανθρώπου',
]
export const accents = ['#b8a4ff', '#ffd456', '#f8a7cd', '#70cef9', '#ff9973', '#75dfbb', '#ff928d']
export const colors = ['#6deaff', '#ffce60', '#ff83b0', '#94f3b3', '#bb9bff', '#ff9973']
export const [blue, gold, pink, green, purple] = colors
export const tau = 2 * Math.PI
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const seq = <T>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i))
export const sum = (a: number[]) => a.reduce((s, v) => s + v, 0)
export const mean = (a: number[]) => sum(a) / a.length
export function variance(a: number[]) {
  const m = mean(a)
  return mean(a.map((v) => (v - m) ** 2))
}
export const sd = (a: number[]) => Math.sqrt(variance(a))
export function quantile(sorted: number[], q: number) {
  const i = (sorted.length - 1) * q,
    j = Math.floor(i)
  return sorted[j] + (i - j) * (sorted[Math.ceil(i)] - sorted[j])
}
export const sort = (a: number[]) => [...a].sort((a, b) => a - b)
export function random(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0
    return (s + 0.5) / 4294967296
  }
}
export type Rng = () => number
export const normal = (r: Rng) => Math.sqrt(-2 * Math.log(r())) * Math.cos(tau * r())
export function histogram(a: number[], n: number, lo: number, hi: number) {
  const bins = Array<number>(n).fill(0)
  for (const x of a) if (x >= lo && x <= hi) bins[Math.min(n - 1, Math.floor(((x - lo) * n) / (hi - lo)))]++
  return bins
}
export function fmt(v: number) {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  return Math.abs(v) >= 1e5 || Math.abs(v) < 0.001 ? v.toExponential(2) : String(+v.toPrecision(4))
}
export function rk4(y: number[], dt: number, f: (y: number[]) => number[]) {
  const step = (v: number[], d: number) => y.map((x, i) => x + d * v[i])
  const a = f(y),
    b = f(step(a, dt / 2)),
    c = f(step(b, dt / 2)),
    d = f(step(c, dt))
  return y.map((x, i) => x + (dt * (a[i] + 2 * b[i] + 2 * c[i] + d[i])) / 6)
}
export type Point = [number, number]
export const curve = (lo: number, hi: number, f: (x: number) => number, n = 180) =>
  seq<Point>(n + 1, (i) => {
    const x = lo + ((hi - lo) * i) / n
    return [x, f(x)]
  })
export const indexed = (a: number[]) => a.map<Point>((v, i) => [i, v])
export const span = (values: number[], pad = 0.1): Point => {
  const a = Math.min(...values),
    b = Math.max(...values),
    p = (b - a || 1) * pad
  return [a - p, b + p]
}

export interface Param {
  name: string
  min: number
  value: number
  max: number
  step: number
  choices?: string[]
  visible?: (values: number[]) => boolean
}
export const p = (
  name: string,
  min: number,
  value: number,
  max: number,
  step = 1,
  visible?: Param['visible'],
): Param => ({ name, min, value, max, step, visible })
export const options = (name: string, choices: string[], value = 0): Param => ({
  ...p(name, 0, value, choices.length - 1),
  choices,
})
export type Reading = [string, number | string, string?]
export type Model = (values: number[], rng: Rng) => (g: Graph, t: number) => Reading[]
export interface Lab {
  group: number
  id: string
  name: string
  note: string
  formula: string
  params: Param[]
  model: Model
  steps: number
  start: number
  fps: number
  derivation?: string
  theory?: string
  history?: string
}
export function lab(
  group: number,
  id: string,
  name: string,
  note: string,
  formula: string,
  params: Param[],
  model: Model,
  steps = 240,
  start = 0,
  fps = 20,
): Lab {
  return { group, id, name, note, formula, params, model, steps, start, fps }
}
export const trials = 'Trials|Försök|Δοκιμές'
export const freq = 'Frequency|Frekvens|Συχνότητα'
export const average = 'Mean|Medelvärde|Μέση τιμή'
export const error = 'Error|Fel|Σφάλμα'
export const speed = 'Speed|Fart|Ταχύτητα'
export const energy = 'Energy|Energi|Ενέργεια'
export const time = 'Time|Tid|Χρόνος'
export const method = 'Method|Metod|Μέθοδος'
export const size = 'Sample size|Stickprovsstorlek|Μέγεθος δείγματος'
export const stepsize = 'Time step|Tidssteg|Χρονικό βήμα'
export const count = 'Count|Antal|Πλήθος'
export const theory = 'Theory|Teori|Θεωρία'
export const observed = 'Observed|Observerat|Παρατήρηση'
export const unstable = 'Unstable|Instabil|Αστάθεια'
export const varianceName = 'Variance|Varians|Διακύμανση'
export const scaleName = 'Scale|Skala|Κλίμακα'
export const density = 'Density|Täthet|Πυκνότητα'
export const rate = 'Rate|Takt|Ρυθμός'
export const distance = 'Distance|Avstånd|Απόσταση'
export const angle = 'Angle|Vinkel|Γωνία'
export const population = 'Population|Population|Πληθυσμός'
export const level = 'Level|Nivå|Επίπεδο'
export const seedLabel = 'Seed|Frö|Σπόρος'
export const local = (s: string, i: number) => s.split('|')[i] ?? s.split('|')[0]
export const PI = Math.PI
export const rgb = (h: number, l = 60) => `hsl(${h} 90% ${l}%)`

// Fixed logical units let the same canvas scale from a phone to a high-DPI display.
export class Graph {
  x0 = 0
  x1 = 600
  y0 = 400
  y1 = 0
  left = 0
  top = 0
  w = 600
  h = 400
  drag?: (x: number, y: number, first: boolean) => void
  ctx: CanvasRenderingContext2D
  lang: number
  constructor(ctx: CanvasRenderingContext2D, lang = 0) {
    this.ctx = ctx
    this.lang = lang
  }
  reset() {
    this.drag = undefined
    this.box()
    this.rect(0, 0, 600, 400, '#131629')
    for (let i = 0; i < 600; i += 40) {
      this.line(i, 0, i, 400, '#ffffff0d', 1)
      if (i < 400) this.line(0, i, 600, i, '#ffffff0d', 1)
    }
  }
  box(x0 = 0, x1 = 600, y0 = 400, y1 = 0, left = 0, top = 0, w = 600, h = 400) {
    Object.assign(this, { x0, x1, y0, y1, left, top, w, h })
  }
  X(x: number) {
    return this.left + ((x - this.x0) / (this.x1 - this.x0)) * this.w
  }
  Y(y: number) {
    return this.top + this.h - ((y - this.y0) / (this.y1 - this.y0)) * this.h
  }
  axes(x0: number, x1: number, y0: number, y1: number, left = 64, top = 26, w = 496, h = 324) {
    this.box(x0, x1, y0, y1, left, top, w, h)
    for (let i = 0; i <= 4; i++) {
      const x = left + (w * i) / 4,
        y = top + (h * i) / 4
      this.line(x, top, x, top + h, '#383d58', 1)
      this.line(left, y, left + w, y, '#383d58', 1)
      if (i % 2 === 0) {
        this.text(
          fmt(x0 + ((x1 - x0) * i) / 4),
          x,
          top + h + 22,
          '#c7cbe1',
          19,
          'center',
          Math.min(w / 4 - 4, 2 * (600 - left - w) - 2),
        )
        this.text(fmt(y1 + ((y0 - y1) * i) / 4), left - 6, y, '#c7cbe1', 18, 'right', left - 8)
      }
    }
    if (y0 <= 0 && y1 >= 0) this.line(left, this.Y(0), left + w, this.Y(0), '#79809a', 1.6)
    if (x0 < 0 && x1 > 0) this.line(this.X(0), top, this.X(0), top + h, '#79809a', 1.6)
  }
  rect(x: number, y: number, w: number, h: number, c: string) {
    this.ctx.fillStyle = c
    this.ctx.fillRect(x, y, w, h)
  }
  text(
    label: string,
    x: number,
    y: number,
    c = '#fff',
    size = 19,
    align: CanvasTextAlign = 'center',
    max = 560,
  ) {
    const ctx = this.ctx
    ctx.fillStyle = c
    ctx.textAlign = align
    ctx.textBaseline = 'middle'
    ctx.font = `650 ${size}px "Inter Tight Variable", sans-serif`
    ctx.fillText(local(label, this.lang), x, y, max)
  }
  dot(x: number, y: number, r = 5, c = blue, stroke = false) {
    const ctx = this.ctx
    ctx.beginPath()
    ctx.arc(x, y, Math.max(0.1, r), 0, tau)
    if (stroke) {
      ctx.strokeStyle = c
      ctx.lineWidth = 2
      ctx.stroke()
    } else {
      ctx.fillStyle = c
      ctx.fill()
    }
  }
  point(x: number, y: number, r = 5, c = blue) {
    this.dot(this.X(x), this.Y(y), r, c)
  }
  line(x: number, y: number, u: number, v: number, c = blue, width = 2) {
    const ctx = this.ctx
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(u, v)
    ctx.strokeStyle = c
    ctx.lineWidth = width
    ctx.stroke()
  }
  arrow(x: number, y: number, u: number, v: number, c = blue) {
    const a = Math.atan2(v - y, u - x)
    this.line(x, y, u, v, c)
    for (const s of [-0.5, 0.5]) this.line(u, v, u - 6 * Math.cos(a + s), v - 6 * Math.sin(a + s), c)
  }
  path(points: Point[], c = blue, width = 3) {
    const ctx = this.ctx
    ctx.save()
    ctx.beginPath()
    ctx.rect(this.left - 2, this.top - 2, this.w + 4, this.h + 4)
    ctx.clip()
    ctx.beginPath()
    for (const [x, y] of points) if (Number.isFinite(x + y)) ctx.lineTo(this.X(x), this.Y(y))
    ctx.lineJoin = 'round'
    ctx.lineWidth = width
    ctx.strokeStyle = c
    ctx.stroke()
    ctx.restore()
  }
  bars(values: number[], c = blue) {
    const w = this.w / values.length
    values.forEach((v, i) =>
      this.rect(this.left + i * w + 0.5, this.Y(0), Math.max(w - 1, 1), this.Y(v) - this.Y(0), c),
    )
  }
  private layer?: HTMLCanvasElement
  private pixels?: ImageData
  // Rasterize dense numerical fields once per cell instead of once per display pixel.
  field(
    w: number,
    h: number,
    f: (x: number, y: number) => number,
    left = 0,
    top = 0,
    width = 600,
    height = 400,
  ) {
    const layer = (this.layer ??= document.createElement('canvas'))
    const ctx = layer.getContext('2d')!
    if (!this.pixels || layer.width !== w || layer.height !== h) {
      layer.width = w
      layer.height = h
      this.pixels = ctx.createImageData(w, h)
    }
    const img = this.pixels
    const stops = [
      [19, 22, 41],
      [54, 59, 160],
      [44, 187, 209],
      [142, 244, 184],
      [255, 207, 96],
      [255, 104, 121],
    ]
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const a = clamp(f(x, y)) * 4.999,
          i = Math.floor(a),
          idx = 4 * (y * w + x)
        for (let k = 0; k < 3; k++)
          img.data[idx + k] = stops[i][k] + (stops[i + 1][k] - stops[i][k]) * (a - i)
        img.data[idx + 3] = 255
      }
    ctx.putImageData(img, 0, 0)
    this.ctx.drawImage(layer, left, top, width, height)
  }
}
