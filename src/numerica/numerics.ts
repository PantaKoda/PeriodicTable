import {
  lab,
  options,
  p,
  normal,
  seq,
  sum,
  variance,
  histogram,
  blue,
  gold,
  green,
  pink,
  tau,
  curve,
  indexed,
  colors,
  clamp,
  count,
  stepsize,
  error,
  unstable,
  method,
  rk4,
  type Reading,
} from './core.ts'
import { gaussian } from './distributions.ts'

const { hypot, abs, cos, sin, PI, sqrt, exp } = Math
const orbitNames = ['Euler', 'RK4', 'Verlet', 'Symplectic Euler|Symplektisk Euler|Συμπλεκτική Euler']
export function orbit(y: number[], h: number, m: number) {
  const acc = (x: number, y: number) => -1 / Math.max(1e-10, hypot(x, y) ** 3)
  const rhs = ([x, y, u, v]: number[]) => [u, v, x * acc(x, y), y * acc(x, y)]
  if (m === 1) return rk4(y, h, rhs)
  const [x, z, u, v] = y,
    k = acc(x, z)
  if (m === 0) return [x + h * u, z + h * v, u + h * k * x, v + h * k * z]
  const dt = m === 2 ? h / 2 : h,
    a = u + dt * k * x,
    b = v + dt * k * z,
    X = x + h * a,
    Y = z + h * b
  if (m === 3) return [X, Y, a, b]
  return [X, Y, a + dt * acc(X, Y) * X, b + dt * acc(X, Y) * Y]
}
export const orbitEnergy = ([x, y, u, v]: number[]) => (u * u + v * v) / 2 - 1 / hypot(x, y)

