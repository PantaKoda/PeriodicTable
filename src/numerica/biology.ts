import {
  lab,
  p,
  blue,
  gold,
  green,
  purple,
  pink,
  clamp,
  fmt,
  seq,
  curve,
  tau,
  type Graph,
  type Lab,
  type Model,
  type Param,
  type Point,
} from './core.ts'

export const biologyGroup = 6
const { cos, sin, exp, PI, log2, abs, max, min } = Math
const red = '#ff7082',
  ice = '#78ccff',
  coral = '#ffab92',
  ink = '#131629',
  white = '#fff8ed'
const elapsed = 'Time (s)|Tid (s)|Χρόνος (s)'
const ms = 'Time (ms)|Tid (ms)|Χρόνος (ms)'
const ease = (x: number) => (1 - cos(PI * clamp(x))) / 2
const fraction = (x: number) => x - Math.floor(x)

function biologyLab(
  id: string,
  name: string,
  note: string,
  theory: string,
  formula: string,
  params: Param[],
  model: Model,
  steps: number,
  start: number,
  fps = 24,
) {
  return { ...lab(biologyGroup, id, name, note, formula, params, model, steps, start, fps), theory }
}

// The drawings are schematics in the same 600 × 400 logical space as the plots.
type Segment = Point | [number, number, number, number, number, number]
function contour(
  g: Graph,
  fill: string,
  stroke: string,
  width: number,
  start: Point,
  ...sections: Segment[]
) {
  const ctx = g.ctx
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(...start)
  for (const s of sections)
    if (s.length === 2) ctx.lineTo(...s)
    else ctx.bezierCurveTo(...s)
  if (fill) {
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.fill()
  }
  if (stroke) {
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    ctx.strokeStyle = stroke
    ctx.lineWidth = width
    ctx.stroke()
  }
  ctx.restore()
}
function oval(g: Graph, x: number, y: number, rx: number, ry: number, c: string, angle = 0, outline = '') {
  const ctx = g.ctx
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, angle, 0, tau)
  ctx.fillStyle = c
  ctx.fill()
  if (outline) {
    ctx.strokeStyle = outline
    ctx.lineWidth = 3
    ctx.stroke()
  }
}
function bead(g: Graph, x: number, y: number, c = gold, r = 7) {
  g.dot(x, y, r * 2, c + '33')
  g.dot(x, y, r, c)
  g.dot(x - r * 0.25, y - r * 0.25, r * 0.35, white)
}
function arcPoint(u: number, a: Point, b: Point, c: Point, d: Point): Point {
  const v = 1 - u
  const coordinate = (n: number) =>
    v ** 3 * a[n] + 3 * v * v * u * b[n] + 3 * v * u * u * c[n] + u ** 3 * d[n]
  return [coordinate(0), coordinate(1)]
}
function vessel(
  g: Graph,
  color: string,
  w: number,
  phase: number,
  a: Point,
  b: Point,
  c: Point,
  d: Point,
  flow = true,
) {
  const bend: [number, number, number, number, number, number] = [...b, ...c, ...d]
  contour(g, '', ink, w + 6, a, bend)
  contour(g, '', color, w, a, bend)
  contour(g, '', '#17132d50', w * 0.55, a, bend)
  if (flow)
    for (let k = 0; k < 4; k++) g.dot(...arcPoint(fraction(phase + k / 4), a, b, c, d), w * 0.14, white)
}
function badge(g: Graph, x: number, y: number, text: string, color: string, w = 152) {
  const ctx = g.ctx
  ctx.fillStyle = color + '1f'
  ctx.beginPath()
  ctx.roundRect(x - w / 2, y - 18, w, 36, 14)
  ctx.fill()
  g.text(text, x, y, color, 22, 'center', w - 14)
}
function mark(g: Graph, x: number, y: number, r: number, c: string) {
  for (let i = 0; i < 12; i++) {
    const a = (i * tau) / 12
    g.line(x + cos(a) * r * 1.35, y + sin(a) * r * 1.35, x + cos(a) * r * 1.75, y + sin(a) * r * 1.75, c, 3)
  }
  g.dot(x, y, r, c)
}

const pulse = 'Heart rate (bpm)|Puls (slag/min)|Σφυγμός (παλμοί/λεπτό)'
const stroke = 'Stroke volume (mL)|Slagvolym (mL)|Όγκος παλμού (mL)'
const filling = 'Filling|Fyllnad|Πλήρωση'
const ejecting = 'Ejection|Utdrivning|Εξώθηση'

export function beat(rate: number, sv: number, seconds: number) {
  const phase = fraction((seconds * rate) / 60)
  const fill = ease(phase / 0.56) - ease((phase - 0.64) / 0.28)
  return { phase, volume: 50 + sv * fill, output: (rate * sv) / 1000 }
}

