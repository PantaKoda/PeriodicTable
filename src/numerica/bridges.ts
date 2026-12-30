import {
  lab,
  options,
  p,
  seq,
  sum,
  mean,
  variance,
  blue,
  gold,
  tau,
  curve,
  indexed,
  colors,
  theory,
  observed,
  count,
  energy,
  angle,
  type Point,
  rgb,
} from './core.ts'
const { cos, sin, abs, sqrt, hypot, PI, exp } = Math
export const bridges = [
  lab(
    1,
    'walks',
    'Random walks in 1D, 2D & 3D|Slumpvandring i 1D, 2D och 3D|Τυχαίοι περίπατοι σε 1D, 2D και 3D',
    'Each step moves one unit along a random axis. Compare the mean squared displacement with the number of steps. Rotate the 3D projection.|Varje steg går en enhet längs en slumpad axel. Jämför medelkvadratavstånd med antal steg. Rotera 3D-vyn.|Κάθε βήμα κινείται σε τυχαίο άξονα. Σύγκρινε μέση τετραγωνική μετατόπιση και βήματα. Περίστρεψε την τρισδιάστατη προβολή.',
    'E[‖Xₙ‖²] = n    Xₙ₊₁ = Xₙ ± eⱼ',
    [options('D', ['1D', '2D', '3D'], 2), p(angle, 0, 35, 360), p(count, 2, 12, 50)],
    ([m, a, n], r) => {
      const paths = seq(n, () => [[0, 0, 0]])
      let step = 0
      return (g, t) => {
        while (step < t) {
          paths.forEach((path) => {
            const x = [...path.at(-1)!]
            x[Math.floor(r() * (m + 1))] += r() < 0.5 ? 1 : -1
            path.push(x)
          })
          step++
        }
        const theta = (a * PI) / 180,
          d = Math.max(12, sqrt(t) * 2.1)
        g.axes(m ? -d * 1.5 : 0, m ? d * 1.5 : Math.max(30, t), -d, d)
        const proj = ([x, y, z]: number[], i: number): Point =>
          m === 2
            ? [x * cos(theta) - z * sin(theta), 0.87 * y + 0.5 * (x * sin(theta) + z * cos(theta))]
            : m
              ? [x, y]
              : [i, x]
        paths.forEach((v, j) => g.path(v.map(proj), colors[j % 6] + 'bb', 1.8))
        return [
          ['n', t],
          ['⟨r²⟩', mean(paths.map((v) => hypot(...v[t]) ** 2))],
        ]
      }
    },
    600,
    45,
    24,
  ),
  lab(
    3,
    'turbulence',
    'Burgers turbulence|Burgers turbulens|Τύρβη Burgers',
    'Start a random velocity field on a periodic line. Nonlinear transport steepens gradients while viscosity smooths them. This is a one-dimensional turbulence model.|Börja med ett slumpfält på en periodisk linje. Transport gör gradienter branta och viskositet jämnar ut dem. Modellen är endimensionell.|Ένα τυχαίο πεδίο σε περιοδική γραμμή. Η μεταφορά οξύνει τις κλίσεις ενώ το ιξώδες τις λειαίνει. Μοντέλο τύρβης μίας διάστασης.',
    'uₜ + (u²/2)ₓ = νuₓₓ    Δx = 1\nF(a,b) = (a²+b²)/4 − max(abs(a),abs(b))(b−a)/2',
    [p('ν', 0.005, 0.05, 0.6, 0.005), p('k', 3, 10, 26)],
    ([nu, k], r) => {
      const phases = seq(k, () => r() * tau),
        N = 256
      let u = seq(N, (i) => sum(phases.map((v, j) => sin((tau * i * (j + 1)) / N + v) / (j + 1))))
      const max = Math.max(...u.map(abs))
      u = u.map((v) => v / max)
      const start = [...u]
      let s = 0
      return (g, t) => {
        while (s < t * 3) {
          const f = u.map((a, i) => {
            const b = u[(i + 1) % N]
            return (a * a + b * b) / 4 - (Math.max(abs(a), abs(b)) / 2 + nu) * (b - a)
          })
          u = u.map((v, i) => v + 0.25 * (f[(i + N - 1) % N] - f[i]))
          s++
        }
        g.axes(0, N, -1, 1)
        g.path(indexed(start), '#757996', 1.5)
        g.path(indexed(u))
        return [
          ['t', s * 0.25],
          [energy, variance(u) * 0.5],
          ['max Δu', Math.max(...u.map((v, i) => abs(v - u[(i + 1) % N])))],
        ]
      }
    },
    500,
    35,
    14,
  ),
  lab(
    0,
    'tree',
    'Recursive fractal tree|Rekursivt fraktalträd|Αναδρομικό δέντρο',
    'Each branch spawns two smaller copies. Compare the exponential growth in branch count with the shrinking length.|Varje gren ger två mindre kopior. Jämför antalet grenar med deras krympande längd.|Κάθε κλαδί δημιουργεί δύο μικρότερα αντίγραφα. Σύγκρινε την εκθετική αύξηση του πλήθους με το μήκος.',
    'Lₖ = L₀ rᵏ    N = 2ⁿ⁺¹ − 1',
    [p(angle, 5, 28, 75), p('r', 0.35, 0.72, 0.83, 0.01)],
    ([a, r]) =>
      (g, t) => {
        function branch(x: number, y: number, d: number, k: number) {
          const length = 310 * (1 - r) * r ** k
          const u = x + cos(d) * length,
            v = y + sin(d) * length
          g.line(x, y, u, v, rgb(35 + k * 14), Math.max(0.7, 9 * 0.72 ** k))
          if (k < t) for (const s of [-1, 1]) branch(u, v, d + (s * a * PI) / 180, k + 1)
        }
        branch(300, 365, -PI / 2, 0)
        return [
          ['n', t],
          ['N', 2 ** (t + 1) - 1],
          ['Lₙ/L₀', r ** t],
        ]
      },
    12,
    6,
    1,
  ),
  lab(
    3,
    'lifetimes',
    'Decay & survival|Sönderfall och överlevnad|Διάσπαση και επιβίωση',
    'Give each atom a random exponential lifetime. Compare the surviving fraction with the continuous decay law.|Ge varje atom en exponentiell livstid. Jämför andelen kvar med sönderfallslagen.|Δώσε σε κάθε άτομο εκθετικό χρόνο ζωής. Σύγκρινε όσα απομένουν με τον συνεχή νόμο.',
    'T = −ln(U)/λ    P(T > t) = exp(−λt)',
    [p(count, 20, 200, 600, 20), p('λ', 0.1, 0.7, 2, 0.1)],
    ([n, l], r) => {
      const lives = seq(n, () => -Math.log(r()) / l)
      const data = curve(0, 8, (x) => mean(lives.map((a) => +(a > x))), 200)
      return (g, t) => {
        const [x, y] = data[t]
        lives.forEach((a, i) =>
          g.dot(22 + (i % 40) * 14.2, 12 + Math.floor(i / 40) * 11, 4, a > x ? blue : '#494760'),
        )
        g.axes(0, 8, 0, 1, 55, 206, 505, 144)
        g.path(
          curve(0, 8, (x) => exp(-l * x)),
          gold,
        )
        g.path(data.slice(0, t + 1))
        return [
          [observed, y, blue],
          [theory, exp(-l * x), gold],
          ['t½', Math.LN2 / l],
        ]
      }
    },
    200,
    2,
    15,
  ),
]