export const numerics = [
  lab(
    4,
    'orbits',
    'Orbit solver arena|Omloppsbanor|Σύγκριση τροχιών',
    'Four solvers start with the same circular orbit. Compare the drift in energy, angular momentum or position. The thin circle is the exact orbit.|Fyra metoder startar i samma cirkelbana. Jämför avvikelser i energi, rörelsemängdsmoment och position.|Τέσσερις μέθοδοι ξεκινούν στην ίδια κυκλική τροχιά. Σύγκρινε σφάλματα ενέργειας, στροφορμής και θέσης.',
    'r″ = −r/‖r‖³    r(0) = (1,0)    v(0) = (0,1)\nE = ‖v‖²/2 − 1/‖r‖    L = x vᵧ − y vₓ',
    [p(stepsize, 0.005, 0.08, 0.42, 0.005), options('Measure|Mått|Μέγεθος', ['Δ E', 'Δ L', 'Δ r', 'ms'])],
    ([h, m]) => {
      const paths = seq(4, () => [[1, 0, 0, 1]])
      const times = [0, 0, 0, 0]
      return (g, t) =>
        paths.map((path, i) => {
          const then = performance.now()
          if (path.length <= t) {
            while (path.length <= t) path.push(orbit(path.at(-1)!, h, i))
            times[i] += performance.now() - then
          }
          const [x, y, u, v] = path[t],
            left = 8 + 296 * (i % 2),
            top = 7 + 196 * Math.floor(i / 2)
          g.rect(left, top, 288, 190, '#212640')
          g.box(-2.2, 2.2, -1.47, 1.47, left, top, 288, 190)
          g.dot(g.X(0), g.Y(0), 65, '#606583', true)
          g.dot(g.X(0), g.Y(0), 7, gold)
          g.path(
            path.slice(Math.max(0, t - 500), t + 1).map((z) => [z[0], z[1]]),
            colors[i],
            2,
          )
          if (abs(x) < 2.1 && abs(y) < 1.4) g.point(x, y, 6, colors[i])
          else g.text('↗', left + 260, top + 90, colors[i], 27)
          g.text(orbitNames[i], left + 10, top + 17, colors[i], 17, 'left', 265)
          return [
            orbitNames[i],
            [orbitEnergy(path[t]) + 0.5, x * v - y * u - 1, hypot(x - cos(t * h), y - sin(t * h)), times[i]][
              m
            ],
            colors[i],
          ] as Reading
        })
    },
    680,
    24,
    30,
  ),

  lab(
    4,
    'stiff',
    'Stiff decay & implicit steps|Styv ekvation|Άκαμπτη εξίσωση',
    'One mode decays far faster than the other. Increase the step and watch explicit Euler lose stability while the implicit update stays bounded.|En komponent avtar snabbare. Öka steget och jämför explicit och implicit Euler.|Μία συνιστώσα φθίνει ταχύτερα. Μεγάλωσε το βήμα και σύγκρινε ρητό και πεπλεγμένο Euler.',
    'y(t) = e⁻ᵗ + e⁻ᵏᵗ\nAₑ = 1−kh    Aᵢ = 1/(1+kh)',
    [p(stepsize, 0.002, 0.04, 0.2, 0.002), p('k', 2, 45, 150)],
    ([h, k]) =>
      (g, t) => {
        g.axes(0, h * 100, -2, 2.3)
        g.path(
          curve(0, h * 100, (x) => exp(-x) + exp(-k * x)),
          green,
        )
        const a = seq(t + 1, (i) => (1 - h) ** i + (1 - k * h) ** i),
          b = seq(t + 1, (i) => (1 + h) ** -i + (1 + k * h) ** -i)
        ;[a, b].forEach((v, j) =>
          g.path(
            v.map((y, i) => [h * i, clamp(y, -8, 8)]),
            colors[j],
          ),
        )
        return [
          ['Euler', abs(1 - k * h) > 1 ? unstable : a[t], blue],
          ['Implicit|Implicit|Πεπλεγμένη', b[t], gold],
          ['kh', k * h],
        ]
      },
    100,
    8,
    7,
  ),
  lab(
    4,
    'stability',
    'Stability regions|Stabilitetsområden|Περιοχές ευστάθειας',
    'Blue points damp perturbations. Change the step to move hλ in the complex plane. Outside the region, errors grow.|Blå punkter dämpar störningar. Ändra steget så att hλ flyttas i det komplexa planet.|Τα μπλε σημεία αποσβένουν διαταραχές. Άλλαξε βήμα για να μετακινήσεις το hλ στο μιγαδικό επίπεδο.',
    'y′=λy    z=hλ    abs(R(z)) ≤ 1\nR = 1+z   •   1/(1−z)   •   Σ₀⁴ zʲ/j!',
    [
      options(method, ['Euler', 'Backward Euler|Bakåt Euler|Πεπλεγμένη Euler', 'RK4'], 2),
      p('Re λ', -3, -1, 1, 0.05),
      p('Im λ', -3, 2, 3, 0.05),
    ],
    ([m, a, b]) => {
      function amp(x: number, y: number) {
        if (m === 0) return hypot(x + 1, y)
        if (m === 1) return 1 / hypot(1 - x, y)
        let u = 1,
          v = 0
        for (let j = 4; j > 0; j--) [u, v] = [1 + (u * x - v * y) / j, (u * y + v * x) / j]
        return hypot(u, v)
      }
      return (g, t) => {
        g.axes(-5, 5, -3.3, 3.3)
        for (let i = 0; i < 124; i++)
          for (let j = 0; j < 81; j++)
            if (amp(i / 12.4 - 5, 3.3 - (j * 6.6) / 81) <= 1)
              g.rect(64 + i * 4, 26 + j * 4, 4, 4, blue + '88')
        const h = t / 100
        g.path(
          [
            [0, 0],
            [a * h, b * h],
          ],
          gold,
        )
        g.point(a * h, b * h, 8, gold)
        return [
          ['h', h],
          ['abs R', amp(h * a, h * b)],
          ['Re z', a * h],
        ]
      }
    },
    100,
    40,
    8,
  ),

  lab(
    4,
    'adaptive',
    'Adaptive steps|Adaptiva steg|Προσαρμοστικό βήμα',
    'Integrate a sharp pulse. Compare a full midpoint step with two half steps. Rejected steps appear in pink.|Integrera en smal puls. Jämför ett mittpunktssteg med två halvsteg. Rosa steg avvisas.|Ολοκλήρωσε έναν παλμό. Σύγκρινε ένα βήμα μέσου σημείου με δύο μισά. Ροζ σημαίνει απόρριψη.',
    'y′ = k / (1 + k²(x−½)²)\ne ≈ abs(y₂ − y₁)/3    h* = 0.9 h (tol/e)⅓',
    [p('log₁₀ tol', -6, -3, -1), p('k', 4, 25, 60)],
    ([logtol, k]) => {
      const f = (x: number) => k / (1 + k * k * (x - 0.5) ** 2),
        exact = (x: number) => Math.atan(k * (x - 0.5)) + Math.atan(k * 0.5)
      let x = 0,
        y = 0,
        h = 0.05
      const rows: { x: number; y: number; h: number; ok: boolean }[] = []
      while (x < 1 && rows.length < 600) {
        h = Math.min(h, 1 - x)
        const d = (h * (f(x + h / 4) + f(x + (3 * h) / 4))) / 2,
          e = abs(d - h * f(x + h / 2)) / 3,
          ok = e < 10 ** logtol
        if (ok) {
          x += h
          y += d
        }
        rows.push({ x, y, h, ok })
        h = Math.min(0.09, h * clamp(0.9 * (10 ** logtol / e) ** (1 / 3), 0.25, 2))
      }
      return (g, t) => {
        const a = rows.slice(0, 1 + Math.floor((t * (rows.length - 1)) / 100)),
          z = a.at(-1)!
        g.axes(0, 1, 0, 3.3)
        g.path(curve(0, 1, exact), gold)
        a.forEach((v) => g.point(v.x, v.y, v.ok ? 4 : 7, v.ok ? blue : pink))
        return [
          ['h', z.h],
          ['N(f)', 3 * a.length],
          [error, abs(exact(z.x) - z.y)],
        ]
      }
    },
    100,
    15,
    7,
  ),

  lab(
    4,
    'fem',
    'Finite elements & boundaries|Finita element och randvillkor|Πεπερασμένα στοιχεία',
    'Approximate a stretched string with straight elements. Change the mesh and fix or release the right end. Gold is the exact solution.|Dela en spänd sträng i raka element. Förfina nätet och fixera eller frigör höger ände. Gult är exakt.|Προσέγγισε μια χορδή με γραμμικά στοιχεία. Πύκνωσε το πλέγμα και άλλαξε τη στήριξη δεξιά. Χρυσό σημαίνει ακριβής λύση.',
    '−u″=sin(πx)    Kₑ = [[1,−1],[−1,1]]/h\nu(0)=0    u(1)=0  or  u′(1)=0',
    [p('n₀', 2, 3, 14), options('x = 1', ['Dirichlet', 'Neumann'])],
    ([n0, b]) =>
      (g, t) => {
        const n = n0 + t,
          h = 1 / n,
          N = n - 1 + b
        const exact = (x: number) => sin(PI * x) / (PI * PI) + (b * x) / PI
        const diag = seq(N, (i) => (i === n - 1 ? 1 : 2) / h),
          rhs = seq(N, (i) => h * sin(PI * h * (i + 1)))
        for (let i = 1; i < N; i++) {
          const m = -1 / h / diag[i - 1]
          diag[i] += m / h
          rhs[i] -= m * rhs[i - 1]
        }
        const u = Array(n + 1).fill(0)
        for (let i = N - 1; i >= 0; i--) u[i + 1] = (rhs[i] + (u[i + 2] ?? 0) / h) / diag[i]
        const f = (x: number) => {
          const j = Math.min(n - 1, Math.floor(x * n))
          return u[j] + (x * n - j) * (u[j + 1] - u[j])
        }
        g.axes(0, 1, 0, b ? 0.36 : 0.12)
        g.path(curve(0, 1, exact), gold)
        g.path(u.map((v, i) => [i * h, v]))
        u.forEach((v, i) => g.point(i * h, v, 4))
        return [
          ['n', n],
          ['h', h],
          [error, Math.max(...curve(0, 1, (x) => abs(exact(x) - f(x))).map((a) => a[1]))],
        ]
      },
    40,
    0,
    3,
  ),

  lab(
    4,
    'condition',
    'Ill-conditioned matrices|Illakonditionerade matriser|Κακώς ορισμένα συστήματα',
    'Two nearly parallel equations have a fragile intersection. A tiny change in the right side can move the solution far away.|Två nästan parallella linjer har en känslig skärning. En liten ändring kan flytta lösningen långt.|Δύο σχεδόν παράλληλες ευθείες έχουν ευαίσθητη τομή. Μια μικρή αλλαγή μετακινεί πολύ τη λύση.',
    'x+y=2    x+(1+ε)y=2+ε+δ\ny = 1+δ/ε    κ∞ = (2+ε)²/ε',
    [p('log₁₀ ε', -6, -1, 0, 0.1), p('δ', -0.2, 0.1, 0.2, 0.001)],
    ([l, d]) =>
      (g, t) => {
        const e = 10 ** l,
          z = (d * t) / 100,
          y = 1 + z / e
        g.axes(-3, 5, -3, 5)
        g.path(curve(-3, 5, (x) => 2 - x))
        g.path(
          curve(-3, 5, (x) => (2 + e + z - x) / (1 + e)),
          gold,
        )
        if (y >= -3 && y <= 5) g.point(2 - y, y, 9, pink)
        return [
          ['κ∞', (2 + e) ** 2 / e],
          ['y', y, pink],
          ['Δy', z / e],
        ]
      },
    100,
    1,
    10,
  ),
  lab(
    4,
    'dispersion',
    'Numerical dispersion|Numerisk dispersion|Αριθμητική διασπορά',
    'Compare a grid wave with its exact counterpart. Shorter wavelengths accumulate phase error faster.|Jämför en diskret våg med den exakta. Korta vågor samlar fasfel snabbare.|Σύγκρινε το αριθμητικό κύμα με το ακριβές. Τα βραχέα κύματα αποκτούν γρηγορότερα σφάλμα φάσης.',
    'sin(ωΔt/2) = C sin(kΔx/2)    C=cΔt/Δx',
    [p('C', 0.1, 0.7, 1, 0.01), p('λ / Δx', 3, 8, 30)],
    ([c, l]) =>
      (g, t) => {
        const k = tau / l,
          w = 2 * Math.asin(c * sin(k / 2))
        g.axes(0, 50, -1.3, 1.3)
        g.path(
          curve(0, 50, (x) => sin(k * (x - c * t)), 400),
          gold,
        )
        g.path(seq(51, (i) => [i, sin(k * i - w * t)]))
        return [
          ['ω Δt', w, blue],
          ['ck Δt', k * c, gold],
          ['Δφ', (w - k * c) * t],
        ]
      },
    360,
    1,
    8,
  ),

  // Linked diffusion model. The lattice stay probability is 1−2DΔt, Δx=1.
  lab(
    4,
    'diffusion',
    'Diffusion · five perspectives|Diffusion · fem perspektiv|Διάχυση · πέντε όψεις',
    'Compare lazy lattice walks, Brownian paths, measured frequencies, the Gaussian heat kernel and an explicit finite difference grid. Switch views without losing the trial.|Jämför slumpvandring, Brownsk rörelse, frekvens, värmekärna och finita differenser. Byt vy utan att förlora försöket.|Σύγκρινε τυχαίους περιπάτους, κίνηση Brown, συχνότητες, πυρήνα θερμότητας και πεπερασμένες διαφορές στην ίδια δοκιμή.',
    '∂u/∂t = D ∂²u/∂x²    Var(X)=2Dt\nuᵢ* = uᵢ + DΔt(uᵢ₊₁−2uᵢ+uᵢ₋₁)    Δx=1',
    [
      p('D', 0.05, 0.35, 0.5, 0.01),
      p(count, 100, 800, 2500, 100),
      options(
        'View|Vy|Προβολή',
        [
          'Random walks|Slumpvandring|Περίπατοι',
          'Brownian motion|Brownsk rörelse|Κίνηση Brown',
          'Histogram',
          'Heat kernel|Värmekärna|Πυρήνας θερμότητας',
          'Finite differences|Finita differenser|Πεπερασμένες διαφορές',
        ],
        2,
      ),
    ],
    ([D, n, m], r) => {
      const x = seq<number>(n, () => 0),
        paths = seq(12, () => [0]),
        brown = seq(12, () => [0])
      let grid = seq<number>(161, (i) => +(i === 80)),
        step = 0
      return (g, t) => {
        while (step < t) {
          x.forEach((z, i) => {
            const a = r()
            x[i] = z + (a < D ? -1 : a < 2 * D ? 1 : 0)
          })
          paths.forEach((v, i) => v.push(x[i]))
          brown.forEach((v) => v.push(v.at(-1)! + sqrt(2 * D) * normal(r)))
          grid = grid.map((v, i) => v + D * ((grid[i + 1] ?? 0) + (grid[i - 1] ?? 0) - 2 * v))
          step++
        }
        const s = sqrt(2 * D * t),
          lim = Math.max(4, Math.ceil(4 * s))
        if (m < 2) {
          g.axes(0, Math.max(t, 10), -lim, lim)
          ;(m ? brown : paths).forEach((v, i) => g.path(indexed(v), colors[i % 6], 1.7))
        } else {
          const bins = histogram(x, 2 * lim + 1, -lim - 0.5, lim + 0.5).map((v) => v / n)
          g.axes(-lim - 0.5, lim + 0.5, 0, Math.max(...bins, ...grid, 0.45 / (s || 1)) * 1.12)
          g.bars(bins, m === 2 ? blue + 'dd' : blue + '44')
          if (s)
            g.path(
              curve(-lim, lim, (x) => gaussian(x / s) / s),
              gold,
              m === 3 ? 5 : 2,
            )
          g.path(
            grid.map((y, i) => [i - 80, y]),
            pink,
            m === 4 ? 5 : 2,
          )
        }
        return [
          ['σ²', variance(x), blue],
          ['2Dt', 2 * D * t, gold],
          ['Σ u', sum(grid), pink],
        ]
      }
    },
    300,
    20,
    20,
  ),
]
