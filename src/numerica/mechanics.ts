import {
  lab,
  options,
  p,
  normal,
  seq,
  sum,
  mean,
  histogram,
  blue,
  gold,
  green,
  pink,
  tau,
  curve,
  colors,
  clamp,
  count,
  stepsize,
  energy,
  unstable,
  method,
  angle,
  speed,
  distance,
  rk4,
  type Point,
} from './core.ts'

const { cos, sin, abs, sqrt, hypot, PI, exp } = Math
const mass = 'Mass|Massa|Μάζα'
const grav = p('g', 0.5, 9.81, 24, 0.01)

export const mechanics = [
  lab(
    3,
    'pendulum',
    'Double pendulum|Dubbelpendel|Διπλό εκκρεμές',
    'Release two pendulums a fraction of a degree apart. Compare their paths and energy drift. The equations come from the Lagrangian of two unit rods.|Släpp två pendlar med nästan samma vinkel. Följ banor och energifel. Ekvationerna följer av Lagrangefunktionen för två enhetsstänger.|Άφησε δύο εκκρεμή με σχεδόν ίδιες γωνίες. Σύγκρινε τροχιές και σφάλμα ενέργειας. Οι εξισώσεις προκύπτουν από τη Λαγκρανζιανή για δύο μοναδιαίες ράβδους.',
    'L = T − V    d/dt(∂L/∂θ̇ᵢ) = ∂L/∂θᵢ\n2T=(1+m)ω₁² + mω₂² + 2mω₁ω₂cos(θ₁−θ₂)\nV = −g[(1+m)cos θ₁ + m cos θ₂]',
    [
      p('θ₁ °', 5, 128, 180),
      p('θ₂ °', -180, -32, 180),
      p('Δθ °', 0, 0.1, 3, 0.01),
      grav,
      p('m₂', 0.2, 1.3, 4, 0.1),
      p(stepsize, 0.002, 0.013, 0.04, 0.001),
      options(method, ['RK4', 'Euler']),
    ],
    ([a, b, d, G, m, h, e]) => {
      const rhs = ([x, y, u, v]: number[]) => {
        const s = sin(x - y),
          c = cos(x - y)
        const A = -(1 + m) * G * sin(x) - m * v * v * s,
          B = u * u * s - G * sin(y)
        const du = (A - m * c * B) / (1 + m - m * c * c)
        return [u, v, du, B - c * du]
      }
      const E = ([x, y, u, v]: number[]) =>
        (1 + m) * (0.5 * u * u - G * cos(x)) + m * (0.5 * v * v - G * cos(y) + u * v * cos(x - y))
      const states = seq(2, (i) => [((a + i * d) * PI) / 180, (b * PI) / 180, 0, 0]),
        E0 = E(states[0])
      const tail: Point[][] = [[], []]
      let step = 0,
        bad = false
      return (g, t) => {
        while (step <= 2 * t && !bad) {
          states.forEach((y, i) => {
            const [x, z] = y
            tail[i].push([300 + 85 * (sin(x) + sin(z)), 200 + 85 * (cos(x) + cos(z))])
            if (step > 400) tail[i].shift()
            const v = rhs(y),
              next = e ? y.map((x, j) => x + h * v[j]) : rk4(y, h, rhs)
            if (next.some((x) => !Number.isFinite(x) || abs(x) > 1e4)) bad = true
            else states[i] = next
          })
          step++
        }
        states.forEach(([a, b], i) => {
          const x = 300 + 85 * sin(a),
            y = 200 + 85 * cos(a),
            u = x + 85 * sin(b),
            v = y + 85 * cos(b)
          g.path(tail[i], colors[i] + '97', 2)
          g.line(300, 200, x, y, colors[i], 4)
          g.line(x, y, u, v, colors[i], 4)
          g.dot(x, y, 9, colors[i])
          g.dot(u, v, 10 * sqrt(m), colors[i])
        })
        g.dot(300, 200, 7, 'white')
        const [x, y] = tail[0].at(-1)!,
          [u, v] = tail[1].at(-1)!
        return [
          [energy, bad ? unstable : E(states[0]), blue],
          ['Δ E', E(states[0]) - E0],
          [distance, hypot(u - x, v - y) / 85, gold],
        ]
      }
    },
    1400,
    6,
    30,
  ),

  lab(
    3,
    'gravity',
    'N-body gravity|Gravitation|Βαρύτητα N σωμάτων',
    'Compare a binary, a three-body figure eight and a group of stars. Drag a body to perturb the orbit. Small softening limits close encounters.|Jämför ett par, en åtta med tre kroppar och en stjärngrupp. Dra en kropp för att ändra banan. Kraften mjukas upp vid närkontakt.|Σύγκρινε δυαδικό σύστημα, τρία σώματα σε οκτάρι και αστρική ομάδα. Σύρε ένα σώμα. Η δύναμη εξομαλύνεται σε κοντινές συναντήσεις.',
    'aᵢ = G Σⱼ mⱼ (rⱼ−rᵢ) / (‖rⱼ−rᵢ‖²+ε²)³ᐟ²\nv ← v + aΔt    r ← r + vΔt',
    [p('N', 2, 3, 12), p('G', 0.1, 1, 2, 0.05), p('v ×', 0.1, 1, 1.8, 0.01), p('ε', 0.005, 0.02, 0.2, 0.005)],
    ([n, G, s, eps]) => {
      const a =
        n === 3
          ? [
              [0.97000436, -0.24308753, 0.466203685, 0.43236573],
              [-0.97000436, 0.24308753, 0.466203685, 0.43236573],
              [0, 0, -0.93240737, -0.86473146],
            ]
          : seq(n, (i) => {
              const x = cos((tau * i) / n),
                y = sin((tau * i) / n),
                v = n === 2 ? 0.5 : sqrt(n * 0.38)
              return [x, y, -y * v, x * v]
            })
      a.forEach((row) => {
        row[2] *= s
        row[3] *= s
      })
      const paths: Point[][] = seq(n, () => [])
      let step = 0,
        index = 0
      return (g, t) => {
        g.box(-2.4, 2.4, -1.6, 1.6)
        g.drag = (x, y, start) => {
          if (start) {
            const d = a.map(([u, v]) => hypot(g.X(u) - x, g.Y(v) - y))
            index = d.indexOf(Math.min(...d))
          }
          a[index][0] = (x - 300) / 125
          a[index][1] = (200 - y) / 125
          paths[index] = []
        }
        while (step < t * 6) {
          a.forEach((u) =>
            a.forEach((v) => {
              const x = v[0] - u[0],
                y = v[1] - u[1],
                f = (0.003 * G) / (x * x + y * y + eps * eps) ** 1.5
              u[2] += f * x
              u[3] += f * y
            }),
          )
          a.forEach((u) => {
            u[0] += 0.003 * u[2]
            u[1] += 0.003 * u[3]
          })
          if (step % 6 === 0)
            a.forEach((v, i) => {
              paths[i].push([v[0], v[1]])
              if (paths[i].length > 380) paths[i].shift()
            })
          step++
        }
        a.forEach(([x, y], i) => {
          g.path(paths[i], colors[i % 6] + 'aa', 2)
          g.point(x, y, 16, colors[i % 6] + '33')
          g.point(x, y, 8, colors[i % 6])
        })
        const T = sum(a.map((v) => (v[2] ** 2 + v[3] ** 2) / 2)),
          V = sum(a.map(([x, y], i) => sum(a.slice(0, i).map(([u, v]) => -G / hypot(u - x, v - y, eps)))))
        return [
          ['T', T],
          ['V', V],
          [energy, T + V],
        ]
      }
    },
    950,
    32,
    30,
  ),
  lab(
    3,
    'projectile',
    'Projectile & drag|Kast med luftmotstånd|Βολή με αντίσταση',
    'Compare quadratic drag in blue with the vacuum trajectory. Both launches begin with identical velocity.|Jämför kvadratiskt luftmotstånd i blått med rörelsen i vakuum från samma starthastighet.|Σύγκρινε την τετραγωνική αντίσταση σε μπλε με την τροχιά στο κενό με ίδια αρχική ταχύτητα.',
    'v′ = −g ŷ − k ‖v‖ v',
    [p(angle, 5, 45, 85), p(speed, 2, 24, 80), p('k', 0, 0.025, 0.1, 0.001), grav],
    ([deg, v, k, G]) => {
      const u = v * cos((deg * PI) / 180),
        w = v * sin((deg * PI) / 180),
        h = (2 * w) / G / 240
      const a = [0, 0, u, w],
        path: Point[] = [[0, 0]]
      let y = a
      for (let i = 1; i <= 240; i++) {
        const z = rk4(y, h, ([, , u, v]) => [u, v, -k * hypot(u, v) * u, -G - k * hypot(u, v) * v])
        if (z[1] < 0) {
          path.push([y[0] + ((z[0] - y[0]) * y[1]) / (y[1] - z[1]), 0])
          break
        }
        path.push([z[0], z[1]])
        y = z
      }
      return (g, t) => {
        g.axes(0, u * h * 245, 0, ((w * w) / G) * 0.6)
        g.path(
          curve(0, u * h * 240, (x) => (w * x) / u - 0.5 * G * (x / u) ** 2),
          gold,
        )
        g.path(path.slice(0, t + 1))
        const current = path[Math.min(t, path.length - 1)]
        g.point(...current, 9)
        return [
          ['x', current[0], blue],
          ['y', current[1]],
          ['R₀', u * h * 240, gold],
        ]
      }
    },
    240,
    20,
  ),
  lab(
    3,
    'oscillators',
    'Coupled oscillators|Kopplade oscillatorer|Συζευγμένοι ταλαντωτές',
    'Start one mass moving. Coupling transfers energy to its neighbor and back.|Sätt en massa i rörelse. Kopplingen för energi fram och tillbaka.|Θέσε μία μάζα σε κίνηση. Η σύζευξη μεταφέρει ενέργεια στην άλλη και πίσω.',
    'ω₊ = √k    ω₋ = √(k+2κ)\nx₁,₂ = (cos ω₊t ± cos ω₋t) / 2',
    [p('k', 0.1, 2, 6, 0.1), p('κ', 0, 0.35, 3, 0.05)],
    ([k, c]) =>
      (g, t) => {
        const x = (i: number, u: number) => (cos(sqrt(k) * u) + (i ? -1 : 1) * cos(sqrt(k + 2 * c) * u)) / 2
        const ends = [32, 175 + 73 * x(0, t / 24), 425 + 73 * x(1, t / 24), 568]
        for (let j = 0; j < 3; j++)
          g.path(
            seq(41, (i) => [ends[j] + ((ends[j + 1] - ends[j]) * i) / 40, 100 + sin((i * PI) / 2) * 13]),
            '#aaaecd',
            2,
          )
        g.dot(ends[1], 100, 20, blue)
        g.dot(ends[2], 100, 20, gold)
        g.axes(0, 30, -1, 1, 60, 205, 490, 140)
        for (let j = 0; j < 2; j++)
          g.path(
            curve(0, t / 24, (u) => x(j, u)),
            colors[j],
          )
        return [
          ['x₁', x(0, t / 24), blue],
          ['x₂', x(1, t / 24), gold],
          ['Δω', sqrt(k + 2 * c) - sqrt(k)],
        ]
      },
    720,
    1,
    24,
  ),
  lab(
    3,
    'collision',
    'Elastic & inelastic collisions|Elastiska och oelastiska stötar|Ελαστικές και ανελαστικές κρούσεις',
    'Compare momentum and kinetic energy before and after a collision. Set restitution to zero for sticking.|Jämför rörelsemängd och rörelseenergi. Vid restitution noll fastnar kropparna.|Σύγκρινε ορμή και κινητική ενέργεια. Με μηδενική αποκατάσταση τα σώματα κολλούν.',
    'J = (1+e)(u₁−u₂)/(1/m₁+1/m₂)\nv₁ = u₁−J/m₁    v₂ = u₂+J/m₂',
    [p('m₁', 0.2, 1, 4, 0.1), p('m₂', 0.2, 2, 4, 0.1), p('e', 0, 0.8, 1, 0.05)],
    ([a, b, e]) =>
      (g, t) => {
        const j = (1.5 * (1 + e)) / (1 / a + 1 / b),
          u = t < 90 ? 1 : 1 - j / a,
          v = t < 90 ? -0.5 : j / b - 0.5
        const E = (a * u * u + b * v * v) / 2,
          E0 = (a + 0.25 * b) / 2
        g.dot(300 - 24 * sqrt(a) + (t - 90) * u * 1.35, 175, 24 * sqrt(a), blue)
        g.dot(300 + 24 * sqrt(b) + (t - 90) * v * 1.35, 175, 24 * sqrt(b), gold)
        g.rect(50, 300, 500, 18, pink)
        g.rect(50, 300, (500 * E) / E0, 18, green)
        return [
          ['p', a * u + b * v],
          ['Eₖ', E, green],
          ['Δ Eₖ', E - E0, pink],
        ]
      },
    175,
    0,
    25,
  ),
  lab(
    3,
    'rigid',
    'Rigid body rotation|Rotation av stel kropp|Περιστροφή στερεού',
    'Apply a constant torque to a rectangular plate around its center. Spread out its mass and observe angular acceleration.|Vrid en rektangulär platta kring mitten. Sprid massan och följ vinkelaccelerationen.|Άσκησε σταθερή ροπή σε ορθογώνια πλάκα. Άπλωσε τη μάζα και παρατήρησε τη γωνιακή επιτάχυνση.',
    'I = m(a²+b²)/12    α = τ/I    θ = αt²/2',
    [p(mass, 1, 2, 6, 0.1), p('a', 1, 3, 4, 0.1), p('b', 0.5, 1.3, 3, 0.1), p('τ', 0.1, 0.5, 1, 0.1)],
    ([m, a, b, M]) =>
      (g, t) => {
        const I = (m * (a * a + b * b)) / 12,
          w = (M * t) / 50 / I,
          q = (w * t) / 100
        const ctx = g.ctx
        ctx.save()
        ctx.translate(300, 200)
        ctx.rotate(q)
        g.rect(-30 * a, -30 * b, 60 * a, 60 * b, blue)
        for (const i of [-1, 1]) for (const j of [-1, 1]) g.dot(27 * i * a, 27 * j * b, 7, '#191d32')
        g.dot(0, 0, 10, gold)
        ctx.restore()
        return [
          ['I', I],
          ['ω', w],
          ['E', 0.5 * I * w * w],
        ]
      },
    420,
    40,
    30,
  ),

  lab(
    3,
    'gas',
    'Molecular dynamics & entropy|Molekyldynamik och entropi|Μοριακή δυναμική και εντροπία',
    'Remove a partition in a gas of equal hard disks. Compare spatial entropy and 2D speeds with the Maxwell–Boltzmann law.|Ta bort en skiljevägg i en gas av lika skivor. Jämför rumslig entropi och farter med Maxwell–Boltzmann i två dimensioner.|Αφαίρεσε το χώρισμα σε αέριο ίσων δίσκων. Σύγκρινε εντροπία θέσης και ταχύτητες με τον νόμο Maxwell–Boltzmann σε 2D.',
    'S/k = −Σpᵢ ln pᵢ    f(v) = v exp(−v²/2T)/T\nm = k = 1',
    [p('T', 0.2, 2, 4, 0.1), p(count, 30, 120, 190, 10)],
    ([T, n], r) => {
      const balls = seq(n, (i) => [
        35 + (i % 15) * 15,
        18 + Math.floor(i / 15) * 15,
        sqrt(T) * normal(r),
        sqrt(T) * normal(r),
      ])
      let step = 0
      return (g, t) => {
        while (step < 2 * t) {
          for (const a of balls)
            for (let k = 0; k < 2; k++) {
              const u = k ? 216 : 572,
                l = k ? 12 : 28
              a[k] += a[k + 2] * 0.55
              if (a[k] < l || a[k] > u) {
                a[k] = clamp(a[k], l, u)
                a[k + 2] *= -1
              }
            }
          for (let i = 0; i < n; i++)
            for (let j = 0; j < i; j++) {
              const a = balls[i],
                b = balls[j],
                x = a[0] - b[0],
                y = a[1] - b[1],
                d = x * x + y * y
              if (d > 100 || d === 0) continue
              const v = ((a[2] - b[2]) * x + (a[3] - b[3]) * y) / d
              if (v < 0) {
                a[2] -= v * x
                a[3] -= v * y
                b[2] += v * x
                b[3] += v * y
              }
            }
          step++
        }
        balls.forEach(([x, y, u, v]) => g.dot(x, y, 5, hypot(u, v) > sqrt(2 * T) ? gold : blue))
        const speeds = balls.map((a) => hypot(a[2], a[3])),
          max = 5 * sqrt(T)
        const p = histogram(
          balls.map((a) => a[0]),
          12,
          28,
          572,
        ).map((v) => v / n)
        const bins = histogram(speeds, 28, 0, max).map((y) => (y * 28) / n / max)
        g.axes(0, max, 0, Math.max(...bins, 0.75 / sqrt(T)), 58, 246, 510, 108)
        g.bars(bins, blue + '88')
        g.path(
          curve(0, max, (v) => (v * exp((-v * v) / (2 * T))) / T),
          gold,
        )
        return [
          ['S / k', -sum(p.map((v) => (v ? v * Math.log(v) : 0)))],
          ['S max', Math.log(12)],
          ['T', mean(speeds.map((v) => v * v)) / 2],
        ]
      }
    },
    500,
    0,
    25,
  ),
]
