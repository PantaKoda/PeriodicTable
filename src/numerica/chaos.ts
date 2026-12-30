import {
  lab,
  options,
  p,
  normal,
  seq,
  sum,
  mean,
  blue,
  gold,
  purple,
  pink,
  tau,
  indexed,
  colors,
  count,
  rk4,
  type Point,
  rgb,
} from './core.ts'
const { cos, sin, abs, hypot, exp } = Math
const view = 'View|Vy|Προβολή'
const firstView = ([v]: number[]) => v === 0
const secondView = ([v]: number[]) => v === 1
const index = (x: number, y: number, n: number, h = n) => ((y + h) % h) * n + ((x + n) % n)
const neighbors = (i: number, n: number, h = n) => {
  const x = i % n,
    y = Math.floor(i / n)
  return [index(x - 1, y, n, h), index(x + 1, y, n, h), index(x, y - 1, n, h), index(x, y + 1, n, h)]
}

export function lorenz(rho: number, s: number, b: number) {
  return ([x, y, z]: number[]) => [s * (y - x), x * (rho - z) - y, x * y - b * z]
}
export const chaos = [
  lab(
    5,
    'lorenz',
    'Lorenz & Rössler attractors|Lorenz- och Rösslerattraktorer|Ελκυστές Lorenz και Rössler',
    'Two trajectories start almost together. Change ρ to see a steady state or a butterfly. The second system uses a single spiraling band.|Två banor startar nästan lika. Ändra ρ för att se en jämvikt eller en fjäril. Det andra systemet bildar en spiral.|Δύο τροχιές ξεκινούν σχεδόν μαζί. Άλλαξε το ρ για ισορροπία ή πεταλούδα. Το δεύτερο σύστημα σχηματίζει σπείρα.',
    'Lorenz    x′=σ(y−x)   y′=x(ρ−z)−y   z′=xy−βz\nRössler    x′=−y−z   y′=x+0.2y   z′=0.2+z(x−c)',
    [
      options(view, ['Lorenz', 'Rössler']),
      p('ρ', 5, 28, 45, 0.5, firstView),
      p('σ', 6, 10, 16, 0.5, firstView),
      p('β', 1.8, 2.67, 4, 0.01, firstView),
      p('c', 3, 5.7, 8, 0.1, secondView),
      p('log₁₀ Δx', -9, -4, -1),
    ],
    ([m, rho, s, b, c, delta]) => {
      const rhs = m ? ([x, y, z]: number[]) => [-y - z, x + 0.2 * y, 0.2 + z * (x - c)] : lorenz(rho, s, b)
      const trails = seq(2, (i) => [[1 + i * 10 ** delta, 1, 1]])
      return (g, t) => {
        const n = t * 6
        if (m) g.box(-17, 17, -12, 12, 25, 15, 550, 370)
        else g.box(-29, 29, -2, Math.max(52, rho * 1.83), 10, 10, 580, 380)
        trails.forEach((path, j) => {
          while (path.length <= n) path.push(rk4(path.at(-1)!, m ? 0.035 : 0.01, rhs))
          const points = path.slice(-3900).map<Point>(([x, y, z]) => [x, m ? y : z])
          for (let i = 0; i < points.length; i += 120) {
            g.ctx.globalAlpha = 0.22 + 0.78 * Math.min(1, (i + 120) / points.length)
            g.path(points.slice(i, i + 121), j ? gold : blue, j ? 1.55 : 2.1)
          }
          g.ctx.globalAlpha = 1
          g.point(...points.at(-1)!, 6, colors[j])
        })
        const [u, v] = trails.map((path) => path.at(-1)!)
        return [
          ['x', u[0], blue],
          ['x′₀ + Δ', v[0], gold],
          ['‖Δ‖', hypot(...u.map((z, i) => z - v[i])), pink],
        ]
      }
    },
    2200,
    345,
    24,
  ),
  lab(
    5,
    'logistic',
    'Logistic map & bifurcation|Logistisk avbildning|Λογιστικός χάρτης',
    'The upper diagram shows long-run populations for each growth rate. Find successively doubled cycles and chaotic bands.|Övre diagrammet visar populationen på sikt vid varje tillväxttakt. Hitta periodfördubblingar och kaos.|Το πάνω διάγραμμα δείχνει πληθυσμούς για κάθε ρυθμό ανάπτυξης. Βρες διπλασιασμούς περιόδου και χάος.',
    'xₙ₊₁ = r xₙ (1−xₙ)',
    [p('r', 2.5, 3.83, 4, 0.001), p('x₀', 0.01, 0.36, 0.99, 0.01)],
    ([r, x]) => {
      const data = seq(161, (i) => (i ? (x = r * x * (1 - x)) : x))
      let cache: HTMLCanvasElement
      return (g, t) => {
        g.axes(2.5, 4, 0, 1, 54, 18, 506, 185)
        if (!cache) {
          cache = document.createElement('canvas')
          cache.width = 1012
          cache.height = 370
          const c = cache.getContext('2d')!
          c.fillStyle = blue + '99'
          for (let i = 0; i < 1012; i++) {
            const r = 2.5 + (i * 1.5) / 1012
            let x = 0.32
            for (let j = 0; j < 380; j++) {
              x = r * x * (1 - x)
              if (j > 220) c.fillRect(i, (1 - x) * 370, 1.5, 1.8)
            }
          }
        }
        g.ctx.drawImage(cache, 54, 18, 506, 185)
        g.line(g.X(r), 18, g.X(r), 203, gold, 2)
        g.axes(0, 160, 0, 1, 54, 253, 506, 104)
        g.path(indexed(data.slice(0, t + 1)), gold, 2)
        return [
          ['r', r],
          ['xₙ', data[t], gold],
          ['xₙ₊₁', r * data[t] * (1 - data[t])],
        ]
      }
    },
    160,
    24,
    10,
  ),
  lab(
    5,
    'automata',
    'Cellular automata|Cellulära automater|Κυψελικά αυτόματα',
    'Start with one live cell. Read each row as a new generation. Compare rules 30, 90 and 110.|Börja med en levande cell. Varje rad är en generation. Jämför regel 30, 90 och 110.|Ξεκίνα με ένα ενεργό κελί. Κάθε σειρά είναι μια γενιά. Σύγκρινε τους κανόνες 30, 90 και 110.',
    'i = 4L+2C+R    next = bit(rule,i)',
    [p('Rule|Regel|Κανόνας', 0, 90, 255)],
    ([rule]) => {
      const rows = [seq<number>(181, (i) => +(i === 90))]
      return (g, t) => {
        while (rows.length <= t) {
          const row = rows.at(-1)!
          rows.push(row.map((a, i) => (rule >> (4 * (row[i - 1] ?? 0) + 2 * a + (row[i + 1] ?? 0))) & 1))
        }
        rows.forEach((row, j) =>
          row.forEach((v, i) => {
            if (v) g.rect(10 + i * 3.2, 15 + j * 4, 3.2, 4, colors[Math.floor(j / 23)])
          }),
        )
        return [
          ['2⁸', rule.toString(2).padStart(8, '0')],
          [count, sum(rows[t])],
        ]
      }
    },
    90,
    42,
    10,
  ),
  lab(
    5,
    'reaction',
    'Reaction–diffusion|Reaktion och diffusion|Αντίδραση και διάχυση',
    'Two fields diffuse at different speeds and react. Change feed and removal to grow spots or stripes. The edges wrap.|Två fält sprids olika snabbt och reagerar. Ändra tillförsel och förlust för fläckar eller ränder. Kanterna möts.|Δύο πεδία διαχέονται με διαφορετικούς ρυθμούς. Άλλαξε τροφοδοσία και απώλεια για κηλίδες ή λωρίδες. Τα όρια είναι περιοδικά.',
    'u′ = 0.16∇²u − uv² + F(1−u)\nv′ = 0.08∇²v + uv² − (F+k)v',
    [p('F', 0.01, 0.036, 0.07, 0.001), p('k', 0.04, 0.061, 0.071, 0.001)],
    ([F, k], r) => {
      const w = 112,
        h = 76,
        N = w * h
      let u = new Float32Array(N).fill(1),
        v = new Float32Array(N),
        a = u.slice(),
        b = v.slice(),
        s = 0
      const adj = seq(N, (i) => neighbors(i, w, h))
      for (let i = 0; i < 20; i++) {
        const x = w * r(),
          y = h * r()
        for (let j = 0; j < N; j++)
          if (hypot((j % w) - x, Math.floor(j / w) - y) < 4) {
            u[j] = 0.5
            v[j] = 0.24 + 0.04 * r()
          }
      }
      return (g, t) => {
        while (s < t * 8) {
          for (let i = 0; i < N; i++) {
            const [l, h, j, m] = adj[i],
              x = u[i],
              y = v[i],
              z = x * y * y
            a[i] = x + 0.16 * (u[l] + u[h] + u[j] + u[m] - 4 * x) - z + F * (1 - x)
            b[i] = y + 0.08 * (v[l] + v[h] + v[j] + v[m] - 4 * y) + z - (k + F) * y
          }
          ;[u, v, a, b] = [a, b, u, v]
          s++
        }
        g.field(w, h, (x, y) => v[y * w + x] * 2.65)
        return [
          ['ū', mean(Array.from(u))],
          ['v̄', mean(Array.from(v))],
          ['t', s],
        ]
      }
    },
    800,
    25,
    12,
  ),

  lab(
    5,
    'boids',
    'Flocking · boids|Flockbeteende|Σμήνη',
    'Local steering creates collective motion. Balance alignment, attraction and avoidance in a periodic world.|Lokal styrning ger gemensam rörelse. Balansera riktning, sammanhållning och avstånd.|Τοπικοί κανόνες δημιουργούν συλλογική κίνηση. Ρύθμισε ευθυγράμμιση, συνοχή και αποφυγή.',
    'Δv ∝ A(⟨v⟩−v) + C⟨Δr⟩ − SΣ Δr/‖Δr‖²',
    [
      p('A', 0, 0.12, 0.3, 0.01),
      p('C', 0, 0.008, 0.025, 0.001),
      p('S', 0, 1.8, 4, 0.1),
      p(count, 20, 78, 140),
    ],
    ([A, C, S, n], r) => {
      let a = seq(n, () => {
          const z = r() * tau
          return [600 * r(), 400 * r(), 2 * cos(z), 2 * sin(z)]
        }),
        i = 0
      return (g, t) => {
        while (i < t) {
          a = a.map(([x, y, u, v]) => {
            let dx = 0,
              dy = 0,
              k = 0
            for (const [X, Y, U, V] of a) {
              const m = ((X - x + 900) % 600) - 300,
                l = ((Y - y + 600) % 400) - 200,
                d = m * m + l * l
              if (!d || d > 4900) continue
              k++
              dx += A * (U - u) + m * (C - S / d)
              dy += A * (V - v) + l * (C - S / d)
            }
            const b = u + dx / (k || 1),
              c = v + dy / (k || 1),
              z = hypot(b, c) || 1
            return [(x + (2 * b) / z + 600) % 600, (y + (2 * c) / z + 400) % 400, (2 * b) / z, (2 * c) / z]
          })
          i++
        }
        a.forEach(([x, y, u, v]) =>
          g.arrow(x - 3 * u, y - 3 * v, x + 3 * u, y + 3 * v, rgb(180 + Math.atan2(v, u) * 32)),
        )
        return [
          [count, n],
          ['‖v̄‖', hypot(mean(a.map((v) => v[2])), mean(a.map((v) => v[3])))],
        ]
      }
    },
    900,
    40,
    30,
  ),
  lab(
    5,
    'sand',
    'Sandpile avalanches|Sandlaviner|Χιονοστιβάδες άμμου',
    'Add grains at the center. A cell with four or more transfers one to each neighbor. Grains can leave through the edges.|Lägg sand i mitten. En ruta med minst fyra korn ger ett till varje granne. Korn kan lämna kanterna.|Πρόσθεσε κόκκους στο κέντρο. Με τέσσερις ή περισσότερους το κελί δίνει έναν σε κάθε γείτονα. Τα άκρα χάνουν κόκκους.',
    'h ≥ 4 ⇒ h ← h−4    hⱼ ← hⱼ+1',
    [p('Δh', 1, 21, 80)],
    ([a]) => {
      const w = 81,
        N = w * w,
        b = new Int32Array(N),
        center = (N - 1) / 2
      let step = 0,
        topples = 0
      return (g, t) => {
        while (step <= t) {
          b[center] += a
          const queue = [center]
          topples = 0
          while (queue.length) {
            const i = queue.pop()!,
              v = b[i] >> 2
            if (!v) continue
            b[i] -= 4 * v
            topples += v
            for (const j of [i - w, i + w, i - 1, i + 1])
              if (j >= 0 && j < N && Math.abs((j % w) - (i % w)) <= 1) {
                b[j] += v
                if (b[j] >= 4) queue.push(j)
              }
          }
          step++
        }
        g.ctx.imageSmoothingEnabled = false
        g.field(w, w, (x, y) => b[x + y * w] / 3, 100, 0, 400, 400)
        g.ctx.imageSmoothingEnabled = true
        return [
          ['Σ h', sum(Array.from(b))],
          ['Topplings|Ras|Ανατροπές', topples],
        ]
      }
    },
    350,
    55,
    12,
  ),

  lab(
    5,
    'fractal',
    'Mandelbrot & Julia sets|Mandelbrot- och Juliamängder|Σύνολα Mandelbrot και Julia',
    'Tap to recenter and zoom in. In the Mandelbrot plane each pixel represents c. In a Julia set it represents the initial value.|Tryck för att centrera och zooma. Varje pixel står för c i Mandelbrotplanet och för startvärdet i Juliamängden.|Πάτησε για εστίαση και μεγέθυνση. Κάθε σημείο δίνει το c στο Mandelbrot και την αρχική τιμή στη Julia.',
    'zₙ₊₁ = zₙ²+c    abs(z) > 2 ⇒ escape (abs(c) ≤ 2)',
    [
      options(view, ['Mandelbrot', 'Julia']),
      p('Re c', -1.4, -0.79, 0.6, 0.01, secondView),
      p('Im c', -1, 0.15, 1, 0.01, secondView),
      p('×', 1, 1, 15, 0.1),
    ],
    ([m, a, b, zoom]) => {
      let cx = m ? 0 : -0.6,
        cy = 0,
        half = 1.27 / zoom
      return (g, t) => {
        g.drag = (x, y, start) => {
          if (start) {
            cx += ((x - 300) * half) / 200
            cy -= ((y - 200) * half) / 200
            half = Math.max(1e-10, half * 0.48)
          }
        }
        const limit = t + 8
        g.field(330, 220, (i, j) => {
          const x = cx + ((i - 165) * half) / 110,
            y = cy - ((j - 110) * half) / 110
          let u = m ? x : 0,
            v = m ? y : 0,
            k = 0
          while (k < limit && u * u + v * v <= 4) {
            const old = u
            u = u * u - v * v + (m ? a : x)
            v = 2 * old * v + (m ? b : y)
            k++
          }
          return k === limit ? 0 : 0.19 + 0.78 * (0.5 + 0.5 * cos(0.32 * k + 2))
        })
        return [
          ['N', limit],
          ['Re', cx],
          ['Im', cy],
          ['×', 1.27 / half],
        ]
      }
    },
    120,
    36,
    6,
  ),

  lab(
    5,
    'kuramoto',
    'Kuramoto synchronization|Kuramotos synkronisering|Συγχρονισμός Kuramoto',
    'Each oscillator has a natural frequency. Turn up coupling and watch the gold order parameter grow.|Varje oscillator har en egenfrekvens. Öka kopplingen och följ den gula ordningsparametern.|Κάθε ταλαντωτής έχει ιδιοσυχνότητα. Αύξησε τη σύζευξη και δες τη χρυσή παράμετρο τάξης.',
    'z = Σ exp(iθⱼ)/N    θ′ = ω + K Im(z exp(−iθ))',
    [p('K', 0, 2.1, 6, 0.05), p('σ', 0, 0.7, 2, 0.05), p(count, 10, 90, 250)],
    ([K, s, n], r) => {
      const w = seq(n, () => 1 + s * normal(r)),
        a = seq(n, () => r() * tau)
      let x = 0,
        y = 0,
        i = 0
      const line: number[] = []
      return (g, t) => {
        while (i <= t) {
          x = mean(a.map(cos))
          y = mean(a.map(sin))
          line.push(hypot(x, y))
          a.forEach((z, j) => (a[j] += 0.045 * (w[j] + K * (y * cos(z) - x * sin(z)))))
          i++
        }
        g.dot(175, 200, 134, '#787696', true)
        a.forEach((z, j) => g.dot(175 + 134 * cos(z), 200 - 134 * sin(z), 5, colors[j % 6]))
        g.arrow(175, 200, 175 + 134 * x, 200 - 134 * y, gold)
        g.axes(0, Math.max(100, t), 0, 1, 365, 90, 198, 200)
        g.path(indexed(line), gold)
        return [
          ['K', K],
          ['R', hypot(x, y), gold],
          [count, n],
        ]
      }
    },
    600,
    10,
    30,
  ),

  lab(
    5,
    'ising',
    'Ising phase transition|Isingmodellens fasövergång|Μετάβαση φάσης Ising',
    'Flip spins using Metropolis updates. Compare thermal disorder with aligned domains below the square lattice critical temperature, about 2.269 in these units.|Vänd spinn med Metropolis. Jämför termisk oordning och domäner under kritisk temperatur, ungefär 2,269.|Άλλαξε σπιν με τον αλγόριθμο Metropolis. Σύγκρινε την αταξία με περιοχές ευθυγράμμισης κάτω από την κρίσιμη θερμοκρασία περίπου 2,269.',
    'ΔE = 2sᵢ Σⱼ sⱼ    P = min(1, exp(−ΔE/T))',
    [p('T', 0.1, 2.1, 5, 0.05)],
    ([T], r) => {
      const n = 64,
        N = n * n,
        s = seq(N, () => (r() < 0.5 ? 1 : -1)),
        adj = seq(N, (i) => neighbors(i, n))
      let step = 0
      return (g, t) => {
        while (step < t) {
          for (let j = 0; j < N; j++) {
            const i = Math.floor(r() * N),
              [a, b, c, d] = adj[i]
            const e = 2 * s[i] * (s[a] + s[b] + s[c] + s[d])
            if (e <= 0 || r() < exp(-e / T)) s[i] *= -1
          }
          step++
        }
        s.forEach((v, i) =>
          g.rect(108 + (i % n) * 6, 8 + Math.floor(i / n) * 6, 6, 6, v === 1 ? blue : purple + '55'),
        )
        return [
          ['T', T],
          ['M', mean(s)],
          ['+1', (1 + mean(s)) / 2, blue],
        ]
      }
    },
    550,
    14,
    18,
  ),

  lab(
    5,
    'percolation',
    'Site percolation|Perkolation|Διήθηση',
    'Open sites with probability p. Can the flood reach the bottom along four-neighbor paths?|Öppna rutor med sannolikhet p. Når vattnet botten via fyra grannar?|Άνοιξε κελιά με πιθανότητα p. Φτάνει το νερό κάτω με τέσσερις γείτονες;',
    'P(open) = p    Aₜ₊₁ = Aₜ ∪ open neighbors(Aₜ)',
    [p('p', 0.1, 0.64, 0.99, 0.01)],
    ([p], r) => {
      const w = 72,
        h = 48,
        grid = seq(w * h, () => (r() < p ? Infinity : -1)),
        q: number[] = []
      grid.forEach((v, i) => {
        if (i < w && v > 0) {
          grid[i] = 0
          q.push(i)
        }
      })
      for (let k = 0; k < q.length; k++) {
        const i = q[k]
        for (const j of [i + 1, i - 1, i - w, i + w])
          if (grid[j] === Infinity && abs((j % w) - (i % w)) < 2) {
            grid[j] = grid[i] + 1
            q.push(j)
          }
      }
      return (g, t) => {
        grid.forEach((v, i) => {
          if (v >= 0) g.rect(12 + (i % w) * 8, 8 + Math.floor(i / w) * 8, 7.5, 7.5, v <= t ? blue : '#4b5066')
        })
        return [
          [count, q.filter((i) => grid[i] <= t).length],
          ['↓', +grid.slice(-w).some((v) => v >= 0 && v <= t)],
        ]
      }
    },
    160,
    8,
    15,
  ),
]
