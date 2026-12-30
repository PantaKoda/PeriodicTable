import {
  lab,
  options,
  p,
  seq,
  sum,
  mean,
  variance,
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
  size,
  theory,
  observed,
  count,
  trials,
} from './core.ts'
import { betaPDF, gaussian } from './distributions.ts'

const prob = p('p', 0.05, 0.5, 0.95, 0.05)
const { PI, sqrt, cos, sin, log } = Math
export const probability = [
  lab(
    1,
    'galton',
    'Galton board|Galtonbräde|Πίνακας Galton',
    'At each pin the ball goes right with probability p. Count all the paths to each bin.|Vid varje stift går kulan åt höger med sannolikhet p. Räkna vägarna till varje fack.|Σε κάθε καρφί η μπάλα πάει δεξιά με πιθανότητα p. Μέτρησε τις διαδρομές ανά θήκη.',
    'P(X=k) = C(n,k)pᵏ(1−p)ⁿ⁻ᵏ',
    [p('n', 4, 12, 20), prob],
    ([n, q], r) => {
      const bins = Array(n + 1).fill(0)
      const paths = seq(3100, () => {
        let x = 0
        return [0, ...seq(n, () => (x += +(r() < q)))]
      })
      const dx = 525 / (n + 1),
        dy = 247 / n,
        X = (i: number, j: number) => 300 + dx * (j - i / 2)
      let done = 0
      return (g, t) => {
        const end = t * 10
        while (done < end) bins[paths[done++][n]]++
        for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) g.dot(X(i, j), 28 + i * dy, 3, '#9b95c1')
        for (let i = 0; i < 60; i++) {
          const a = ((i / 60 + t / 48) % 1) * n,
            k = Math.floor(a),
            row = paths[end + i]
          const x = X(k, row[k]),
            y = X(k + 1, row[k + 1])
          g.dot(x + (y - x) * (a - k), 25 + a * dy, 4.2, gold)
        }
        bins.forEach((v, i) => {
          const h = (95 * v) / Math.max(...bins, 1)
          g.rect(X(n, i) - dx * 0.46, 385 - h, dx * 0.92, h, blue)
        })
        return [
          [count, end],
          [average, end ? sum(bins.map((v, i) => v * i)) / end : 0, blue],
          ['np', n * q, gold],
        ]
      }
    },
    300,
    10,
  ),
  lab(
    1,
    'clt',
    'Central limit theorem|Centrala gränsvärdessatsen|Κεντρικό οριακό θεώρημα',
    'Compare standardized sample means with a Gaussian. A Cauchy mean keeps its original spread even for large samples.|Jämför standardiserade medelvärden med normalkurvan. Cauchymedelvärdet behåller spridningen.|Σύγκρινε τυποποιημένους μέσους με την κανονική. Ο μέσος Cauchy διατηρεί τη διασπορά του.',
    'Z = √n (X̄−μ) / σ    Cauchy → X̄',
    [p(size, 1, 6, 100), options('X', ['Exp(1)', 'U(0,1)', 'Cauchy'])],
    ([n, m], r) => {
      const data = seq(4000, () =>
        mean(
          seq(n, () =>
            m === 2
              ? Math.tan(PI * (r() - 0.5))
              : sqrt(n) * (m === 0 ? -log(r()) - 1 : (r() - 0.5) * sqrt(12)),
          ),
        ),
      )
      return (g, t) => {
        const x = data.slice(0, (t + 1) * 20)
        g.axes(-5, 5, 0, 0.68)
        g.bars(
          histogram(x, 50, -5, 5).map((a) => (a * 5) / x.length),
          blue,
        )
        g.path(curve(-5, 5, gaussian), gold)
        return [
          [trials, x.length],
          [average, mean(x)],
          ['σ²', variance(x)],
        ]
      }
    },
    199,
    10,
  ),
  lab(
    1,
    'lln',
    'Law of large numbers|Stora talens lag|Νόμος μεγάλων αριθμών',
    'Follow three independent running proportions. More trials usually narrow the fluctuations.|Följ tre oberoende andelar. Fler försök brukar minska svängningarna.|Παρακολούθησε τρία ανεξάρτητα ποσοστά. Οι διακυμάνσεις συνήθως μικραίνουν.',
    'X̄ₙ = Σ Xᵢ / n    Var(X̄ₙ) = p(1−p)/n',
    [prob],
    ([q], r) => {
      const series = seq(3, () => {
        let s = 0
        return seq(1200, (i) => (s += +(r() < q)) / (i + 1))
      })
      return (g, t) => {
        const n = 4 * (t + 1)
        g.axes(0, n, 0, 1)
        g.path(
          [
            [0, q],
            [n, q],
          ],
          green,
          2,
        )
        series.forEach((s, i) => g.path(indexed(s.slice(0, n)), colors[i], 2))
        return [
          [trials, n],
          ['p', q, green],
          ['X̄₁', series[0][n - 1], blue],
        ]
      }
    },
    299,
    12,
  ),

  lab(
    1,
    'monty',
    'Monty Hall',
    'Choose a door and a strategy. The host opens an unchosen losing door. Step to play one round or run batches up to a million.|Välj dörr och strategi. Värden öppnar en annan nitlott. Stega en omgång eller kör upp till en miljon.|Διάλεξε πόρτα και στρατηγική. Ο παρουσιαστής ανοίγει άλλη άδεια πόρτα. Παίξε έναν γύρο ή έως ένα εκατομμύριο.',
    'P(stay) = 1/3    P(switch) = 1 − 1/3',
    [
      options('Door|Dörr|Πόρτα', ['1', '2', '3']),
      options('Strategy|Strategi|Στρατηγική', ['Stay|Stanna|Παραμονή', 'Switch|Byt|Αλλαγή'], 1),
      options('Batch|Omgång|Παρτίδα', ['1', '100', '10 000']),
    ],
    ([door, swap, b], r) => {
      let played = 0,
        wins = 0,
        prize = -1,
        open = -1,
        last = -1
      return (g, t) => {
        while (played < t * [1, 100, 10000][b]) {
          prize = Math.floor(3 * r())
          open = door === prize ? (door + 1 + Math.floor(r() * 2)) % 3 : 3 - door - prize
          last = swap ? 3 - door - open : door
          wins += +(last === prize)
          played++
        }
        for (let i = 0; i < 3; i++) {
          const x = 55 + 170 * i
          g.rect(x, 52, 146, 232, i === door ? gold : '#8584b5')
          g.rect(x + 6, 58, 134, 220, i === open ? '#262841' : i === prize ? green : '#41476c')
          g.text(
            i === prize ? '★' : i === open ? '×' : String(i + 1),
            x + 73,
            163,
            i === prize ? '#161830' : 'white',
            60,
          )
          if (i === last) g.text('▲', x + 73, 310, blue, 28)
        }
        g.rect(55, 345, 486, 16, '#3e425f')
        g.rect(55, 345, (486 * wins) / (played || 1), 16, blue)
        return [
          [trials, played],
          [observed, played ? wins / played : '—', blue],
          [theory, (1 + swap) / 3, gold],
        ]
      }
    },
    100,
    0,
    3,
  ),
  lab(
    1,
    'birthday',
    'Birthday paradox|Födelsedagsparadoxen|Παράδοξο γενεθλίων',
    'When does a shared birthday become likely? Assume 365 equally likely days and independent birthdays.|När delar två personer troligen födelsedag? Anta 365 lika troliga dagar.|Πότε είναι πιθανή μια σύμπτωση γενεθλίων; Υπόθεσε 365 ισοπίθανες ημέρες.',
    'P(match) = 1 − ∏ᵢ₌₀ⁿ⁻¹ (1−i/365)',
    [p(size, 2, 23, 80)],
    ([n], r) => {
      const exact = seq(81, (i) => 1 - seq(i, (k) => 1 - k / 365).reduce((a, b) => a * b, 1))
      let hits = 0,
        done = 0
      return (g, t) => {
        while (done < (t + 1) * 20) {
          hits += +(new Set(seq(n, () => Math.floor(365 * r()))).size < n)
          done++
        }
        g.axes(0, 80, 0, 1)
        g.path(indexed(exact), gold)
        g.line(g.X(n), 350, g.X(n), g.Y(exact[n]), pink)
        g.point(n, hits / done, 8)
        return [
          [trials, done],
          [observed, hits / done, blue],
          [theory, exact[n], gold],
        ]
      }
    },
    249,
    1,
  ),
  lab(
    1,
    'ruin',
    'Gambler’s ruin|Spelarens ruin|Χρεοκοπία παίκτη',
    'Follow 80 walks until they reach 0 or 40. Absorbing boundaries trap every path that reaches them.|Följ 80 banor tills de når 0 eller 40. Där stannar de.|Ακολούθησε 80 διαδρομές μέχρι το 0 ή το 40. Τα όρια είναι απορροφητικά.',
    'Xₙ₊₁ = Xₙ ± 1    P(hit 40 first) = X₀/40   (p=½)',
    [prob, p('X₀', 1, 12, 39)],
    ([q, x], r) => {
      const walks = seq(80, () => [x])
      return (g, t) => {
        g.axes(0, Math.max(100, t), 0, 40)
        // Consume random draws in time order even when seeking many frames ahead.
        while (walks[0].length <= t)
          for (const w of walks) {
            const a = w.at(-1)!
            w.push(a === 0 || a === 40 ? a : a + (r() < q ? 1 : -1))
          }
        let zero = 0,
          goal = 0
        walks.forEach((w, i) => {
          const a = w.at(-1)!
          if (i < 30) g.path(indexed(w), colors[i % 6] + '99', 1.5)
          zero += +(a === 0)
          goal += +(a === 40)
        })
        return [
          ['0', zero, pink],
          ['40', goal, green],
          ['0 < X < 40', 80 - zero - goal],
        ]
      }
    },
    600,
    30,
    30,
  ),
  lab(
    1,
    'markov',
    'Markov chains|Markovkedjor|Αλυσίδες Markov',
    'Move probability between two states. A and B exchange fractions p and q at each step.|Flytta sannolikhet mellan två tillstånd. A och B byter andelarna p och q.|Μετέφερε πιθανότητα μεταξύ δύο καταστάσεων. Τα Α και Β ανταλλάσσουν ποσοστά p και q.',
    'aₙ₊₁ = (1−p)aₙ + q(1−aₙ)\na∞ = q/(p+q)',
    [p('A → B', 0, 0.8, 1, 0.01), p('B → A', 0, 0.95, 1, 0.01), p('A₀', 0, 1, 1, 0.05)],
    ([p, q, a]) => {
      const line = seq(81, (i) => (i ? (a = (1 - p) * a + q * (1 - a)) : a))
      return (g, t) => {
        g.axes(0, 80, 0, 1, 60, 220, 500, 130)
        g.path(indexed(line.slice(0, t + 1)))
        const v = line[t]
        g.arrow(222, 82, 378, 82, blue)
        g.arrow(378, 120, 222, 120, gold)
        g.dot(140, 98, 28 + 52 * v, blue)
        g.dot(460, 98, 80 - 52 * v, gold)
        g.text('A', 140, 98, '#111', 24)
        g.text('B', 460, 98, '#111', 24)
        return [
          ['P(A)', v, blue],
          ['P(B)', 1 - v, gold],
          ['π(A)', p + q ? q / (p + q) : '—'],
        ]
      }
    },
    80,
    1,
    4,
  ),
  lab(
    1,
    'bayes',
    'Bayesian updating|Bayesiansk uppdatering|Μπεϋζιανή ενημέρωση',
    'Estimate an unknown coin bias. Each success increments α and each failure increments β.|Skatta en okänd myntsannolikhet. Varje träff ökar α och varje miss ökar β.|Εκτίμησε την πιθανότητα επιτυχίας. Κάθε επιτυχία αυξάνει το α και κάθε αποτυχία το β.',
    'Beta(α,β) × pˢ(1−p)ᶠ ∝ Beta(α+s,β+f)',
    [p('α', 1, 3, 30), p('β', 1, 6, 30), prob],
    ([a, b, q], r) => {
      let s = 0
      const hits = seq(301, (i) => (s += +(i > 0 && r() < q)))
      return (g, t) => {
        const A = a + hits[t],
          B = b + t - hits[t],
          prior = curve(0, 1, (x) => betaPDF(a, b, x)),
          post = curve(0, 1, (x) => betaPDF(A, B, x))
        g.axes(0, 1, 0, Math.max(...[...prior, ...post].map((x) => x[1])) * 1.1)
        g.path(prior, purple)
        g.path(post, blue)
        g.line(g.X(q), 26, g.X(q), 350, gold)
        return [
          ['p', q, gold],
          ['μ₀', a / (a + b), purple],
          ['μₙ', A / (A + B), blue],
        ]
      }
    },
    300,
    0,
    8,
  ),
  lab(
    1,
    'bertrand',
    'Bertrand’s chords|Bertrands kordor|Χορδές Bertrand',
    'Choose how to sample a random chord. Gold marks chords longer than the side of an inscribed equilateral triangle.|Välj hur en korda slumpas. Gult markerar kordor längre än sidan i en inskriven liksidig triangel.|Διάλεξε τρόπο τυχαίας δειγματοληψίας χορδών. Οι χρυσές ξεπερνούν την πλευρά εγγεγραμμένου ισόπλευρου τριγώνου.',
    'L = 2√(1−d²)    L > √3 ⇔ d < 1/2',
    [
      options('Randomize|Slumpa|Τυχαία επιλογή', [
        'Endpoints|Ändpunkter|Άκρα',
        'Radius|Radie|Ακτίνα',
        'Disk area|Skivans area|Εμβαδόν δίσκου',
      ]),
    ],
    ([m], r) => {
      const chords = seq(2500, () => [
        m === 0 ? Math.abs(cos(PI * r())) : m === 1 ? r() : sqrt(r()),
        tau * r(),
      ])
      return (g, t) => {
        const n = 10 * (t + 1)
        for (const [d, a] of chords.slice(Math.max(0, n - 130), n)) {
          const x = 300 + 174 * d * cos(a),
            y = 200 + 174 * d * sin(a),
            h = 174 * sqrt(1 - d * d)
          g.line(
            x - h * sin(a),
            y + h * cos(a),
            x + h * sin(a),
            y - h * cos(a),
            (d < 0.5 ? gold : blue) + '99',
            1.5,
          )
        }
        g.dot(300, 200, 174, 'white', true)
        g.dot(300, 200, 87, pink, true)
        return [
          [trials, n],
          [observed, chords.slice(0, n).filter(([d]) => d < 0.5).length / n],
          [theory, [1 / 3, 1 / 2, 1 / 4][m], gold],
        ]
      }
    },
    249,
    2,
  ),
  lab(
    1,
    'inspection',
    'Inspection paradox|Inspektionsparadoxen|Παράδοξο επιθεώρησης',
    'Buses alternate short and long gaps. A random passenger lands in a long gap more often.|Bussarna har omväxlande korta och långa intervall. Slumpmässiga resenärer träffar oftare långa intervall.|Εναλλάσσονται μικρά και μεγάλα διαστήματα λεωφορείων. Ένας τυχαίος επιβάτης συναντά συχνότερα μεγάλα διαστήματα.',
    'E[gap at arrival] = (a²+b²)/(a+b)',
    [p('a', 1, 2, 10), p('b', 10, 18, 40)],
    ([a, b], r) => {
      const x = seq(500, () => [r() * 550 + 25, r() * 270 + 60])
      return (g, t) => {
        const k = 550 / 5,
          u = a / (a + b)
        for (let i = 0; i < 5; i++) {
          g.rect(25 + i * k, 44, k * u, 310, blue + '66')
          g.rect(25 + i * k + k * u, 44, k * (1 - u), 310, gold + '66')
          g.line(25 + i * k, 44, 25 + i * k, 354, 'white')
        }
        const arrivals = x.slice(0, t + 1)
        arrivals.forEach(([x, y]) => g.dot(x, y, 3, 'white'))
        return [
          ['(a+b)/2', (a + b) / 2],
          [observed, mean(arrivals.map(([x]) => ((x - 25) % k < k * u ? a : b)))],
          [theory, (a * a + b * b) / (a + b)],
        ]
      }
    },
    499,
    10,
  ),
  lab(
    1,
    'prosecutor',
    'Prosecutor’s fallacy|Åklagarens felslut|Πλάνη του κατηγόρου',
    'A match is certain for the source. Grow the candidate pool and compare false matches with true ones.|Källan ger alltid träff. Öka gruppen och jämför falska träffar med sanna.|Η πηγή ταιριάζει πάντα. Μεγάλωσε την ομάδα και σύγκρινε ψευδείς και αληθινές αντιστοιχίες.',
    'P(source given match) = 1 / [1 + (N−1)p]',
    [p('N', 2, 1000, 5000), p('p', 0.001, 0.01, 0.1, 0.001)],
    ([N, p]) =>
      (g, t) => {
        const n = 1 + Math.round(((N - 1) * t) / 100),
          f = (x: number) => 1 / (1 + (x - 1) * p)
        g.axes(1, N, 0, 1)
        g.path(curve(1, N, f))
        g.point(n, f(n), 7, gold)
        return [
          ['N', n],
          ['P(match ∣ other)', p],
          ['P(source ∣ match)', f(n), gold],
        ]
      },
    100,
    15,
    8,
  ),
  lab(
    1,
    'petersburg',
    'St. Petersburg paradox|Sankt Petersburg-paradoxen|Παράδοξο Αγίας Πετρούπολης',
    'Double the reward for each toss until the first head. The cap limits rare enormous outcomes.|Dubbla belöningen tills första kronan. Taket begränsar extrema utfall.|Διπλασίασε την ανταμοιβή μέχρι την πρώτη κορώνα. Το όριο περιορίζει τις ακραίες τιμές.',
    'X = 2^min(k,m)    P(K=k) = 2⁻ᵏ    E[X] = m+1',
    [p('m', 2, 12, 25)],
    ([m], r) => {
      let total = 0
      const path = seq(5000, (i) => (total += 2 ** Math.min(m, Math.ceil(-Math.log2(r())))) / (i + 1))
      return (g, t) => {
        const n = (t + 1) * 20,
          y = path.slice(0, n)
        g.axes(0, n, 0, Math.max(m + 2, ...y))
        g.path(indexed(y))
        g.path(
          [
            [0, m + 1],
            [n, m + 1],
          ],
          gold,
        )
        return [
          [trials, n],
          [average, y[n - 1], blue],
          [theory, m + 1, gold],
        ]
      }
    },
    249,
    3,
  ),
]
