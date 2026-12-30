import {
  lab,
  options,
  p,
  seq,
  sum,
  blue,
  gold,
  green,
  purple,
  pink,
  tau,
  curve,
  indexed,
  count,
  energy,
  unstable,
  fmt,
  speed,
  rk4,
  type Point,
} from './core.ts'
const { cos, sin, abs, sqrt, hypot, PI, exp } = Math
const view = 'View|Vy|Προβολή'
const temp = p('T', 0.1, 0.85, 1.8, 0.01)

// D2Q9 lattice units. Distribution functions stream after BGK relaxation.
// Periodic transverse boundary, fixed equilibrium inlet and copied outlet.
const cx = [0, 1, 0, -1, 0, 1, -1, -1, 1],
  cy = [0, 0, 1, 0, -1, 1, 1, -1, -1],
  opposite = [0, 3, 4, 1, 2, 7, 8, 5, 6]
function eq(i: number, rho: number, u: number, v: number) {
  const z = 3 * (cx[i] * u + cy[i] * v)
  return (i === 0 ? 4 / 9 : i < 5 ? 1 / 9 : 1 / 36) * rho * (1 + z + 0.5 * z * z - 1.5 * (u * u + v * v))
}
export function fluid(U: number, nu: number, radius: number, shape: number) {
  const w = 168,
    h = 88,
    N = w * h
  let f = new Float64Array(9 * N),
    next = f.slice()
  const vx = new Float64Array(N),
    vy = vx.slice()
  const solid = seq(N, (j) => {
    const y = Math.floor(j / w) - 43,
      x = (j % w) - 38
    return shape === 0
      ? x * x + y * y <= radius ** 2
      : shape === 1
        ? abs(x) <= 1 && abs(y) <= radius
        : abs(x) <= radius && abs(y) <= radius
  })
  for (let i = 0; i < 9; i++) for (let j = 0; j < N; j++) f[i * N + j] = eq(i, 1, U, 0)
  let stable = true
  function step() {
    for (let j = 0; j < N; j++) {
      if (solid[j]) continue
      const x = j % w
      let rho = 0,
        u = 0,
        v = 0
      for (let i = 0; i < 9; i++) {
        const z = f[i * N + j]
        rho += z
        u += cx[i] * z
        v += cy[i] * z
      }
      if (!(rho > 0.3 && rho < 2)) {
        stable = false
        return
      }
      u /= rho
      v /= rho
      vx[j] = u
      vy[j] = v
      for (let i = 0; i < 9; i++) {
        const a = f[i * N + j],
          b = a + (eq(i, rho, u, v) - a) / (0.5 + 3 * nu)
        const target = (j + cx[i] + cy[i] * w + N) % N
        if (x + cx[i] < 0 || x + cx[i] >= w) continue
        if (solid[target]) next[opposite[i] * N + j] = b
        else next[i * N + target] = b
      }
    }
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < N; j += w) {
        next[i * N + j] = eq(i, 1, U, 0)
        next[i * N + j + w - 1] = next[i * N + j + w - 2]
      }
    ;[f, next] = [next, f]
  }
  return { w, h, vx, vy, solid, step, ok: () => stable }
}

