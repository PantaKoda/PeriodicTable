import {
  lab,
  options,
  p,
  normal,
  seq,
  sum,
  mean,
  variance,
  sd,
  quantile,
  sort,
  histogram,
  average,
  blue,
  gold,
  green,
  purple,
  pink,
  tau,
  curve,
  indexed,
  colors,
  clamp,
  size,
  count,
  trials,
  fmt,
  method,
  angle,
  type Point,
} from './core.ts'
import { gaussian } from './distributions.ts'

const cov = (x: number[], y: number[]) => mean(x.map((v, i) => v * y[i])) - mean(x) * mean(y)
const corr = (x: number[], y: number[]) => cov(x, y) / (sd(x) * sd(y))
const { sqrt, cos, sin, abs } = Math
const n = p(size, 5, 30, 100)
const alpha = p('α', 0.01, 0.05, 0.2, 0.01)
const median = 'Median|Median|Διάμεσος'
function zcrit(a: number) {
  let s = 0
  for (let i = 0; i < 5000; i++) {
    s += gaussian((i + 0.5) / 1000) / 1000
    if (s >= (1 - a) / 2) return (i + 1) / 1000
  }
  return 5
}
export function fit(x: number[], y: number[]) {
  const b = cov(x, y) / variance(x),
    a = mean(y) - b * mean(x)
  return { a, b, r: corr(x, y), f: (v: number) => a + b * v }
}
const common = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
const anscombe = [
  [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68],
  [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74],
  [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73],
  [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 5.56, 7.91, 6.89, 12.5],
]
export const statistics = [
  lab(
    2,
    'regression',
    'Drag a regression line|Flytta datapunkter|Γραμμική παλινδρόμηση',
    'Drag any point. Least squares minimizes the sum of squared vertical gaps. Compare the fit with each member of Anscombe’s quartet.|Dra i punkterna. Minsta kvadratmetoden minimerar summan av kvadrerade lodräta avstånd. Jämför Anscombes kvartett.|Σύρε σημεία. Τα ελάχιστα τετράγωνα ελαχιστοποιούν τα τετράγωνα των κατακόρυφων αποστάσεων. Σύγκρινε την τετράδα Anscombe.',
    'ŷ = a + bx    b = cov(x,y)/var(x)    a = ȳ−bx̄',
    [options('Anscombe', ['I', 'II', 'III', 'IV'])],
    ([m]) => {
      const x = m === 3 ? [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8] : [...common],
        y = [...anscombe[m]]
      let index = 0
      return (g, t) => {
        g.axes(0, 22, 0, 16)
        const { a, b, r, f } = fit(x, y)
        g.drag = (u, v, first) => {
          if (first) {
            const d = x.map((z, i) => Math.hypot(u - g.X(z), v - g.Y(y[i])))
            index = d.indexOf(Math.min(...d))
          }
          const next = clamp(((u - 64) * 22) / 496, 0, 22)
          if (x.some((v, i) => i !== index && v !== next)) x[index] = next
          y[index] = clamp(((350 - v) * 16) / 324, 0, 16)
        }
        g.path(curve(0, 22, f), gold)
        x.forEach((v, i) => {
          g.line(g.X(v), g.Y(y[i]), g.X(v), g.Y(f(v)), pink + '99')
          g.point(v, y[i], i === t % 11 ? 10 : 7, i === t % 11 ? pink : blue)
        })
        return [
          ['a', a],
          ['b', b, gold],
          ['R²', r * r],
          ['Σ e²', sum(x.map((v, i) => (y[i] - f(v)) ** 2)), pink],
        ]
      }
    },
    109,
    0,
    3,
  ),
  lab(
    2,
    'outliers',
    'Outliers & robust statistics|Extremvärden och robust statistik|Ακραίες τιμές',
    'Move a single observation away from the others. Which measure of center resists it?|Flytta en enda observation långt bort. Vilket lägesmått står emot?|Μετακίνησε μία παρατήρηση μακριά. Ποιο μέτρο θέσης αντιστέκεται;',
    'μ = Σxᵢ/n    σ² = Σ(xᵢ−μ)²/n',
    [p('x*', -30, 24, 30), n],
    ([out, n], r) => {
      const x = seq(n - 1, () => normal(r) * 2)
      return (g, t) => {
        const y = sort([...x, (out * t) / 100]),
          a = mean(y),
          m = quantile(y, 0.5)
        g.axes(-30, 30, -1, 1)
        y.forEach((v, i) => g.point(v, 0.4 * sin(i * 7), 5, 'white'))
        ;[a, m].forEach((v, i) => g.line(g.X(v), 35, g.X(v), 345, colors[i], 4))
        return [
          [average, a, blue],
          [median, m, gold],
          ['σ²', variance(y)],
        ]
      }
    },
    100,
    45,
    10,
  ),
  lab(
    2,
    'inference',
    'Confidence intervals & testing|Konfidensintervall och test|Διαστήματα και έλεγχοι',
    'Repeat a two-sided z-test against zero with known σ=1. Pink intervals miss the true mean. Power is the rejection rate when the true effect is nonzero.|Upprepa ett tvåsidigt z-test mot noll med känd σ=1. Rosa intervall missar väntevärdet. Styrkan är andelen förkastanden vid verklig effekt.|Επανάλαβε αμφίπλευρο έλεγχο z έναντι μηδενός με γνωστό σ=1. Τα ροζ διαστήματα χάνουν τον αληθινό μέσο. Για μη μηδενική επίδραση το ποσοστό απόρριψης εκτιμά την ισχύ.',
    'X̄ ± z₁₋α/₂ / √n    H₀: μ=0',
    [n, p('μ', -1, 0.25, 1, 0.05), alpha],
    ([n, m, a], r) => {
      const half = zcrit(a) / sqrt(n),
        data = seq(2000, () => m + normal(r) / sqrt(n))
      return (g, t) => {
        const y = data.slice(0, (t + 1) * 5)
        g.axes(-4, 4, 0, 40)
        g.line(g.X(m), 26, g.X(m), 350, gold, 3)
        y.slice(-40).forEach((v, i) => {
          const c = abs(v - m) > half ? pink : blue
          g.line(g.X(v - half), g.Y(i + 0.5), g.X(v + half), g.Y(i + 0.5), c, 2)
          g.point(v, i + 0.5, 3, c)
        })
        return [
          [trials, y.length],
          ['1−α', 1 - a, gold],
          ['P(μ ∈ CI)', mean(y.map((v) => +(abs(v - m) <= half))), blue],
          ['P(0 ∉ CI)', mean(y.map((v) => +(abs(v) > half)))],
        ]
      }
    },
    399,
    9,
    12,
  ),
  lab(
    2,
    'bootstrap',
    'Bootstrap resampling|Bootstrap och återdragning|Επαναδειγματοληψία',
    'Resample one skewed dataset with replacement. Pink marks the central 95% of the resampled means.|Dra med återläggning ur samma sneda stickprov. Rosa visar de mittersta 95 procenten av medelvärdena.|Δειγματοληψία με επανατοποθέτηση από ένα ασύμμετρο δείγμα. Το ροζ ορίζει το κεντρικό 95% των μέσων.',
    'X*ᵢ ∼ Uniform{x₁,…,xₙ}    CI ≈ [q*.025, q*.975]',
    [n],
    ([n], r) => {
      const base = seq(n, () => -Math.log(r())),
        draw = seq(1500, () => mean(seq(n, () => base[Math.floor(n * r())])))
      const lo = Math.min(...draw),
        hi = Math.max(...draw)
      return (g, t) => {
        const data = sort(draw.slice(0, (t + 1) * 10)),
          bins = histogram(data, 36, lo, hi)
        g.axes(lo, hi, 0, Math.max(...bins))
        g.bars(bins)
        const ci = [0.025, 0.975].map((q) => quantile(data, q))
        ci.forEach((x) => g.line(g.X(x), 26, g.X(x), 350, pink, 3))
        return [
          ['x̄', mean(base)],
          ['2.5%', ci[0], pink],
          ['97.5%', ci[1], pink],
        ]
      }
    },
    149,
    4,
  ),
  lab(
    2,
    'pca',
    'Principal components|Principalkomponenter|Κύριες συνιστώσες',
    'Rotate a projection axis. The first principal component in gold maximizes the variance retained.|Rotera projektionsaxeln. Första principalkomponenten i gult bevarar mest varians.|Περίστρεψε τον άξονα. Η χρυσή πρώτη κύρια συνιστώσα διατηρεί τη μέγιστη διακύμανση.',
    'PC₁ = arg maxᵤ uᵀΣu    ‖u‖=1',
    [p('ρ', -0.98, 0.85, 0.98, 0.01), p(angle, 0, 0, 180)],
    ([q, a], r) => {
      const x = seq(120, () => normal(r)),
        y = x.map((z) => q * z + sqrt(1 - q * q) * normal(r))
      const phi = Math.atan2(2 * cov(x, y), variance(x) - variance(y)) / 2
      return (g, t) => {
        const b = ((a + t) * tau) / 360
        g.box(-6, 6, -4, 4)
        ;[b, phi].forEach((v, i) =>
          g.path(
            [
              [-8 * cos(v), -8 * sin(v)],
              [8 * cos(v), 8 * sin(v)],
            ],
            colors[i],
          ),
        )
        const z = x.map((v, i) => {
          const z = v * cos(b) + y[i] * sin(b)
          g.line(g.X(v), g.Y(y[i]), g.X(z * cos(b)), g.Y(z * sin(b)), blue + '40', 1)
          g.point(v, y[i], 3.7, 'white')
          return z
        })
        return [
          ['θ', fmt((a + t) % 180) + '°', blue],
          ['PC₁', fmt((phi * 360) / tau) + '°', gold],
          ['σ²θ / tr Σ', variance(z) / (variance(x) + variance(y))],
        ]
      }
    },
    180,
    0,
    12,
  ),
  lab(
    2,
    'clusters',
    'Clustering lab|Klusteranalys|Ομαδοποίηση',
    'Compare nearest centers, density neighborhoods and single-link merging. Gray points are noise in DBSCAN.|Jämför närmaste centrum, täta grannskap och enkel länkning. Grå punkter är brus i DBSCAN.|Σύγκρινε κέντρα, πυκνότητα και ιεραρχική σύνδεση μονής ζεύξης. Γκρι σημεία σημαίνουν θόρυβο στο DBSCAN.',
    'd² = (xᵢ−xⱼ)² + (yᵢ−yⱼ)²    minPts = 5',
    [
      options(method, ['K-means', 'DBSCAN', 'Hierarchical|Hierarkisk|Ιεραρχική']),
      p('k', 2, 3, 6, 1, ([m]) => m !== 1),
      p('ε', 0.1, 0.55, 2, 0.05, ([m]) => m === 1),
    ],
    ([m, k, eps], r) => {
      const xy = seq<Point>(96, (i) => [
        2.2 * cos(((i % 3) * tau) / 3) + 0.58 * normal(r),
        1.7 * sin(((i % 3) * tau) / 3) + 0.58 * normal(r),
      ])
      const d = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1])
      const labels = xy.map((_, i) => (m === 2 ? i : -1))
      let centers = xy.slice(3, 3 + k),
        step = 0
      const edges = xy
        .flatMap((v, i) => xy.slice(0, i).map((w, j) => ({ i, j, d: d(v, w) })))
        .sort((a, b) => a.d - b.d)
      const neighbors = xy.map((a) => xy.map((v, i) => (d(a, v) <= eps ? i : -1)).filter((i) => i >= 0))
      function update() {
        if (!m) {
          xy.forEach((v, i) => {
            const a = centers.map((c) => d(c, v))
            labels[i] = a.indexOf(Math.min(...a))
          })
          centers = centers.map((c, i) => {
            const group = xy.filter((_, j) => labels[j] === i)
            return group.length ? [mean(group.map((v) => v[0])), mean(group.map((v) => v[1]))] : c
          })
        } else if (m === 1) {
          if (labels[step] < 0 && neighbors[step]?.length >= 5) {
            const id = Math.max(...labels) + 1,
              queue = [step]
            while (queue.length) {
              const x = queue.pop()!
              if (labels[x] >= 0) continue
              labels[x] = id
              if (neighbors[x].length >= 5) queue.push(...neighbors[x])
            }
          }
        } else if (new Set(labels).size > k) {
          const e = edges.find((e) => labels[e.i] !== labels[e.j])!
          const old = labels[e.i],
            next = labels[e.j]
          labels.forEach((l, i) => {
            if (l === old) labels[i] = next
          })
        }
        step++
      }
      return (g, t) => {
        while (step <= t) update()
        const ids = [...new Set(labels)].filter((l) => l >= 0)
        g.axes(-4, 4, -3.3, 3.3)
        xy.forEach(([x, y], i) =>
          g.point(x, y, 6, labels[i] < 0 ? '#aaa' : colors[ids.indexOf(labels[i]) % 6]),
        )
        if (!m) centers.forEach(([x, y]) => g.dot(g.X(x), g.Y(y), 11, 'white', true))
        return [
          ['k', ids.length],
          [count, xy.length],
          ['Noise|Brus|Θόρυβος', labels.filter((l) => l < 0).length],
        ]
      }
    },
    95,
    3,
    10,
  ),
  lab(
    2,
    'overfit',
    'Overfitting|Överanpassning|Υπερπροσαρμογή',
    'Add polynomial terms to noisy training data. A smaller training error can hide a larger test error.|Lägg till polynomtermer. Mindre träningsfel kan dölja större testfel.|Πρόσθεσε πολυωνυμικούς όρους. Μικρότερο σφάλμα εκπαίδευσης μπορεί να κρύβει μεγαλύτερο σφάλμα ελέγχου.',
    'MSE = Σ(yᵢ−ŷᵢ)² / n    φⱼ = xʲ',
    [p('σ', 0, 0.28, 0.8, 0.02), p(size, 12, 18, 40)],
    ([s, n], r) => {
      const sample = (n: number) =>
        seq<Point>(n, (i) => {
          const x = (2 * i) / (n - 1) - 1
          return [x, sin(4 * x) + s * normal(r)]
        })
      const data = sample(n),
        test = sample(101),
        basis: number[][] = []
      return (g, t) => {
        // Orthogonalize powers on the training grid.
        const dot = (a: number[], b: number[]) => sum(a.map((v, i) => v * b[i]))
        const evaluate = (v: number[], x: number) => sum(v.map((a, j) => a * x ** j))
        const grid = (v: number[]) => data.map(([x]) => evaluate(v, x))
        while (basis.length <= t) {
          let u = seq<number>(12, (i) => +(i === basis.length))
          for (const v of basis) {
            const c = dot(grid(u), grid(v))
            u = u.map((x, j) => x - c * v[j])
          }
          const norm = sqrt(dot(grid(u), grid(u)))
          basis.push(u.map((x) => x / norm))
        }
        const weights = basis.slice(0, t + 1).map((v) =>
          dot(
            grid(v),
            data.map((v) => v[1]),
          ),
        )
        const f = (x: number) => sum(weights.map((c, i) => c * evaluate(basis[i], x)))
        const mse = (points: Point[]) => mean(points.map(([x, y]) => (f(x) - y) ** 2))
        g.axes(-1, 1, -2.8, 2.8)
        g.path(curve(-1, 1, f), green)
        test.forEach((v) => g.point(...v, 3, gold))
        data.forEach((v) => g.point(...v, 6, blue))
        return [
          ['Degree|Grad|Βαθμός', t],
          ['Training|Träning|Εκπαίδευση', mse(data), blue],
          ['Test|Test|Έλεγχος', mse(test), gold],
        ]
      }
    },
    11,
    1,
    1,
  ),
  lab(
    2,
    'bias',
    'Sampling & survivorship bias|Urvals- och överlevnadsbias|Μεροληψία επιλογής',
    'Raise the selection threshold. The surviving observations make performance look better even as the population stays the same.|Höj urvalsgränsen. De som återstår verkar bättre trots oförändrad population.|Αύξησε το όριο επιλογής. Οι επιζώντες φαίνονται καλύτεροι ενώ ο πληθυσμός μένει ίδιος.',
    'Bias = E[X ∣ X ≥ c] − E[X]',
    [p('c', -2, 0.5, 2, 0.1)],
    ([c], r) => {
      const data = seq(1500, () => normal(r))
      return (g, t) => {
        const a = data.slice(0, (t + 1) * 10),
          b = a.filter((x) => x >= c),
          bins = histogram(a, 40, -4, 4)
        g.axes(-4, 4, 0, Math.max(...bins))
        g.bars(bins, purple)
        g.bars(histogram(b, 40, -4, 4), green)
        return [
          [average, mean(a), purple],
          ['X ≥ c', b.length, green],
          ['x̄ ≥ c', b.length ? mean(b) : '—', green],
        ]
      }
    },
    149,
    30,
  ),
  lab(
    2,
    'simpson',
    'Simpson’s paradox & confounding|Simpsons paradox|Παράδοξο Simpson',
    'Both groups have a positive trend. Move their centers apart and compare the pooled slope. Group membership is a hidden variable.|Båda grupperna har positiv trend. Flytta isär dem och jämför den gemensamma lutningen.|Και οι δύο ομάδες έχουν θετική τάση. Απομάκρυνε τα κέντρα και σύγκρινε τη συνολική κλίση. Η ομάδα είναι κρυφή μεταβλητή.',
    'Cov(X,Y) = E[Cov(X,Y∣G)] + Cov(E[X∣G],E[Y∣G])',
    [p('Δ', 0, 2, 3, 0.1)],
    ([d], r) => {
      const x = seq(120, () => normal(r) * 0.75),
        y = x.map((a) => a + 0.28 * normal(r))
      return (g, t) => {
        const u = x.map((v, i) => v + ((i % 2 ? 1 : -1) * d * t) / 100),
          v = y.map((v, i) => v - ((i % 2 ? 1 : -1) * d * t) / 100)
        g.axes(-5, 5, -5, 5)
        const all = fit(u, v)
        g.path(curve(-5, 5, all.f), pink)
        u.forEach((x, i) => g.point(x, v[i], 4, colors[i % 2]))
        const slopes = [0, 1].map((j) => {
          const a = u.filter((_, i) => i % 2 === j),
            f = fit(
              a,
              v.filter((_, i) => i % 2 === j),
            )
          g.path(curve(Math.min(...a), Math.max(...a), f.f), colors[j])
          return f.b
        })
        return [
          ['A', slopes[0], blue],
          ['B', slopes[1], gold],
          ['A + B', all.b, pink],
        ]
      }
    },
    100,
    45,
    10,
  ),
  lab(
    2,
    'cherry',
    'Cherry-picking & misleading axes|Selektivt urval och axlar|Επιλεκτικά δεδομένα και άξονες',
    'Zoom the vertical axis and change the reporting window. Compare local and global slopes on the same series.|Zooma y-axeln och ändra tidsfönstret. Jämför lokal och global lutning.|Άλλαξε κλίμακα και χρονικό παράθυρο. Σύγκρινε τοπική και συνολική κλίση.',
    'b = cov(t,y) / var(t)',
    [p('y min', 0, 92, 95), p('Δt', 5, 20, 60)],
    ([lo, w], r) => {
      const data = seq(160, (i) => 100 + 0.02 * i + 2 * sin(0.16 * i) + r())
      return (g, t) => {
        g.axes(0, 160, lo, 108)
        g.path(indexed(data), '#787a92')
        const s = data.slice(t, t + w)
        g.path(
          s.map((y, i) => [i + t, y]),
          gold,
          5,
        )
        return [
          [
            'b₁₆₀',
            fit(
              seq(160, (i) => i),
              data,
            ).b,
          ],
          [
            'b Δt',
            fit(
              seq(w, (i) => i),
              s,
            ).b,
            gold,
          ],
        ]
      }
    },
    100,
    12,
    6,
  ),
  lab(
    2,
    'multiple',
    'P-hacking & spurious correlations|P-hackning och skensamband|Πολλαπλοί έλεγχοι',
    'Search unrelated pairs for the strongest correlation. The nominal false-positive rate applies to one test. The formula assumes independent tests.|Sök starkaste samband bland oberoende par. Felrisken växer med antalet test.|Αναζήτησε την ισχυρότερη συσχέτιση σε ανεξάρτητα ζεύγη. Ο τύπος υποθέτει ανεξάρτητους ελέγχους.',
    'P(≥1 false positive) = 1 − (1−α)ᵐ',
    [n, alpha],
    ([n, a], r) => {
      const pairs = seq(250, () => {
        const x = seq(n, () => normal(r)),
          y = seq(n, () => normal(r))
        return { x, y, ...fit(x, y) }
      })
      return (g, t) => {
        const z = pairs.slice(0, t + 1).reduce((a, b) => (abs(a.r) > abs(b.r) ? a : b))
        g.axes(-4, 4, -4, 4)
        g.path(curve(-4, 4, z.f), gold)
        z.x.forEach((x, i) => g.point(x, z.y[i]))
        return [
          ['m', t + 1],
          ['r', z.r, gold],
          ['P(≥1)', 1 - (1 - a) ** (t + 1), pink],
        ]
      }
    },
    249,
    2,
  ),
]
