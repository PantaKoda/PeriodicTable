import {
  lab,
  p,
  options,
  method,
  seq,
  curve,
  fmt,
  sum,
  blue,
  gold,
  green,
  purple,
  pink,
  colors,
  clamp,
  tau,
  normal,
  error,
  angle,
  type Point,
  type Reading,
} from './core.ts'

const terms = 'Terms|Termer|Όροι'
const rootNames = ['Newton', 'Secant|Sekant|Τέμνουσα', 'Bisection|Bisektion|Διχοτόμηση']
const quadNames = ['Trapezoid|Trapets|Τραπέζια', 'Simpson', 'Gauss', 'Monte Carlo']

// Root finding
export function solve(which: number, a: number, b: number, n: number) {
  let x = b,
    evals = 0,
    it = 0,
    ratio = 0
  const f = (x: number) => {
    evals++
    return x * x * x - x - 2
  }
  let y = f(x),
    left = which === 0 ? 0 : f(a)
  const path: Point[] = []
  let failed = false
  while (it < n && Math.abs(y) > 1e-12) {
    path.push([x, 0], [x, y])
    if (which === 0) {
      evals++
      x -= y / (3 * x * x - 1)
    }
    if (which === 1) {
      if (Math.abs(y - left) < 1e-15) {
        failed = true
        break
      }
      const next = x - (y * (x - a)) / (y - left)
      a = x
      left = y
      x = next
    }
    if (which === 2) x = (a + b) / 2
    const previous = y
    y = f(x)
    if (which === 2) {
      if (left * y <= 0) b = x
      else {
        a = x
        left = y
      }
    }
    path.push([x, 0])
    ratio = Math.abs(y / previous)
    it++
  }
  return { x, it, evals, path, res: Math.abs(y), ratio, failed }
}