export const fields = [
  lab(
    3,
    'flow',
    'Flow & vortex shedding|Flöde och virvlar|Ροή και δίνες',
    'Flow past an obstacle with a lattice Boltzmann approximation to Navier–Stokes. Lower the viscosity and look for an alternating wake. This 2D grid cannot resolve full turbulence.|Flöde runt ett hinder med gitterboltzmannmetoden. Sänk viskositeten och leta efter växlande virvlar. Rutnätet återger inte full turbulens.|Ροή γύρω από εμπόδιο με τη μέθοδο Boltzmann πλέγματος. Μείωσε το ιξώδες για εναλλασσόμενες δίνες. Το δισδιάστατο πλέγμα δεν επιλύει πλήρη τύρβη.',
    'Re = UD/ν    τ = ½ + 3ν\nfᵢ(x+cᵢ,t+1) = fᵢ − (fᵢ−fᵢᵉᵠ)/τ',
    [
      p('U', 0.04, 0.1, 0.11, 0.005),
      p('ν', 0.012, 0.02, 0.1, 0.002),
      p('R', 3, 8, 11),
      options('Obstacle|Hinder|Εμπόδιο', [
        'Disk|Skiva|Δίσκος',
        'Plate|Platta|Πλάκα',
        'Square|Kvadrat|Τετράγωνο',
      ]),
      options(view, ['Vorticity|Vorticitet|Στροβιλότητα', speed]),
    ],
    ([U, nu, R, s, m]) => {
      const flow = fluid(U, nu, R, s),
        { w, h, vx, vy, solid } = flow
      let frames = 0
      return (g, t) => {
        while (frames < 4 * t + 2 && flow.ok()) {
          flow.step()
          frames++
        }
        g.field(
          w,
          h,
          (x, y) => {
            const i = y * w + x
            if (solid[i]) return 0
            if (m) return (hypot(vx[i], vy[i]) / U) * 0.6
            const v =
              x && y && x < w - 1 && y < h - 1 ? (vy[i + 1] - vy[i - 1] - vx[i + w] + vx[i - w]) / 2 : 0
            return 0.44 + 0.44 * Math.tanh(v * 160)
          },
          0,
          42,
          600,
          315,
        )
        for (let j = 4; j < h; j += 8)
          for (let i = 4; i < w; i += 8) {
            const k = j * w + i,
              x = (i * 600) / w,
              y = 42 + (j * 315) / h
            if (!solid[k]) g.arrow(x, y, x + vx[k] * 130, y + vy[k] * 130, '#101328aa')
          }
        if (!flow.ok()) g.text(unstable, 300, 200, pink, 30)
        return [
          ['Re', (2 * R * U) / nu],
          ['τ', 0.5 + 3 * nu],
          ['vᵧ', vy[43 * w + 75]],
        ]
      }
    },
    1400,
    4,
    15,
  ),

  lab(
    3,
    'isotherm',
    'Ideal & real gases|Ideala och reella gaser|Ιδανικά και πραγματικά αέρια',
    'Compare an ideal isotherm with the reduced van der Waals equation. The subcritical loop represents unstable states in this model.|Jämför en ideal isoterm med van der Waals ekvation. Slingan under kritisk temperatur innehåller instabila tillstånd.|Σύγκρινε ιδανική ισόθερμη με την εξίσωση van der Waals. Ο υποκρίσιμος βρόχος περιέχει ασταθείς καταστάσεις.',
    'P = 8T/(3V−1) − 3/V²    Pᵢ = 8T/(3V)',
    [temp],
    ([T]) =>
      (g, t) => {
        const f = (v: number) => (8 * T) / (3 * v - 1) - 3 / (v * v),
          ideal = (v: number) => (8 * T) / (3 * v)
        const v = 0.48 + t / 50
        g.axes(0.4, 4.5, -1, 5)
        g.path(curve(0.41, 4.5, ideal))
        g.path(curve(0.41, 4.5, f), gold)
        g.line(g.X(v), 26, g.X(v), 350, pink)
        return [
          ['V', v],
          ['P ideal', ideal(v), blue],
          ['P vdW', f(v), gold],
        ]
      },
    200,
    20,
    12,
  ),

  lab(
    3,
    'fields',
    'Electric fields & magnetic dipoles|Elektriska fält och magnetiska dipoler|Ηλεκτρικά πεδία και μαγνητικά δίπολα',
    'Compare two point charges with a magnetic dipole. Arrows show direction. Lengths are compressed near strong fields.|Jämför punktladdningar med en magnetisk dipol. Pilarna visar riktning. Starka fält visas med förkortade pilar.|Σύγκρινε σημειακά φορτία με μαγνητικό δίπολο. Τα βέλη δείχνουν κατεύθυνση με συμπιεσμένη κλίμακα.',
    'E ∝ Σ q r / r³    B ∝ [3(m·r̂)r̂ − m]/r³',
    [options(view, ['E', 'B']), p('q₂', -2, -1, 2, 0.1), p('d', 40, 100, 150)],
    ([mode, q, d]) =>
      (g, t) => {
        const a = (t * tau) / 360
        let peak = 0
        for (let x = 15; x < 600; x += 24)
          for (let y = 9; y < 400; y += 24) {
            const u = x - 300,
              v = y - 200,
              r = hypot(u, v)
            let dx = 0,
              dy = 0
            if (mode) {
              const z = (3 * (u * cos(a) + v * sin(a))) / r ** 2
              dx = (z * u - cos(a)) / r ** 3
              dy = (z * v - sin(a)) / r ** 3
            } else
              for (const i of [-1, 1]) {
                const X = u - i * d * cos(a),
                  Y = v - i * d * sin(a),
                  k = (i === 1 ? q : 1) / Math.max(3, hypot(X, Y)) ** 3
                dx += X * k
                dy += Y * k
              }
            const norm = hypot(dx, dy),
              s = (18 * Math.tanh(norm * (mode ? 6e6 : 40000))) / (norm || 1)
            peak = Math.max(peak, norm)
            g.arrow(x, y, x + dx * s, y + dy * s, blue)
          }
        if (mode) g.arrow(300 - 30 * cos(a), 200 - 30 * sin(a), 300 + 30 * cos(a), 200 + 30 * sin(a), gold)
        else
          for (const i of [-1, 1]) {
            const x = 300 + i * d * cos(a),
              y = 200 + i * d * sin(a)
            g.dot(x, y, 16, i < 0 ? pink : gold)
            g.text(i < 0 ? '+' : fmt(q), x, y, '#111', 15)
          }
        return [
          ['θ', t + '°'],
          ['max ∝', peak],
        ]
      },
    360,
    0,
    12,
  ),
  lab(
    3,
    'lorentz',
    'Charged particle|Laddad partikel|Φορτισμένο σωματίδιο',
    'A magnetic field bends the path. A perpendicular electric field adds drift. Compare the trajectory and kinetic energy.|Magnetfältet böjer banan. Ett vinkelrätt elektriskt fält ger drift. Följ rörelseenergin.|Το μαγνητικό πεδίο καμπυλώνει την τροχιά. Ένα κάθετο ηλεκτρικό πεδίο προσθέτει ολίσθηση.',
    'mv′ = q(E + v × B)',
    [p('q/m', -2, 1, 2, 0.1), p('Bz', 0, 1.3, 3, 0.1), p('Ey', -0.4, 0.16, 0.4, 0.02)],
    ([q, b, e]) => {
      let z = [-2, 1, 1, 0]
      const data = seq(501, () => (z = rk4(z, 0.04, ([, , u, v]) => [u, v, q * b * v, q * (e - b * u)])))
      return (g, t) => {
        g.axes(-5, 5, -3.3, 3.3)
        g.path(data.slice(0, t + 1).map((z) => [z[0], z[1]]))
        const [x, y, u, v] = data[t]
        g.point(x, y, 9, gold)
        return [
          ['x', x],
          ['y', y],
          ['Eₖ/m', (u * u + v * v) / 2],
        ]
      }
    },
    500,
    35,
    25,
  ),
  lab(
    3,
    'induction',
    'Faraday induction|Faradays induktion|Επαγωγή Faraday',
    'Rotate a wire loop in a uniform magnetic field. Voltage peaks when flux changes fastest.|Rotera en slinga i ett homogent magnetfält. Spänningen är störst när flödet ändras snabbast.|Περίστρεψε βρόχο σε ομογενές πεδίο. Η τάση κορυφώνεται όταν η ροή αλλάζει ταχύτερα.',
    'Φ = BA cos(ωt)    ε = −N dΦ/dt',
    [p('ω', 0.1, 2, 5, 0.1), p('BA', 0.1, 1, 3, 0.1), p('N', 1, 2, 5)],
    ([w, b, n]) =>
      (g, t) => {
        const a = (w * t) / 40,
          F = (x: number) => cos(w * x) * b,
          V = (x: number) => n * w * b * sin(w * x),
          l = b * Math.max(1, w * n)
        for (let i = 0; i < 8; i++) g.arrow(80 + i * 62, 24, 80 + i * 62, 132, blue)
        g.path(
          [
            [300 - 126 * cos(a), 80 - 60 * sin(a)],
            [300 + 126 * cos(a), 80 + 60 * sin(a)],
          ],
          gold,
          8,
        )
        g.axes(0, 10, -l, l, 60, 185, 500, 164)
        g.path(curve(0, t / 40, F), blue)
        g.path(curve(0, t / 40, V), gold)
        return [
          ['Φ', F(t / 40), blue],
          ['ε', V(t / 40), gold],
        ]
      },
    400,
    4,
    25,
  ),

  lab(
    3,
    'maxwell',
    'Maxwell waves · FDTD|Maxwells vågor · FDTD|Κύματα Maxwell · FDTD',
    'Send a pulse into a dielectric. Staggered electric and magnetic fields advance by half steps. The ends reflect.|Skicka en puls in i ett dielektrikum. E och H uppdateras i halvsteg. Ändarna reflekterar.|Στείλε παλμό σε διηλεκτρικό. Τα πεδία E και H ενημερώνονται με μισό βήμα. Τα άκρα ανακλούν.',
    'Hᵢ ← Hᵢ + C(Eᵢ−Eᵢ₊₁)\nEᵢ ← Eᵢ + (C/εᵢ)(Hᵢ₋₁−Hᵢ)',
    [p('ε₂', 1, 4, 9, 0.2), p('C', 0.1, 0.8, 1, 0.05)],
    ([e, c]) => {
      const E = seq(300, (i) => exp(-(((i - 50) / 14) ** 2))),
        H = [...E]
      let s = 0
      return (g, t) => {
        while (s < t) {
          for (let i = 0; i < 299; i++) H[i] += c * (E[i] - E[i + 1])
          for (let i = 1; i < 299; i++) E[i] += (c * (H[i - 1] - H[i])) / (i >= 150 ? e : 1)
          s++
        }
        g.axes(0, 300, -2.2, 2.2)
        g.rect(312, 26, 248, 324, purple + '22')
        g.path(indexed(E))
        g.path(indexed(H), gold)
        return [
          ['max E', Math.max(...E), blue],
          ['max H', Math.max(...H), gold],
          ['n₂', sqrt(e)],
        ]
      }
    },
    860,
    18,
    30,
  ),

  lab(
    3,
    'schrodinger',
    'Schrödinger wave packet & tunneling|Schrödingers vågpaket och tunnling|Κυματοπακέτο και σήραγγα',
    'A Gaussian packet meets a square barrier. Compare probability on each side before reflections from the walls return. Units set ℏ=m=1.|Ett Gaussiskt vågpaket möter en barriär. Jämför sannolikheten före reflektion från väggarna. Här är ℏ=m=1.|Ένα γκαουσιανό πακέτο συναντά φράγμα. Σύγκρινε πιθανότητες πριν επιστρέψουν ανακλάσεις. Εδώ ℏ=m=1.',
    'i∂ψ/∂t = Hψ    H = −½∂²/∂x² + V\nRe′ = H Im    Im′ = −H Re',
    [p('V₀', 0, 0.15, 0.4, 0.005), p('Δx barrier|Barriärbredd|Πλάτος', 1, 5, 20), p('k', 0.2, 0.46, 1, 0.01)],
    ([V, w, k]) => {
      const N = 380,
        dt = 0.32,
        A = seq(N, (i) => exp(-(((i - 92) / 25) ** 2))),
        s = sqrt(sum(A.map((v) => v * v)))
      const u = A.map((v, i) => (v * cos(k * i)) / s),
        v = A.map((v, i) => (v * sin(k * i)) / s)
      const H = (a: number[], i: number) =>
        a[i] * (1 + (i >= 190 && i < 190 + w ? V : 0)) - (a[i - 1] + a[i + 1]) / 2
      let step = 0
      return (g, t) => {
        while (step < t * 4) {
          for (let i = 1; i < N - 1; i++) v[i] -= 0.5 * dt * H(u, i)
          for (let i = 1; i < N - 1; i++) u[i] += dt * H(v, i)
          for (let i = 1; i < N - 1; i++) v[i] -= 0.5 * dt * H(u, i)
          step++
        }
        const prob = u.map((x, i) => x * x + v[i] * v[i])
        g.axes(0, N, 0, 0.1)
        g.rect(g.X(190), g.Y(V / 4), (g.w * w) / N, (V / 0.4) * g.h, gold + '99')
        g.path(indexed(prob))
        return [
          ['Σ P', sum(prob), blue],
          ['P →', sum(prob.slice(190 + w)), green],
          ['E₀ ≈', 1 - cos(k)],
          ['V₀', V, gold],
        ]
      }
    },
    370,
    65,
    28,
  ),

  lab(
    3,
    'states',
    'Particle in a box & oscillator|Partikel i låda och oscillator|Σωματίδιο σε κουτί και ταλαντωτής',
    'Compare stationary states. The real part oscillates but its probability density stays fixed. Count nodes between the boundaries.|Jämför stationära tillstånd. Realdelen svänger men sannolikhetstätheten är konstant. Räkna noder.|Σύγκρινε στάσιμες καταστάσεις. Το πραγματικό μέρος ταλαντώνεται αλλά η πυκνότητα πιθανότητας μένει σταθερή. Μέτρησε τους κόμβους.',
    'ψₙ ∝ sin(nπx/L)    Eₙ = n²π²/(2L²)\nψⱼ ∝ Hⱼ(x) exp(−x²/2)    Eⱼ = j + ½',
    [options(view, ['Box|Låda|Κουτί', 'Oscillator|Oscillator|Ταλαντωτής']), p('n', 1, 3, 9)],
    ([m, n]) => {
      const E = m ? n - 0.5 : (n * n * PI * PI) / 32
      const psi = curve(
        m ? -6 : 0,
        m ? 6 : 4,
        (x) => {
          if (!m) return sin((n * PI * x) / 4) / sqrt(2)
          let a = 0,
            b = exp((-x * x) / 2) / PI ** 0.25
          for (let j = 1; j < n; j++) [a, b] = [b, sqrt(2 / j) * x * b - sqrt((j - 1) / j) * a]
          return b
        },
        320,
      )
      return (g, t) => {
        g.axes(m ? -6 : 0, m ? 6 : 4, -0.9, 0.9)
        g.path(psi.map(([x, v]) => [x, v * cos(E * t * 0.02)]))
        g.path(
          psi.map(([x, v]) => [x, v * v]),
          gold,
        )
        return [
          [energy, E],
          ['Re ψ', '∿', blue],
          ['ψ*ψ', '≥ 0', gold],
        ]
      }
    },
  ),
  lab(
    3,
    'slits',
    'Double slit & measurement|Dubbelspalt och mätning|Διπλή σχισμή και μέτρηση',
    'Accumulate detections. Which-path information removes the interference term in this idealized far-field model.|Samla träffar. Information om vägen tar bort interferenstermen i modellen.|Συσσώρευσε ανιχνεύσεις. Η γνώση της διαδρομής αφαιρεί τον όρο συμβολής στο μοντέλο μακρινού πεδίου.',
    'I(u) ∝ sinc²(πau) [1 + V cos(2πdu)]',
    [
      p('d / λ', 2, 6, 14, 0.5),
      p('a / λ', 0.2, 1.3, 2, 0.1),
      options(view, ['Coherent|Koherent|Σύμφωνη', 'Measured|Uppmätt väg|Μέτρηση διαδρομής']),
    ],
    ([d, a, m], r) => {
      const f = (x: number) =>
        (x ? sin(PI * a * x) / (PI * a * x) : 1) ** 2 * (1 + (1 - m) * cos(tau * d * x))
      const data = seq<Point>(8000, () => {
        let x
        do {
          x = 2 * r() - 1
        } while (2 * r() > f(x))
        return [x, r()]
      })
      return (g, t) => {
        g.box(-1, 1, 0, 1, 24, 20, 552, 176)
        const n = 40 * (t + 1)
        data.slice(0, n).forEach(([x, y]) => g.point(x, y, 1.4, blue + 'bb'))
        g.axes(-1, 1, 0, 2, 48, 220, 524, 132)
        g.path(curve(-1, 1, f, 500), gold)
        return [
          [count, n, blue],
          ['V', 1 - m, gold],
        ]
      }
    },
    199,
    4,
  ),
  lab(
    3,
    'hydrogen',
    'Hydrogen orbitals|Väteorbitaler|Τροχιακά υδρογόνου',
    'Inspect a rotating plane through the hydrogen probability density. Find the spherical node of the 2s state.|Se ett roterande snitt av sannolikhetstätheten. Hitta noden i 2s.|Δες περιστρεφόμενη τομή της πυκνότητας πιθανότητας. Εντόπισε τον σφαιρικό κόμβο της 2s.',
    'ρ ∝ abs(ψ)²    ψ₁ₛ ∝ e⁻ʳ    ψ₂ₛ ∝ (2−r)e⁻ʳᐟ²\nψ₂ₚ ∝ z e⁻ʳᐟ²    ψ₃d ∝ xz e⁻ʳᐟ³',
    [options(view, ['1s', '2s', '2p', '3d'], 2), p('×', 0.5, 1, 2, 0.05)],
    ([m, z]) =>
      (g, t) => {
        const scale = [3, 9, 9, 16][m] / z
        g.field(216, 144, (i, j) => {
          const x = ((i - 108) * scale) / 72,
            y = ((j - 72) * scale) / 72,
            a = (t * tau) / 360,
            r = hypot(x, y)
          const u = x * cos(a) - y * sin(a),
            v = x * sin(a) + y * cos(a)
          const psi = [
            exp(-r),
            0.5 * (2 - r) * exp(-r / 2),
            1.35 * u * exp(-r / 2),
            0.41 * u * v * exp(-r / 3),
          ][m]
          return sqrt(abs(psi))
        })
        return [
          ['n', [1, 2, 2, 3][m]],
          ['E · eV', -13.6 / [1, 4, 4, 9][m]],
          ['ρ', 'ρ¹ᐟ⁴'],
        ]
      },
    360,
    30,
    10,
  ),
]