export const biology: Lab[] = [
  biologyLab(
    'heart',
    'Inside a heartbeat|Ett hjärtslag inifrån|Μέσα σε έναν καρδιακό παλμό',
    'Watch the ventricles fill and empty. Can you double the heart’s output by changing just one slider?|Se hur kamrarna fylls och töms. Kan du fördubbla hjärtats minutvolym med bara ett reglage?|Δες τις κοιλίες να γεμίζουν και να αδειάζουν. Μπορείς να διπλασιάσεις την καρδιακή παροχή αλλάζοντας μόνο μία παράμετρο;',
    'The right heart (blue) pumps oxygen-poor blood to the lungs. The left (red) pumps oxygen-rich blood to the body. The white flaps represent one-way inlet valves. This model leaves 50 mL in each ventricle after ejection and keeps phase proportions fixed.|Höger hjärthalva (blå) pumpar syrefattigt blod till lungorna. Vänster (röd) pumpar syrerikt blod till kroppen. De vita klaffarna släpper in blod i en riktning. Modellen lämnar 50 mL i varje kammare och håller fasernas andelar konstanta.|Η δεξιά πλευρά (μπλε) στέλνει αίμα φτωχό σε οξυγόνο στους πνεύμονες. Η αριστερή (κόκκινη) στέλνει οξυγονωμένο αίμα στο σώμα. Οι λευκές βαλβίδες επιτρέπουν την είσοδο προς μία κατεύθυνση. Το μοντέλο αφήνει 50 mL σε κάθε κοιλία και κρατά σταθερές τις αναλογίες των φάσεων.',
    'CO (L/min) = HR × SV / 1000\nSV = EDV − ESV     ESV = 50 mL\nT (s) = 60 / HR',
    [p(pulse, 45, 72, 150), p(stroke, 40, 70, 100, 5)],
    ([hr, sv]) =>
      (g, t) => {
        const { phase: q, volume, output } = beat(hr, sv, t / 60)
        const inlet = q < 0.56,
          outlet = q >= 0.64 && q < 0.92
        const stage = inlet
          ? filling
          : outlet
            ? ejecting
            : q < 0.64
              ? 'Contraction|Kontraktion|Συστολή'
              : 'Relaxation|Avslappning|Χάλαση'
        const size = Math.sqrt(volume / 150)
        const k = 1 - size
        // Great vessels behind the anterior cutaway.
        for (let i = 0; i < 3; i++) contour(g, '', red, 15, [321 + i * 21, 57], [310 + i * 29, 21 + 3 * i])
        vessel(g, red, 34, q * 2, [305, 222], [253, 20], [424, 3], [407, 146], outlet)
        vessel(g, ice, 29, q, [182, 51], [179, 103], [189, 122], [212, 149])
        vessel(g, ice, 24, q, [171, 274], [171, 210], [188, 195], [218, 171])
        vessel(g, red, 24, q, [447, 113], [419, 115], [398, 141], [362, 153])
        vessel(g, red, 21, q, [451, 161], [428, 161], [399, 165], [372, 164])
        contour(
          g,
          '#ae4260',
          '#ff98a0',
          5,
          [293, 113],
          [349, 85, 419, 109, 425, 182],
          [439, 267, 387, 338 - 18 * k, 339, 357 - 22 * k],
          [301, 368 - 20 * k, 191, 303, 173, 228],
          [149, 144, 210, 76, 293, 113],
        )
        contour(
          g,
          '#305399',
          ice,
          4,
          [196, 187],
          [165, 128, 222, 102, 258, 129],
          [288, 148, 267, 190, 258, 195],
          [196, 187],
        )
        contour(
          g,
          '#9b3655',
          red,
          4,
          [327, 188],
          [300, 120, 379, 102, 400, 137],
          [423, 166, 396, 194, 385, 195],
          [327, 188],
        )
        // Ventricles contract towards the septum. Area follows the simplified volume.
        const ctx = g.ctx
        ctx.save()
        ctx.translate(290, 199)
        ctx.scale(size, size)
        contour(
          g,
          '#2464a4',
          ice,
          5,
          [-105, 5],
          [-83, -9, -38, 15, -14, 0],
          [12, 42, 1, 86, 26, 135],
          [-52, 96, -106, 80, -105, 5],
        )
        contour(
          g,
          '#cd3b60',
          '#ff969a',
          5,
          [17, 1],
          [52, 17, 88, -2, 111, 12],
          [122, 75, 84, 119, 53, 137],
          [25, 113, 22, 44, 17, 1],
        )
        ctx.restore()
        contour(g, '', '#ffafac', 7, [288, 200], [304, 234, 290, 274 - 24 * k, 333, 339 - 52 * k])
        vessel(g, red, 23, q * 2, [325, 218], [284, 161], [278, 125], [315, 70], outlet)
        vessel(g, ice, 27, q * 2, [261, 219], [279, 77], [257, 101], [149, 93], outlet)
        for (const [x, c] of [
          [225, ice],
          [359, red],
        ] as const) {
          const pos = (x - 290) * size + 290
          const gap = inlet ? 16 : 0
          g.line(pos - 28, 191, pos - gap, 199 + (inlet ? 23 : 0), white, 5)
          g.line(pos + 28, 191, pos + gap, 199 + (inlet ? 23 : 0), white, 5)
          if (inlet) bead(g, x + ((pos - x) * q) / 0.56, 148 + q * 178, c, 6)
          else if (outlet)
            bead(g, pos + ((x < 290 ? 36 : -42) * (q - 0.64)) / 0.28, 247 - (q - 0.64) * 213, c, 6)
        }
        g.text('Right|Höger|Δεξιά', 80, 144, ice, 25, 'center', 125)
        g.text('O₂ poor|Syrefattigt|Λίγο O₂', 80, 174, white, 21, 'center', 140)
        g.text('Left|Vänster|Αριστερά', 514, 184, red, 25, 'center', 140)
        g.text('O₂ rich|Syrerikt|Πολύ O₂', 514, 213, white, 21, 'center', 140)
        g.line(46, 195, 120, 195, ice, 2)
        g.line(120, 195, 196 + 100 * k, 242, ice, 2)
        g.line(462, 235, 558, 235, red, 2)
        g.line(462, 235, 388 - 75 * k, 252, red, 2)
        g.text(hr + ' bpm', 80, 293, white, 23, 'center', 135)
        const trace = (v: number) => 350 - (v - 50) * 0.34
        g.path(
          seq<Point>(53, (i) => [23 + 2 * i, trace(beat(60, sv, i / 52).volume)]),
          red,
          3,
        )
        g.dot(23 + 104 * q, trace(volume), 5, white)
        badge(g, 490, 318, stage, gold, 182)
        return [
          ['Ventricle (mL)|Kammare (mL)|Κοιλία (mL)', volume, red],
          ['Output (L/min)|Minutvolym (L/min)|Παροχή (L/min)', output, green],
          ['Cycle (s)|Cykel (s)|Κύκλος (s)', 60 / hr],
          ['Phase|Fas|Φάση', stage, gold],
        ]
      },
    600,
    21,
    30,
  ),

  biologyLab(
    'lungs',
    'Breathing & the diaphragm|Andning och diafragma|Αναπνοή και διάφραγμα',
    'Compare fast, shallow breaths with slow, deep breaths. How much fresh air reaches the gas exchange surface each minute?|Jämför snabba, ytliga andetag med långsamma, djupa. Hur mycket ny luft når lungblåsorna varje minut?|Σύγκρινε γρήγορες, ρηχές αναπνοές με αργές, βαθιές. Πόσος φρέσκος αέρας φτάνει στις κυψελίδες κάθε λεπτό;',
    'The diaphragm moves down as air enters. Some air stays in conducting passages, the dead space. Compare 12 breaths of 500 mL with 20 of 300 mL at the same dead space. Both move 6 L per minute, but the second delivers less fresh air to the alveoli.|Diafragman sänks vid inandning. En del luft stannar i luftvägarna, det döda rummet. Jämför 12 andetag på 500 mL med 20 på 300 mL vid samma döda rum. Båda flyttar 6 L per minut men det andra ger mindre ny luft till lungblåsorna.|Το διάφραγμα κατεβαίνει στην εισπνοή. Λίγος αέρας μένει στους αγωγούς, τον νεκρό χώρο. Σύγκρινε 12 αναπνοές των 500 mL με 20 των 300 mL με ίδιο νεκρό χώρο. Και τα δύο κινούν 6 L το λεπτό, αλλά το δεύτερο στέλνει λιγότερο φρέσκο αέρα στις κυψελίδες.',
    'V̇E = f × VT / 1000\nV̇A = f × (VT − VD) / 1000',
    [
      p('Breaths/min|Andetag/min|Αναπνοές/λεπτό', 6, 12, 30),
      p('Tidal volume (mL)|Andningsvolym (mL)|Αέρας ανά αναπνοή (mL)', 250, 500, 900, 25),
      p('Dead space (mL)|Dött rum (mL)|Νεκρός χώρος (mL)', 100, 150, 225, 5),
    ],
    ([f, vt, vd]) =>
      (g, t) => {
        const q = fraction((t * f) / 1440),
          amount = vt * ease(q < 0.4 ? q / 0.4 : (1 - q) / 0.6),
          d = amount / 900
        const base = 270 + 56 * d,
          mid = 239 + 94 * d
        for (const sign of [-1, 1]) {
          const ctx = g.ctx
          ctx.save()
          ctx.translate(300, 0)
          ctx.scale(sign, 1)
          contour(g, '', white, 13, [0, 104], [50, 157])
          contour(
            g,
            '#aa4566',
            '#ffa6b7',
            4,
            [32, 81],
            [61, 12, 144, 72, 177 + 14 * d, base - 22],
            [189, base + 25, 135, base - 9, 99, mid - 6],
            [62, mid - 12, 27, mid - 15, 24, mid - 34],
            [14, 174, 14, 124, 32, 81],
          )
          ctx.clip()
          function branch(x: number, y: number, a: number, len: number, depth: number) {
            const u = x + len * cos(a),
              v = y + len * sin(a)
            if (!depth) {
              g.dot(x, y, 5 + 5 * d, '#ffd7bc66')
              return
            }
            contour(g, '', depth > 2 ? white : coral, depth * 2.35, [x, y], [u, v])
            branch(u, v, a - 0.49, len * 0.63, depth - 1)
            branch(u, v, a + 0.53, len * 0.66, depth - 1)
          }
          branch(0, 104, 0.82, 73 + 6 * d, 5)
          branch(53, 163, 1.52, 22 + 26 * d, 4)
          branch(40, 147, -0.73, 34, 4)
          ctx.restore()
          const u = q < 0.4 ? fraction(q * 7.5) : 1 - fraction(q * 5)
          g.dot(300 + sign * 53 * u, 104 + 57 * u, 6, blue)
        }
        contour(g, '', coral, 25, [300, 23], [300, 104])
        for (let i = 0; i < 8; i++) g.line(288, 31 + 9 * i, 312, 31 + 9 * i, white, 3)
        for (let i = 0; i < 3; i++)
          g.dot(300, 21 + 82 * fraction((q < 0.4 ? 1 : -1) * q * 3 + i / 3), 5, blue)
        contour(
          g,
          '',
          gold,
          9,
          [98, base + 24],
          [161, mid, 222, mid, 300, mid],
          [378, mid, 439, mid, 502, base + 24],
        )
        badge(g, 110, 34, q < 0.4 ? 'Inhale|Andas in|Εισπνοή' : 'Exhale|Andas ut|Εκπνοή', blue, 185)
        g.text('Diaphragm|Diafragma|Διάφραγμα', 300, mid + 28, gold, 23)
        g.text(fmt(amount) + ' mL', 496, 34, white, 23)
        return [
          ['ΔV (mL)', amount, blue],
          ['Total (L/min)|Totalt (L/min)|Σύνολο (L/min)', (vt * f) / 1000],
          ['Alveoli (L/min)|Lungblåsor (L/min)|Κυψελίδες (L/min)', ((vt - vd) * f) / 1000, green],
          [elapsed, t / 24],
        ]
      },
    600,
    39,
  ),

  biologyLab(
    'vessels',
    'Blood flow & vessel radius|Blodflöde och kärlradie|Ροή αίματος και ακτίνα αγγείου',
    'Halve the radius. Does the flow also halve? Watch the cells in a narrow vessel race those in a reference vessel.|Halvera radien. Halveras också flödet? Jämför blodkropparna i två kärl.|Μείωσε την ακτίνα στο μισό. Υποδιπλασιάζεται η ροή; Σύγκρινε τα κύτταρα στα δύο αγγεία.',
    'Poiseuille’s law predicts a sixteenfold drop in flow when radius halves. The center moves faster than the edges. This assumes steady flow in a rigid cylinder with constant viscosity. Real vessels stretch and blood flow pulses.|Enligt Poiseuilles lag ger halverad radie en sextondel av flödet. Mitten rör sig snabbare än kanterna. Modellen antar stationärt flöde i ett stelt rör med konstant viskositet. Riktiga kärl töjs och flödet pulserar.|Ο νόμος Poiseuille δίνει το ένα δέκατο έκτο της ροής για μισή ακτίνα. Το κέντρο κινείται ταχύτερα από τα άκρα. Υποθέτουμε σταθερή ροή σε άκαμπτο σωλήνα με σταθερό ιξώδες. Τα πραγματικά αγγεία διαστέλλονται και η ροή πάλλεται.',
    'Q = π ΔP r⁴ / (8 η L)\nv̄ = Q / (πr²)\nv(s) = 2v̄ [1 − (s/r)²]',
    [
      p('Radius ×|Radie ×|Ακτίνα ×', 0.35, 0.65, 1.4, 0.05),
      p('Pressure drop ×|Tryckfall ×|Πτώση πίεσης ×', 0.5, 1, 1.5, 0.05),
      p('Viscosity ×|Viskositet ×|Ιξώδες ×', 0.6, 1, 2, 0.1),
    ],
    ([r, dp, mu]) =>
      (g, t) => {
        const speed = (dp * r * r) / mu,
          flow = speed * r * r
        for (const i of [0, 1]) {
          const y = 114 + i * 183,
            h = 51 * (i ? r : 1),
            v = i ? speed : 1
          g.text(
            i ? 'Adjusted|Justerat|Μεταβολή' : 'Reference|Referens|Αναφορά',
            27,
            y - 85,
            white,
            23,
            'left',
            300,
          )
          g.text('Q × ' + fmt(i ? flow : 1), 570, y - 85, i ? gold : blue, 23, 'right')
          g.rect(18, y - h - 5, 564, h * 2 + 10, red)
          g.rect(18, y - h, 564, h * 2, '#582542')
          for (let j = 0; j < 7; j++) {
            const z = (j - 3) / 3.7
            for (let n = 0; n < 5; n++) {
              const x = 36 + 526 * fraction(n / 5 + j * 0.37 + (t * v * (1 - z * z)) / 105)
              oval(g, x, y + z * h, 12, min(7, h / 9), '#ff8894', 0.16)
              oval(g, x, y + z * h, 7, min(3, h / 18), '#aa294d', 0.16)
            }
          }
          g.line(293, y - h, 293, y + h, white, 2)
          g.path(
            curve(-1, 1, (u) => 293 + 44 * v * (1 - u * u), 60).map(([z, x]) => [x, y + z * h]),
            i ? gold : blue,
            4,
          )
        }
        return [
          ['Q ×', flow, gold],
          ['v̄ ×', speed, blue],
          ['V (× Q₀·s)', (flow * t) / 24],
          [elapsed, t / 24],
        ]
      },
    360,
    53,
  ),

  biologyLab(
    'oxygen',
    'Oxygen & hemoglobin|Syre och hemoglobin|Οξυγόνο και αιμοσφαιρίνη',
    'Follow the gold dot as oxygen pressure rises. Move P₅₀ to see how tightly hemoglobin holds oxygen.|Följ den gula punkten när syretrycket stiger. Ändra P₅₀ för att se hur hårt hemoglobin binder syre.|Ακολούθησε τη χρυσή κουκκίδα καθώς η πίεση οξυγόνου ανεβαίνει. Άλλαξε το P₅₀ για να δεις πόσο ισχυρά δεσμεύεται το οξυγόνο.',
    'Each hemoglobin molecule has four oxygen binding sites. Binding at one helps others bind. The Hill curve approximates the average occupancy across many molecules. P₅₀ is the pressure at half saturation. The dashed marker stays there as you shift the curve.|Hemoglobin har fyra bindningsställen för syre. När ett binder blir det lättare för fler. Hillkurvan uppskattar medelbeläggningen för många molekyler. P₅₀ är trycket vid halv mättnad. Den streckade linjen markerar det.|Η αιμοσφαιρίνη διαθέτει τέσσερις θέσεις δέσμευσης οξυγόνου. Η δέσμευση σε μία βοηθά τις άλλες. Η καμπύλη Hill προσεγγίζει τη μέση πληρότητα πολλών μορίων. Η διακεκομμένη γραμμή δείχνει την πίεση P₅₀ στον μισό κορεσμό.',
    'S(P) = 100 Pⁿ / (Pⁿ + P₅₀ⁿ)\nS(P₅₀) = 50%     P = PO₂',
    [
      p('P₅₀ (mmHg)', 18, 26, 38),
      p('Hill coefficient n|Hillkoefficient n|Συντελεστής Hill n', 1, 2.7, 3.5, 0.1),
    ],
    ([half, n]) =>
      (g, t) => {
        const sat = (x: number) => (100 * x ** n) / (x ** n + half ** n)
        const x = t / 2,
          s = sat(x)
        g.axes(0, 120, 0, 100, 66, 61, 493, 263)
        g.text('O₂ (%)', 65, 24, white, 22)
        g.text('PO₂ (mmHg)', 306, 377, white, 22)
        const ctx = g.ctx
        ctx.setLineDash([6, 6])
        g.line(g.X(half), g.Y(0), g.X(half), g.Y(50), gold)
        g.line(g.X(0), g.Y(50), g.X(half), g.Y(50), gold)
        ctx.setLineDash([])
        g.path(curve(0, 120, sat), blue, 5)
        bead(g, g.X(x), g.Y(s))
        g.text('P₅₀', g.X(half) + 8, g.Y(50) + 21, gold, 21, 'left')
        for (let i = 0; i < 4; i++) {
          const u = 449 + (i % 2) * 49,
            v = 208 + Math.floor(i / 2) * 49
          g.dot(u, v, 25, i % 3 === 0 ? red : purple)
          g.dot(u, v, 14, ink)
          g.dot(u, v, 14 * Math.sqrt(s / 100), blue)
        }
        g.text(fmt(s) + '%', 472, 304, white, 24)
        return [
          ['O₂ (%)', s, blue],
          ['PO₂ (mmHg)', x, gold],
          ['O₂ / Hb', s / 25],
        ]
      },
    240,
    80,
    12,
  ),

  biologyLab(
    'neuron',
    'How nerves carry signals|Så leds nervsignaler|Πώς ταξιδεύει ένα νευρικό σήμα',
    'Send a signal down two axons. Compare continuous conduction with a myelinated fiber, where the impulse is renewed at gaps.|Skicka en signal längs två axoner. Jämför kontinuerlig fortledning med en myeliniserad fiber där signalen förnyas i mellanrummen.|Στείλε ένα σήμα κατά μήκος δύο αξόνων. Σύγκρινε τη συνεχή αγωγή με μια ίνα με μυελίνη, όπου η ώση ανανεώνεται στα κενά.',
    'Myelin limits current leakage between nodes of Ranvier. Current spreads under the sheath, then the next node regenerates the action potential. The speeds are illustrative. Fiber diameter also matters.|Myelin minskar strömläckaget mellan Ranviers noder. Strömmen sprids under höljet och nästa nod återskapar aktionspotentialen. Hastigheterna är exempel. Även diametern spelar roll.|Η μυελίνη περιορίζει τη διαρροή ρεύματος μεταξύ των κόμβων Ranvier. Το ρεύμα διαδίδεται κάτω από το έλυτρο και στον επόμενο κόμβο αναγεννάται το δυναμικό ενέργειας. Οι ταχύτητες είναι ενδεικτικές. Παίζει ρόλο και η διάμετρος.',
    't (ms) = 1000 L / v\nx(t) = min(L, vt)',
    [
      p('Distance (cm)|Avstånd (cm)|Απόσταση (cm)', 10, 50, 100, 5),
      p('Myelinated (m/s)|Med myelin (m/s)|Με μυελίνη (m/s)', 10, 35, 90, 5),
      p('Unmyelinated (m/s)|Utan myelin (m/s)|Χωρίς μυελίνη (m/s)', 1, 2, 3, 0.25),
    ],
    ([cm, v1, v2]) =>
      (g, t) => {
        // Expand the early part of the timeline so both arrivals are visible.
        const time = ((10 * cm) / v2) * (t / 300) ** 2
        for (let j = 0; j < 2; j++) {
          const y = 114 + j * 170,
            col = j ? pink : blue,
            u = clamp((time * (j ? v2 : v1)) / (10 * cm))
          g.text(
            j ? 'Without myelin|Utan myelin|Χωρίς μυελίνη' : 'With myelin|Med myelin|Με μυελίνη',
            129,
            y - 72,
            col,
            23,
            'left',
            270,
          )
          g.text(fmt((10 * cm) / (j ? v2 : v1)) + ' ms', 570, y - 72, white, 22, 'right', 155)
          for (let i = 0; i < 6; i++) {
            const a = PI + (i - 2.5) * 0.51
            const x = 89 + cos(a) * 49,
              z = y + sin(a) * 49
            g.line(89, y, x, z, col, 5)
            for (const dir of [-0.6, 0.6]) g.line(x, z, x + cos(a + dir) * 24, z + sin(a + dir) * 24, col, 3)
          }
          g.line(89, y, 532, y, col, 9)
          for (const d of [-1, 0, 1]) {
            contour(g, '', col, 4, [528, y], [546, y, 549, y + d * 35, 566, y + d * 35])
            g.dot(566, y + d * 35, 6, col)
          }
          g.dot(89, y, 30, col)
          g.dot(89, y, 17, '#513872')
          g.dot(84, y - 6, 6, purple)
          if (!j)
            for (let k = 0; k < 8; k++) {
              const x = 141 + k * 52
              oval(g, x, y, 22, 18, '#236b9f', 0, ice)
              g.line(x - 12, y - 6, x + 12, y - 6, blue, 4)
              if (abs(u - k / 8) < 0.06) bead(g, x - 26, y, gold, 9)
            }
          bead(g, 115 + 416 * u, y, gold, 8)
          if (u === 1) mark(g, 561, y, 11, gold)
        }
        badge(g, 300, 367, fmt(time) + ' ms', gold, 198)
        return [
          ['x₁ (cm)', min(cm, (v1 * time) / 10), blue],
          ['x₂ (cm)', min(cm, (v2 * time) / 10), pink],
          [ms, time, gold],
          ['Δt (ms)', 10 * cm * (1 / v2 - 1 / v1)],
        ]
      },
    300,
    48,
  ),

  biologyLab(
    'reflex',
    'The knee-jerk reflex|Knäreflexen|Το αντανακλαστικό του γόνατος',
    'Trace a signal from a stretched thigh muscle to the spinal cord and back. Increase the path length and watch the kick arrive later.|Följ en signal från en sträckt lårmuskel till ryggmärgen och tillbaka. Öka sträckan så kommer sparken senare.|Ακολούθησε το σήμα από τον μυ του μηρού στον νωτιαίο μυελό και πίσω. Αύξησε το μήκος της διαδρομής για να καθυστερήσει η κίνηση.',
    'A tap stretches muscle spindles in the quadriceps. A sensory neuron excites a motor neuron in the spinal cord. The quadriceps contracts and straightens the knee. The diagram assumes equal path lengths and a fixed 6 ms for other delays. Motion is slowed.|Ett slag sträcker muskelspolarna i quadriceps. En känselnerv aktiverar en motorisk nervcell i ryggmärgen. Muskeln dras ihop och sträcker knät. Modellen antar lika långa banor och 6 ms för övriga fördröjningar. Rörelsen visas långsamt.|Το χτύπημα τεντώνει τις μυϊκές ατράκτους του τετρακεφάλου. Ένας αισθητικός νευρώνας ενεργοποιεί έναν κινητικό στον νωτιαίο μυελό. Ο τετρακέφαλος συσπάται και εκτείνει το γόνατο. Το σχήμα υποθέτει ίσα μήκη και 6 ms για τις άλλες καθυστερήσεις. Η κίνηση προβάλλεται αργά.',
    't (ms) = 1000 (L/vₛ + L/vₘ) + 6',
    [
      p('One-way distance (m)|Enkel väg (m)|Μήκος διαδρομής (m)', 0.4, 0.8, 1.2, 0.05),
      p('Sensory (m/s)|Sensorisk (m/s)|Αισθητική (m/s)', 50, 80, 110, 5),
      p('Motor (m/s)|Motorisk (m/s)|Κινητική (m/s)', 35, 50, 80, 5),
    ],
    ([l, a, b]) =>
      (g, t) => {
        const time = t / 2,
          up = (1000 * l) / a,
          down = (1000 * l) / b,
          delay = up + down + 6
        const angle = 0.86 * ease((time - delay) / 38) * (1 - ease((time - delay - 38) / 68))
        const knee: Point = [346, 180],
          ankle: Point = [346 + 147 * sin(angle), 180 + 147 * cos(angle)]
        contour(g, '', '#ad826a', 76, [124, 166], knee)
        contour(g, '', coral, 62, [124, 166], knee)
        contour(g, '', coral, 47, knee, ankle)
        contour(g, '', coral, 36, ankle, [ankle[0] + 49, ankle[1] - 17 * sin(angle)])
        g.line(151, 180, 342, 180, white, 16)
        g.line(...knee, ...ankle, white, 12)
        g.dot(...knee, 19, white)
        oval(g, 250, 146, 83 - angle * 13, 23 + angle * 10, red, -0.04, '#ba304b')
        for (let j = -1; j < 2; j++) g.line(194, 146 + j * 9, 309, 142 + j * 9, '#ffb9ab', 3)
        contour(g, '', white, 7, [308, 144], [370, 144, 370, 178, 368, 211])
        for (let i = 0; i < 7; i++) oval(g, 87, 56 + i * 21, 23, 9, '#ccb997', -0.12, white)
        g.line(105, 41, 105, 182, purple, 11)
        const there: [Point, Point, Point, Point] = [
          [260, 144],
          [303, 71],
          [160, 37],
          [105, 86],
        ]
        const back: [Point, Point, Point, Point] = [
          [105, 86],
          [141, 96],
          [170, 110],
          [239, 154],
        ]
        for (const [path, c, u] of [
          [there, blue, time / up],
          [back, gold, (time - up - 1) / down],
        ] as const) {
          const [x, y, z, w] = path
          contour(g, '', ink, 10, x, [...y, ...z, ...w])
          contour(g, '', c, 5, x, [...y, ...z, ...w])
          if (u >= 0 && u <= 1) bead(g, ...arcPoint(u, x, y, z, w), c, 10)
        }
        if (time < 7) mark(g, 377, 197, 12, gold)
        badge(g, 449, 51, 'Sensory|Sensorisk|Αισθητική', blue, 185)
        badge(g, 449, 99, 'Motor|Motorisk|Κινητική', gold, 185)
        g.text('Spinal cord|Ryggmärg|Νωτιαίος μυελός', 124, 235, purple, 23, 'center', 225)
        g.text(fmt(delay) + ' ms', 134, 310, white, 32)
        return [
          ['θ (°)', (angle * 180) / PI, red],
          ['tₛ (ms)', up, blue],
          ['tₘ (ms)', down, gold],
          ['Σ (ms)', delay],
        ]
      },
    360,
    32,
    28,
  ),

  biologyLab(
    'vision',
    'How the eye focuses|Ögats fokus|Εστίαση του ματιού',
    'Move an object closer. Adjust the focusing power until the rays meet on the retina. The gold rays start at the same point.|Flytta ett föremål närmare. Justera brytkraften tills de gula strålarna från samma punkt möts på näthinnan.|Φέρε ένα αντικείμενο πιο κοντά. Ρύθμισε τη διαθλαστική ισχύ ώστε οι χρυσές ακτίνες από το ίδιο σημείο να συναντηθούν στον αμφιβληστροειδή.',
    'Accommodation changes the shape of the lens. Nearby objects require more power. We combine the cornea and lens into a single thin lens 20 mm from the retina. The incoming ray angles are exaggerated and distances outside the eye are compressed.|Vid ackommodation ändrar linsen form. Nära föremål kräver större brytkraft. Hornhinna och lins ersätts av en tunn lins 20 mm från näthinnan. Infallsvinklar förstoras och yttre avstånd förkortas.|Η προσαρμογή αλλάζει το σχήμα του φακού. Τα κοντινά αντικείμενα απαιτούν μεγαλύτερη ισχύ. Κερατοειδής και φακός παριστάνονται με λεπτό φακό 20 mm από τον αμφιβληστροειδή. Οι γωνίες εισόδου μεγεθύνονται και οι εξωτερικές αποστάσεις συμπιέζονται.',
    'P = 1/dₒ + 1/dᵢ    (m⁻¹)\ndᵢ = 1/(P − 1/dₒ)\nΔ = 1000 dᵢ − 20 mm',
    [
      p('Object distance (cm)|Objektavstånd (cm)|Απόσταση αντικειμένου (cm)', 10, 25, 200, 5),
      p('Target power (D)|Önskad brytkraft (D)|Επιθυμητή ισχύς (D)', 48, 54, 62, 0.5),
    ],
    ([cm, power]) =>
      (g, t) => {
        const P = 50 + (power - 50) * ease(t / 96),
          distance = 1000 / (P - 100 / cm)
        const lens = 246,
          retina = 484,
          focus = lens + (distance / 20) * (retina - lens),
          object = 180 - 18 * log2(cm / 10) - 46
        contour(g, '', coral, 24, [455, 252], [479, 266, 499, 291, 538, 285])
        oval(g, 342, 198, 150, 144, '#e3dddb', 0, white)
        oval(g, 345, 198, 139, 133, '#344368', 0, coral)
        contour(g, '', red, 9, [430, 95], [502, 151, 502, 245, 430, 301])
        oval(g, 207, 198, 41, 88, '#58879c', 0, ice)
        oval(g, 211, 198, 18, 65, ink)
        oval(g, lens, 198, 16 + 1.25 * (P - 48), 89, '#a8f4eb', 0, white)
        for (const j of [-1, -0.5, 0, 0.5, 1]) {
          const y = 198 + j * 66
          g.line(object, 198, lens, y, gold, 2.4)
          g.line(lens, y, retina, 198 + (j * 66 * (focus - retina)) / (focus - lens), gold, 2.4)
          if (focus > retina)
            g.line(retina, 198 + (j * 66 * (focus - retina)) / (focus - lens), focus, 198, gold + '66', 2)
        }
        mark(g, object, 198, 10, gold)
        bead(g, focus, 198, Math.abs(distance - 20) < 0.05 ? green : gold)
        g.text('Lens|Lins|Φακός', 196, 67, green, 22, 'center', 136)
        g.line(202, 86, 239, 107, green)
        g.text('Retina|Näthinna|Αμφιβληστροειδής', 478, 34, red, 22, 'center', 231)
        g.line(469, 51, 444, 105, red)
        g.text(fmt(cm) + ' cm', 94, 292, white, 23)
        badge(
          g,
          300,
          370,
          abs(distance - 20) < 0.05
            ? 'In focus|I fokus|Σε εστίαση'
            : distance < 20
              ? 'In front|Framför|Μπροστά'
              : 'Behind|Bakom|Πίσω',
          abs(distance - 20) < 0.05 ? green : gold,
          209,
        )
        return [
          ['Δ (mm)', distance - 20, gold],
          ['P (D)', P, green],
          ['dᵢ (mm)', distance],
          ['P₀ (D)', 50 + 100 / cm],
        ]
      },
    120,
    52,
    16,
  ),

  biologyLab(
    'hearing',
    'Pitch & the cochlea|Tonhöjd och hörselsnäckan|Τόνος και κοχλίας',
    'Slide through the octaves. High notes excite the base of the cochlea and low notes peak near the tip of the spiral.|Byt oktav. Höga toner aktiverar hörselsnäckans bas och låga toner ger störst utslag nära spiralens spets.|Άλλαξε οκτάβα. Οι υψηλοί τόνοι διεγείρουν τη βάση του κοχλία και οι χαμηλοί κορυφώνονται κοντά στην κορυφή της σπείρας.',
    'Vibration bends sensory hair cells along the basilar membrane. The highlighted zone uses a simplified logarithmic frequency map. The straight strip below unrolls the spiral from base to apex. Motion is slowed and silent.|Vibrationen böjer hårcellernas utskott längs basilarmembranet. Markeringen följer en förenklad logaritmisk frekvenskarta. Remsan visar spiralen utrullad från bas till spets. Rörelsen är långsam och ljudlös.|Οι δονήσεις λυγίζουν τις προεκβολές των τριχωτών κυττάρων στη βασική μεμβράνη. Η φωτεινή ζώνη ακολουθεί απλό λογαριθμικό χάρτη συχνοτήτων. Η λωρίδα ξετυλίγει τη σπείρα από τη βάση ως την κορυφή. Η κίνηση είναι αργή και αθόρυβη.',
    'f = 125 × 2ᵏ Hz\nx = log₂(8000 / f) / 6\nA(s) = exp(−(s−x)² / (2σ²))',
    [
      p('Octaves above 125 Hz|Oktaver över 125 Hz|Οκτάβες πάνω από 125 Hz', 0, 3, 6, 0.25),
      p('Response width σ|Svarsbredd σ|Εύρος απόκρισης σ', 0.025, 0.07, 0.15, 0.005),
    ],
    ([k, w]) =>
      (g, t) => {
        const x = 1 - k / 6,
          f = 125 * 2 ** k,
          phase = t * 0.32 * (1 + k / 8)
        const amp = (u: number) => exp(-((u - x) ** 2) / (2 * w * w))
        const spiral = (u: number): Point => {
          const a = PI - 0.44 + u * tau * 2.35,
            r = 126 - 114 * u
          return [312 + 1.15 * r * cos(a), 149 + r * sin(a)]
        }
        const points = seq(261, (i) => spiral(i / 260))
        g.path(points, '#36668a', 34)
        g.path(points, '#192e50', 23)
        for (let i = 0; i < 260; i++) {
          const u = i / 260,
            a = amp(u)
          g.dot(...points[i], 3 + a * (7 + 3 * cos(phase - 14 * u)), a > 0.45 ? gold : blue)
        }
        bead(g, ...spiral(x), white)
        g.text(fmt(f) + ' Hz', 122, 56, gold, 31, 'center', 212)
        g.text('Base|Bas|Βάση', 101, 209, blue, 23)
        g.line(134, 209, 171, 205, blue)
        g.line(51, 323, 549, 323, blue, 2)
        g.path(
          seq<Point>(480, (i) => {
            const s = i / 479
            return [51 + 498 * s, 323 + amp(s) * 32 * cos(60 * s - phase)]
          }),
          gold,
          4,
        )
        g.text('8 kHz', 52, 373, white, 22, 'left')
        g.text('125 Hz', 548, 373, white, 22, 'right')
        return [
          ['A(x)', cos(60 * x - phase), gold],
          ['f (Hz)', f, blue],
          ['x (%)', x * 100],
        ]
      },
    300,
    23,
  ),

  biologyLab(
    'muscle',
    'Biceps & leverage|Biceps och hävstång|Δικέφαλος και μοχλός',
    'Move the weight toward your elbow. How does the force needed to hold it change as your arm rises?|Flytta vikten mot armbågen. Hur ändras kraften som behövs för att hålla den när armen höjs?|Μετακίνησε το βάρος προς τον αγκώνα. Πώς αλλάζει η δύναμη που απαιτείται καθώς σηκώνεται ο βραχίονας;',
    'The biceps attaches close to the elbow, so it may exert much more force than the weight of the object. Each frame balances torques at rest. The model fixes the muscle moment arm and omits the forearm’s own weight and acceleration.|Biceps fäster nära armbågen och kan behöva utveckla betydligt större kraft än föremålets tyngd. Varje bild visar momentjämvikt. Vi håller muskelns momentarm konstant och bortser från underarmens tyngd och acceleration.|Ο δικέφαλος καταφύεται κοντά στον αγκώνα και μπορεί να ασκεί πολύ μεγαλύτερη δύναμη από το βάρος του αντικειμένου. Κάθε καρέ δείχνει στατική ισορροπία με σταθερό μοχλοβραχίονα μυός. Αγνοούνται το βάρος του πήχη και η επιτάχυνση.',
    'τ = mgL cos θ\nF = τ / r     g = 9.81 m/s²',
    [
      p('Load (kg)|Massa (kg)|Μάζα (kg)', 0.5, 3, 7, 0.5),
      p('Load distance (cm)|Avstånd till last (cm)|Απόσταση φορτίου (cm)', 12, 30, 34),
      p('Moment arm (cm)|Momentarm (cm)|Μοχλοβραχίονας (cm)', 2, 4, 6, 0.5),
    ],
    ([mass, l, r]) =>
      (g, t) => {
        const angle = ((1 - cos((t * tau) / 240)) * PI) / 6,
          M = (mass * 9.81 * l * cos(angle)) / 100
        const arm = (s: number): Point => [146 + s * 8 * cos(angle), 295 - s * 8 * sin(angle)]
        const [x, y] = arm(l)
        contour(g, '', coral, 75, [117, 67], [146, 295])
        contour(g, '', coral, 54, [146, 295], arm(35))
        g.line(103, 59, 146, 295, white, 19)
        g.line(146, 295, ...arm(35), white, 14)
        oval(g, 152, 152, 24 + angle * 10, 82 - angle * 15, red, -0.18, '#b52f61')
        contour(g, '', white, 10, [164, 204], arm(r))
        g.dot(146, 295, 21, white)
        g.dot(146, 295, 9, purple)
        g.line(146, 343, x, 343, gold, 3)
        for (const u of [146, x]) g.line(u, 337, u, 349, gold, 3)
        g.text(fmt(l * cos(angle)) + ' cm', (x + 146) / 2, 371, gold, 22)
        g.dot(x, y, 18 + mass * 1.6, ink)
        g.dot(x, y, 14 + mass * 1.6, gold)
        g.arrow(x, y + 5, x, y + 34 + mass * 5, red)
        badge(g, 490, 93, fmt(mass) + ' kg', gold, 126)
        g.text('Biceps|Biceps|Δικέφαλος', 266, 103, red, 23)
        g.line(184, 130, 243, 117, red, 2)
        badge(g, 461, 39, fmt((M * 100) / r) + ' N', blue, 185)
        return [
          ['F (N)', (M * 100) / r, blue],
          ['τ (N·m)', M, gold],
          ['θ (°)', (angle * 180) / PI],
          ['mg (N)', mass * 9.81, red],
        ]
      },
    240,
    39,
    18,
  ),

  biologyLab(
    'kidneys',
    'Kidneys & water balance|Njurar och vattenbalans|Νεφροί και ισορροπία νερού',
    'Trace water through a nephron. Increase the fraction that returns to the blood by one percentage point and compare the volume left over.|Följ vatten genom ett nefron. Öka andelen som återgår till blodet med en procentenhet och jämför volymen som blir kvar.|Ακολούθησε το νερό μέσα σε έναν νεφρώνα. Αύξησε κατά μία ποσοστιαία μονάδα το ποσοστό που επιστρέφει στο αίμα και σύγκρινε τον όγκο που μένει.',
    'The glomerulus filters fluid into a tubule. Most of the water returns to small blood vessels along its length. The diagram shows one nephron, but the counters sum both kidneys at constant rates. Hormonal feedback and solutes are omitted.|Glomerulus filtrerar vätska till ett njurrör. Det mesta av vattnet återgår till små blodkärl längs röret. Bilden visar ett nefron men värdena gäller båda njurarna vid konstant flöde. Hormoner och lösta ämnen utelämnas.|Το σπείραμα διηθεί υγρό σε ένα σωληνάριο. Το περισσότερο νερό επιστρέφει στα μικρά αγγεία κατά μήκος του. Το σχέδιο δείχνει έναν νεφρώνα αλλά οι μετρήσεις αφορούν και τους δύο νεφρούς με σταθερό ρυθμό. Παραλείπονται ορμόνες και διαλυμένες ουσίες.',
    'V = GFR × 60t / 1000\nVᵣ = V × r / 100\nVᵤ = V − Vᵣ',
    [
      p('Filtration (mL/min)|Filtration (mL/min)|Διήθηση (mL/min)', 60, 125, 140, 5),
      p('Reabsorbed (%)|Återupptag (%)|Επαναρρόφηση (%)', 97, 99, 99.8, 0.1),
    ],
    ([f, r]) =>
      (g, t) => {
        const volume = ((f * t) / 10) * 0.06,
          back = (volume * r) / 100
        const tubule: Point[] = []
        function section(a: Point, b: Point, c: Point, d: Point) {
          for (let i = 0; i < 42; i++) tubule.push(arcPoint(i / 42, a, b, c, d))
        }
        section([147, 119], [225, 27], [255, 178], [288, 97])
        section([288, 97], [309, 23], [305, 277], [316, 301])
        section([316, 301], [332, 359], [366, 343], [370, 302])
        section([370, 302], [389, 155], [322, 57], [411, 92])
        section([411, 92], [494, 134], [478, 31], [521, 102])
        section([521, 102], [537, 155], [525, 278], [525, 326])
        vessel(g, red, 16, t / 35, [17, 74], [62, 75], [66, 108], [107, 109])
        vessel(g, red, 14, t / 35, [234, 213], [231, 266], [137, 262], [48, 274])
        vessel(g, red, 14, t / 35, [111, 125], [103, 209], [250, 118], [234, 213])
        vessel(g, ice, 14, t / 30, [48, 274], [15, 364], [190, 343], [234, 323])
        g.path(tubule, '#b3894e', 27)
        g.path(tubule, gold, 16)
        g.dot(117, 111, 60, coral)
        g.dot(117, 111, 49, '#862e53')
        for (let j = 0; j < 7; j++) {
          const a = (tau * j) / 7
          oval(g, 117 + 23 * cos(a), 111 + 23 * sin(a), 23, 9, '#86143e', a + 1, red)
        }
        for (let j = 0; j < 19; j++)
          g.dot(...tubule[(Math.floor((t * f) / 75) + j * 13) % tubule.length], 5, white)
        for (let j = 0; j < 3; j++) {
          const u = fraction(t / 23 + j / 3)
          bead(g, 285 - 49 * u, 143 + j * 34, blue, 5)
          g.arrow(284, 151 + j * 34, 244, 151 + j * 34, blue)
        }
        g.text('Filter|Filter|Φίλτρο', 113, 29, coral, 22)
        g.text('Blood|Blod|Αίμα', 115, 224, red, 23)
        g.text('Water|Vatten|Νερό', 265, 252, blue, 21, 'center', 76)
        g.text('Urine|Urin|Ούρα', 519, 370, gold, 22)
        badge(g, 361, 34, fmt(t / 10) + ' h', green, 130)
        return [
          ['Urine (L)|Urin (L)|Ούρα (L)', volume - back, gold],
          ['Filtered (L)|Filtrerat (L)|Διήθημα (L)', volume, coral],
          ['Returned (L)|Återfört (L)|Επιστροφή (L)', back, blue],
          ['t (h)', t / 10],
        ]
      },
    240,
    52,
    10,
  ),

  biologyLab(
    'heat-balance',
    'How the body sheds heat|Kroppens värmebalans|Θερμικό ισοζύγιο του σώματος',
    'Balance the heat produced by muscles against dry heat loss and the cooling effect of evaporation. Can you make the energy graph go flat?|Balansera musklernas värmeproduktion mot torr värmeförlust och avdunstning. Kan du få energikurvan vågrät?|Εξισορρόπησε τη θερμότητα των μυών με τις απώλειες και την ψύξη από εξάτμιση. Μπορείς να κάνεις το γράφημα ενέργειας οριζόντιο;',
    'Only sweat that evaporates removes heat by evaporation. The red arrows represent heat generated inside the body, yellow shows dry loss and blue shows evaporation. We add fixed energy flows over time without predicting body temperature.|Bara svett som avdunstar för bort ångbildningsvärme. Röda pilar visar värme som alstras i kroppen, gula visar torr värmeförlust och blå avdunstning. Vi summerar konstanta energiflöden utan att beräkna kroppstemperatur.|Μόνο ο ιδρώτας που εξατμίζεται αφαιρεί θερμότητα μέσω εξάτμισης. Κόκκινα βέλη για παραγωγή θερμότητας, κίτρινα για ξηρές απώλειες και μπλε για εξάτμιση. Αθροίζουμε σταθερές ροές ενέργειας χωρίς πρόβλεψη θερμοκρασίας σώματος.',
    'S (W) = H − D − E\nΔQ (kJ) = S × t (s) / 1000',
    [
      p('Heat produced (W)|Alstrad värme (W)|Παραγόμενη θερμότητα (W)', 70, 180, 360, 5),
      p('Dry heat loss (W)|Torr värmeförlust (W)|Ξηρή απώλεια (W)', 0, 70, 200, 5),
      p('Evaporation (W)|Avdunstning (W)|Εξάτμιση (W)', 0, 60, 200, 5),
    ],
    ([h, d, e]) =>
      (g, t) => {
        const net = h - d - e,
          stored = (net * t) / 1000
        g.dot(162, 75, 31, coral)
        contour(g, '', coral, 69, [162, 144], [162, 228])
        for (const sign of [-1, 1]) {
          contour(g, '', coral, 27, [162, 131], [162 + sign * 50, 151], [162 + sign * 77, 225])
          contour(g, '', coral, 33, [162 + sign * 14, 231], [162 + sign * 31, 351])
          for (let j = 0; j < 3; j++) {
            const v = fraction(t / 40 + j / 3)
            const x = 162 + sign * 104,
              y = 184 + 54 * j
            if (d) {
              g.arrow(x, y, x + sign * (8 + d / 6), y, gold)
              g.dot(x + sign * v * (8 + d / 6), y, 4, gold)
            }
            if (e) {
              g.arrow(x, 134, x, 124 - e * 0.38, blue)
              g.dot(x, 134 - v * (10 + e * 0.38), 2 + e / 48, blue)
            }
          }
          g.arrow(162 + sign * 21, 200, 162 + sign * 21, 184 - h * 0.13, red)
        }
        for (let j = 0; j < 4; j++) g.dot(162, 216 - fraction(t / 35 + j / 4) * 102, 4 + h / 60, red)
        const range = max(15, abs(net) * 0.3)
        g.axes(0, 300, -range, range, 377, 86, 184, 212)
        g.path(
          [
            [0, 0],
            [t, stored],
          ],
          green,
          5,
        )
        bead(g, g.X(t), g.Y(stored), green)
        g.text('ΔQ (kJ)', 466, 46, green, 25)
        g.text('t (s)', 469, 363, white, 22)
        return [
          ['ΔQ (kJ)', stored, green],
          ['S (W)', net],
          ['H (W)', h, red],
          ['D (W)', d, gold],
          ['E (W)', e, blue],
        ]
      },
    300,
    100,
    16,
  ),

  biologyLab(
    'sleep',
    'Sleep pressure & body clock|Sömntryck och dygnsrytm|Πίεση ύπνου και βιολογικό ρολόι',
    'Move bedtime but leave the body clock alone. Follow two days of rising and falling sleep pressure alongside a daily alerting signal.|Flytta läggtiden men låt kroppsklockan vara. Följ sömntryck och dygnssignal för vakenhet under två dygn.|Άλλαξε την ώρα ύπνου αλλά κράτησε σταθερό το βιολογικό ρολόι. Παρακολούθησε για δύο ημέρες την πίεση ύπνου και το σήμα εγρήγορσης.',
    'The two-process model separates the need for sleep from the daily rhythm. Pressure builds during wakefulness and falls during sleep. Shaded bands indicate scheduled sleep. Here the schedule is imposed, and the curves are scaled illustrations with arbitrary time constants.|Tvåprocessmodellen skiljer sömnbehovet från dygnsrytmen. Sömntrycket ökar i vaket tillstånd och minskar under sömn. Skuggade fält visar den valda sovtiden. Schemat är givet och kurvornas tidskonstanter är förenklade.|Το μοντέλο δύο διεργασιών διαχωρίζει την ανάγκη για ύπνο από τον ημερήσιο ρυθμό. Η πίεση αυξάνεται στην εγρήγορση και πέφτει στον ύπνο. Οι σκιασμένες ζώνες δείχνουν τον προγραμματισμένο ύπνο. Το ωράριο επιβάλλεται και οι χρονικές σταθερές είναι ενδεικτικές.',
    '☀  S(t) = 1 − (1 − S₀)e^(−t/16)\n☾  S(t) = S₀ e^(−t/4)\nC(t) = ½ + 0.4 cos(2π(t − φ)/24)',
    [
      p('Bedtime (hour)|Läggdags (timme)|Ώρα ύπνου', 0, 23, 23),
      p('Sleep duration (h)|Sömnlängd (h)|Διάρκεια ύπνου (h)', 4, 8, 11, 0.5),
      p('Alertness peak (hour)|Piggast (timme)|Ώρα μέγιστης εγρήγορσης', 0, 17, 23),
    ],
    ([bed, duration, peak]) => {
      const sleeping = (h: number) => fraction((h - bed) / 24) * 24 < duration
      const alert = (h: number) => 0.5 + 0.4 * cos((tau * (h - peak)) / 24)
      // Precede the displayed days with a repeating schedule to settle the initial state.
      let s = 0.5
      const pressure: number[] = []
      for (let i = -288 * 6; i <= 576; i++) {
        if (i >= 0) pressure.push(s)
        s = sleeping(i / 12) ? s * exp(-1 / 48) : 1 - (1 - s) * exp(-1 / 192)
      }
      return (g, t) => {
        const h = t / 12,
          asleep = sleeping(h)
        g.axes(0, 48, 0, 1, 65, 112, 490, 203)
        for (let i = 0; i < 576; i++) if (sleeping(i / 12)) g.rect(g.X(i / 12), 112, 1.1, 203, '#9b95ff42')
        g.path(
          pressure.map((v, i) => [i / 12, v]),
          purple,
          5,
        )
        g.path(curve(0, 48, alert, 240), gold, 4)
        g.line(g.X(h), 103, g.X(h), 315, white, 2)
        bead(g, g.X(h), g.Y(pressure[t]), purple)
        bead(g, g.X(h), g.Y(alert(h)), gold)
        if (asleep) {
          g.dot(70, 54, 24, purple)
          g.dot(80, 46, 22, ink)
        } else mark(g, 70, 54, 17, gold)
        const clock =
          String(Math.floor(h) % 24).padStart(2, '0') + ':' + String((t % 12) * 5).padStart(2, '0')
        g.text(clock, 164, 54, white, 29)
        badge(
          g,
          455,
          54,
          asleep ? 'Asleep|Sover|Ύπνος' : 'Awake|Vaken|Εγρήγορση',
          asleep ? purple : gold,
          188,
        )
        g.text('t (h)', 310, 373, white, 22)
        return [
          ['Pressure|Sömntryck|Πίεση', pressure[t], purple],
          ['Clock signal|Dygnssignal|Σήμα ρολογιού', alert(h), gold],
          ['t (h)', h],
        ]
      }
    },
    576,
    156,
    24,
  ),
]