export const math = [
  lab(
    0,
    'roots',
    'Root finding arena|Nollställen|Εύρεση ριζών',
    'Race Newton, secant and bisection. Start close to a flat tangent and watch Newton overshoot. Residuals measure how close f is to zero.|Jämför Newton, sekant och bisektion. En nästan vågrät tangent kan ge Newton ett stort steg. Restfelet mäter avståndet till noll.|Σύγκρινε Newton, τέμνουσα και διχοτόμηση. Κοντά σε οριζόντια εφαπτομένη το βήμα Newton μεγαλώνει. Το υπόλοιπο δείχνει πόσο κοντά είναι η τιμή στο μηδέν.',
    'f(x) = x³ − x − 2\nxₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)\nrₙ = abs(f(xₙ))',
    [p('x₀', -1, 2, 3, 0.01), options(method, rootNames)],
    ([x0, focus]) =>
      (g, t) => {
        g.axes(-1.5, 3, -4, 9)
        g.path(
          curve(-1.5, 3, (x) => x ** 3 - x - 2),
          '#f8f6ea',
          2,
        )
        const rows = rootNames.map((name, i) => {
          const a = solve(i, i === 2 ? 1 : 0, i === 2 ? 2 : x0, t + 1)
          if (i === focus) g.path(a.path, colors[i], 2)
          if (a.x >= -1.5 && a.x <= 3) g.point(a.x, 0, 9 - i * 2, colors[i])
          return [name, a.failed ? 'Δf = 0' : a.res, colors[i]] as Reading
        })
        const a = solve(focus, focus === 2 ? 1 : 0, focus === 2 ? 2 : x0, t + 1)
        return [...rows, ['x', a.x], ['n', a.it], ['N(f, f′)', a.evals], ['rₙ/rₙ₋₁', a.ratio]]
      },
    42,
    0,
    2,
  ),

  // Quadrature arena
  lab(
    0,
    'quadrature',
    'Integration arena|Integrationsduell|Αριθμητική ολοκλήρωση',
    'Estimate π from the area under the curve. Compare absolute errors and then pick a method to see its evaluation count, relative error and measured runtime.|Uppskatta π från arean. Jämför absoluta fel och välj en metod för att se antal beräkningar, relativt fel och körtid.|Εκτίμησε το π από το εμβαδόν. Σύγκρινε απόλυτα σφάλματα και επίλεξε μέθοδο για πλήθος υπολογισμών, σχετικό σφάλμα και χρόνο.',
    'π = ∫₀¹ 4 / (1 + x²) dx\nSimpson ≈ Σ h (f₀ + 4f₁ + f₂) / 3\nGauss nodes = midpoint ± h / √3',
    [options(method, quadNames, 1), p('Δn', 1, 2, 30)],
    ([focus, step], r) => {
      const draws = seq(6000, () => r())
      return (g, t) => {
        const n = 2 * (1 + t * step),
          h = 1 / n
        g.axes(0, 1, 0, 4.2)
        const f = (x: number) => 4 / (1 + x * x)
        const rows: Reading[] = []
        quadNames.forEach((name, m) => {
          let calls = 0,
            total = 0
          const points: Point[] = []
          const F = (x: number) => {
            calls++
            return f(x)
          }
          const start = performance.now()
          if (m === 0 || m === 1)
            for (let i = 0; i <= n; i++)
              total +=
                h *
                F(i * h) *
                (m === 0 ? (i === 0 || i === n ? 0.5 : 1) : (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) / 3)
          if (m === 2)
            for (let i = 1; i < n; i += 2) for (const d of [-1, 1]) total += h * F((i + d / Math.sqrt(3)) * h)
          if (m === 3) for (let i = 0; i < n; i++) total += h * F(draws[i])
          const ms = performance.now() - start
          const delta = Math.abs(total - Math.PI)
          rows.push([name, delta, colors[m]])
          if (m === focus) {
            const samples =
              m === 3
                ? draws.slice(0, n)
                : m === 2
                  ? seq(n, (i) => (2 * Math.floor(i / 2) + 1 + (i % 2 ? 1 : -1) / Math.sqrt(3)) * h)
                  : seq(n + 1, (i) => i * h)
            for (const x of samples.slice(0, 700)) {
              points.push([x, f(x)])
              g.line(g.X(x), g.Y(0), g.X(x), g.Y(f(x)), colors[m] + '66', 1)
              g.point(x, f(x), 3, colors[m])
            }
            if (m === 0) g.path(points, colors[m])
            rows.push(['N(f)', calls], ['Δ/π', delta / Math.PI], ['ms', ms], ['∫', total])
          }
        })
        g.path(curve(0, 1, f), 'white', 2)
        return rows
      }
    },
    96,
    2,
    5,
  ),

  // Fourier synthesis and transform
  lab(
    0,
    'fourier',
    'Fourier synthesis & spectrum|Fouriersyntes och spektrum|Σύνθεση και φάσμα Fourier',
    'Build a square wave from odd harmonics. The lower bars show the discrete Fourier transform of the samples. Watch the ringing near each jump.|Bygg en fyrkantsvåg av udda övertoner. Staplarna visar den diskreta Fouriertransformen. Se svängningarna vid hoppen.|Σύνθεσε τετραγωνικό κύμα από περιττές αρμονικές. Οι ράβδοι δείχνουν τον διακριτό μετασχηματισμό Fourier. Δες τις ταλαντώσεις κοντά στα άλματα.',
    'S(x) = (4/π) Σ sin((2k+1)x) / (2k+1)\nXₖ = Σⱼ xⱼ exp(−2πikj/N)',
    [p(terms, 1, 6, 24), p('ω', 1, 1, 5)],
    ([n, w]) =>
      (g, t) => {
        const y = seq(
          256,
          (i) =>
            (sum(seq(n, (j) => Math.sin((2 * j + 1) * w * tau * (i / 256 + t / 240)) / (2 * j + 1))) * 8) /
            tau,
        )
        g.axes(0, 256, -1.5, 1.5, 58, 25, 508, 178)
        g.path(y.map((v, i) => [i, v]))
        const spec = seq(
          128,
          (k) =>
            Math.hypot(
              sum(y.map((v, i) => v * Math.cos((tau * k * i) / 256))),
              sum(y.map((v, i) => v * Math.sin((tau * k * i) / 256))),
            ) / 128,
        )
        g.axes(0, 128, 0, 1.4, 58, 260, 508, 100)
        g.bars(spec, gold)
        return [
          ['max S', Math.max(...y), blue],
          ['max X', Math.max(...spec), gold],
          ['N', 256],
        ]
      },
  ),

  lab(
    0,
    'taylor',
    'Taylor series|Taylorserier|Σειρές Taylor',
    'Watch a polynomial grow outwards from zero. The geometric series only converges inside the unit interval around zero.|Se ett polynom växa från noll. Den geometriska serien konvergerar bara när absolutbeloppet är under ett.|Δες το πολυώνυμο να αναπτύσσεται γύρω από το μηδέν. Η γεωμετρική σειρά συγκλίνει μόνο όταν το μέτρο του x είναι μικρότερο από ένα.',
    'sin x = x − x³/3! + x⁵/5! − …\n1/(1−x) = 1 + x + x² + …',
    [options('f(x)', ['sin x', '1 / (1 − x)']), p('x', -5, 3, 5, 0.05)],
    ([m, x]) =>
      (g, t) => {
        const f = (z: number) => (m ? 1 / (1 - z) : Math.sin(z))
        function approx(z: number) {
          let a = m ? 1 : z,
            s = a
          for (let i = 1; i <= t; i++) {
            a *= m ? z : (-z * z) / (2 * i * (2 * i + 1))
            s += a
          }
          return s
        }
        g.axes(-6, 6, -3, 3)
        if (m) {
          g.path(curve(-6, 0.99, f))
          g.path(curve(1.01, 6, f))
        } else g.path(curve(-6, 6, f))
        g.path(curve(-6, 6, approx), gold)
        if (Math.abs(approx(x)) <= 3) g.point(x, approx(x), 6, pink)
        return [
          ['f(x)', f(x), blue],
          ['P(x)', approx(x), gold],
          [error, Math.abs(approx(x) - f(x))],
        ]
      },
    18,
    1,
    1,
  ),

  lab(
    0,
    'matrix',
    'Eigenvectors & transformations|Egenvektorer och avbildningar|Ιδιοδιανύσματα και μετασχηματισμοί',
    'Deform a grid with a matrix. Pink lines mark real eigenvector directions. A negative determinant reverses orientation.|Deformera ett rutnät. Rosa linjer visar reella egenvektorer. Negativ determinant vänder orienteringen.|Παραμόρφωσε το πλέγμα. Το ροζ δείχνει πραγματικές ιδιοδιευθύνσεις. Αρνητική ορίζουσα αντιστρέφει τον προσανατολισμό.',
    'A = [[a,b],[c,d]]    Av = λv\nλ² − tr(A)λ + det(A) = 0',
    ['a', 'b', 'c', 'd'].map((l, i) => p(l, -2, [1.3, 0.8, 0.2, 0.9][i], 2, 0.1)),
    ([a, b, c, d]) =>
      (g, t) => {
        const q = t / 100
        const trans = (x: number, y: number): Point => [
          (1 - q) * x + q * (a * x + b * y),
          (1 - q) * y + q * (c * x + d * y),
        ]
        g.box(-6, 6, -4, 4)
        for (let i = -6; i <= 6; i++) {
          g.path([trans(i, -7), trans(i, 7)], blue, 1.5)
          g.path([trans(-7, i), trans(7, i)], gold, 1.5)
        }
        g.path(
          curve(0, tau, () => 0).map(([v]) => trans(Math.cos(v), Math.sin(v))),
          green,
          4,
        )
        const disc = (a - d) ** 2 + 4 * b * c,
          det = a * d - b * c
        const eigen = [-1, 1].map((s) => (a + d + s * Math.sqrt(disc)) / 2)
        if (disc >= 0)
          for (const l of eigen) {
            let u = b,
              v = l - a
            if (Math.hypot(u, v) < 1e-9) {
              u = l - d
              v = c
            }
            const r = Math.hypot(u, v)
            if (r > 0)
              g.path(
                [
                  [(-8 * u) / r, (-8 * v) / r],
                  [(8 * u) / r, (8 * v) / r],
                ],
                pink,
              )
          }
        return [
          ['det A', det],
          ['λ₁', disc >= 0 ? eigen[0] : fmt((a + d) / 2) + ' ± ' + fmt(Math.sqrt(-disc) / 2) + 'i', pink],
          ['λ₂', disc >= 0 ? eigen[1] : 'λ̅₁'],
        ]
      },
    100,
    20,
    20,
  ),

  lab(
    0,
    'interpolation',
    'Interpolation & Runge’s phenomenon|Interpolation och Runges fenomen|Παρεμβολή και φαινόμενο Runge',
    'Compare a single polynomial with a natural cubic spline. Cluster nodes near the edges to tame oscillations.|Jämför ett polynom med en naturlig kubisk spline. Tätare punkter vid kanterna dämpar svängningar.|Σύγκρινε πολυώνυμο και φυσική κυβική spline. Πύκνωσε τους κόμβους στα άκρα για μικρότερες ταλαντώσεις.',
    'f(x) = 1 / (1 + 25x²)\nP(x) = Σᵢ f(xᵢ) ∏ⱼ≠ᵢ (x−xⱼ)/(xᵢ−xⱼ)\nS″(−1) = S″(1) = 0',
    [p('n', 3, 11, 26), options('Nodes|Noder|Κόμβοι', ['Uniform|Jämna|Ισαπέχοντες', 'Chebyshev'])],
    ([n, m]) => {
      const f = (x: number) => 1 / (1 + 25 * x * x)
      const xs = seq(n, (i) => (m ? -Math.cos((Math.PI * i) / (n - 1)) : (2 * i) / (n - 1) - 1)),
        y = xs.map(f)
      const h = xs.slice(1).map((x, i) => x - xs[i]),
        s = h.map((v, i) => (y[i + 1] - y[i]) / v)
      const u = Array(n).fill(0),
        v = [...u]
      for (let i = 1; i < n - 1; i++) {
        const k = 2 * (h[i] + h[i - 1]) - h[i - 1] * u[i - 1]
        u[i] = h[i] / k
        v[i] = (6 * (s[i] - s[i - 1]) - h[i - 1] * v[i - 1]) / k
      }
      for (let i = n - 2; i > 0; i--) v[i] -= u[i] * v[i + 1]
      function spline(x: number) {
        const i = Math.max(0, xs.findIndex((z) => z >= x) - 1),
          a = (xs[i + 1] - x) / h[i],
          b = 1 - a
        return a * y[i] + b * y[i + 1] + (((a ** 3 - a) * v[i] + (b ** 3 - b) * v[i + 1]) * h[i] * h[i]) / 6
      }
      const poly = (x: number) =>
        sum(y.map((z, i) => xs.reduce((a, b, j) => (i === j ? a : (a * (x - b)) / (xs[i] - b)), z)))
      const path = curve(-1, 1, poly, 240),
        other = curve(-1, 1, spline, 240)
      return (g, t) => {
        g.axes(-1, 1, -1.3, 1.5)
        g.path(curve(-1, 1, f), 'white', 2)
        g.path(path, blue)
        g.path(other, gold)
        xs.forEach((x, i) => g.point(x, y[i], 5, pink))
        const [x, z] = path[t]
        g.line(g.X(x), 30, g.X(x), 350, purple)
        g.point(x, spline(x), 6, gold)
        return [
          ['x', x],
          ['Δ P', Math.abs(z - f(x)), blue],
          ['Δ S', Math.abs(spline(x) - f(x)), gold],
        ]
      }
    },
  ),

  lab(
    0,
    'precision',
    'Floating-point cancellation|Flyttalsfel|Ακύρωση ψηφίων',
    'Subtract nearly equal numbers. Compare a fragile expression with an algebraically identical form as h shrinks.|Subtrahera nästan lika tal. Jämför två algebraiskt lika uttryck när h minskar.|Αφαίρεσε σχεδόν ίσους αριθμούς. Σύγκρινε δύο ισοδύναμες μορφές καθώς το h μικραίνει.',
    '(√(1+h) − 1)/h = 1/(√(1+h)+1) → ½',
    [options('Precision|Precision|Ακρίβεια', ['Float32', 'Float64'])],
    ([m]) =>
      (g, t) => {
        const R = m ? (x: number) => x : Math.fround
        const f = (x: number) => R(Math.sqrt(R(1 + 10 ** -x)))
        const raw = (x: number) => R((f(x) - 1) / 10 ** -x)
        const stable = (x: number) => R(1 / (f(x) + 1))
        g.axes(0, 20, -0.1, 1.15)
        g.path(curve(0, t / 10, raw, 400), pink)
        g.path(curve(0, t / 10, stable), green)
        return [
          ['h', 10 ** (-t / 10)],
          ['Δ / h', raw(t / 10), pink],
          ['1 / Σ', stable(t / 10), green],
        ]
      },
    200,
    60,
    8,
  ),

  // Surface optimization
  lab(
    0,
    'optimize',
    'Gradient descent, annealing & evolution|Gradient, glödgning och evolution|Κλίση, ανόπτηση και εξέλιξη',
    'Race three searches on a rippled surface. Cooling reduces random uphill moves. Evolution selects and recombines successful points.|Tre metoder söker i ett kuperat landskap. Kylning minskar uppförssteg. Evolution kombinerar bra lösningar.|Τρεις μέθοδοι σε κυματιστή επιφάνεια. Η ψύξη μειώνει τα ανοδικά βήματα. Η εξέλιξη συνδυάζει καλές λύσεις.',
    'f = x² + y² − A(cos 3x + cos 3y)\nx ← x − η∇f    P(accept) = min(1,exp(−Δf/T))',
    [p('η', 0.005, 0.045, 0.2, 0.005), p('T₀', 0.1, 5, 20, 0.1), p('A', 0, 2, 4, 0.1), p(angle, 0, 25, 90)],
    ([lr, temp, A, deg], r) => {
      const f = ([x, y]: Point) => x * x + y * y - A * (Math.cos(3 * x) + Math.cos(3 * y))
      const clip = (x: number) => clamp(x, -3, 3)
      const paths: Point[][] = seq(3, () => [[2.6, -2.5]])
      let pop = seq<Point>(24, () => [6 * r() - 3, 6 * r() - 3])
      for (let i = 1; i <= 120; i++) {
        const [x, y] = paths[0][i - 1]
        paths[0].push([x, y].map((a) => clip(a - lr * (2 * a + 3 * A * Math.sin(3 * a)))) as Point)
        const old = paths[1][i - 1],
          next = old.map((a) => clip(a + normal(r) * 0.65)) as Point
        paths[1].push(r() < Math.exp((f(old) - f(next)) / (temp * 0.957 ** i)) ? next : old)
        pop.sort((a, b) => f(a) - f(b))
        paths[2].push(pop[0])
        pop = [
          pop[0],
          ...seq(
            23,
            () =>
              [0, 1].map((k) => clip(pop[Math.floor(r() * 6)][k] + normal(r) * 0.35 * 0.97 ** i)) as Point,
          ),
        ]
      }
      return (g, t) => {
        const project = ([x, y]: Point): Point => {
          const a = (deg * tau) / 360
          return [
            300 + 65 * (Math.cos(a) * x - Math.sin(a) * y),
            238 + 28 * (Math.sin(a) * x + Math.cos(a) * y) - 7 * f([x, y]),
          ]
        }
        for (let i = 0; i <= 30; i++)
          for (let d = 0; d < 2; d++)
            g.path(
              seq(70, (j) => project(d ? [i / 5 - 3, (j / 69) * 6 - 3] : [(j / 69) * 6 - 3, i / 5 - 3])),
              '#595d8d',
              1,
            )
        return paths.map((path, i) => {
          g.path(path.slice(0, t + 1).map(project), colors[i], 2)
          g.dot(...project(path[t]), 7, colors[i])
          return [
            ['Gradient|Gradient|Κλίση', 'Annealing|Glödgning|Ανόπτηση', 'Genetic|Genetisk|Γενετικός'][i],
            f(path[t]),
            colors[i],
          ] as Reading
        })
      }
    },
    120,
    2,
    10,
  ),
]
