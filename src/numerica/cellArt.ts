// Original SVG diagrams. The same parts are reused in the atlas and guided animation.
const ink = '#121832',
  mint = '#55e7cd',
  sky = '#73cbff',
  gold = '#ffd457',
  peach = '#ff927a',
  pink = '#ff8dbc',
  purple = '#b299ff'
const colors = [mint, sky, gold, peach, pink, purple]
const many = (n: number, fn: (i: number) => string) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const grad = (c: string) => 'url(#ci' + c.slice(1) + ')'
const defs = `<defs>${colors.map((c) => `<radialGradient id="ci${c.slice(1)}" cx=".35" cy=".27" r=".82"><stop stop-color="#fff"/><stop offset=".23" stop-color="${c}"/><stop offset=".68" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".55"/></radialGradient>`).join('')}
<radialGradient id="ci-fluid"><stop stop-color="#32869a"/><stop offset=".85" stop-color="#1b526c"/><stop offset="1" stop-color="#287991"/></radialGradient>
<marker id="ci-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#ffffdd"/></marker></defs>`
const g = (x: number, y: number, inside: string, a = 0, s = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${inside}</g>`
const obj = (id: string, v: string) => `<g data-object="${id}">${v}</g>`
const oval = (x: number, y: number, rx: number, ry: number, c: string, b = ink, w = 3) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`
const ball = (x: number, y: number, r: number, c: string) =>
  oval(x, y, r, r, grad(c), ink, Math.min(3, r * 0.16))
const path = (d: string, c: string, w = 4, fill = 'none') =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}"/>`
const tube = (d: string, c: string, w = 10) =>
  path(d, ink, w + 5) + path(d, c, w) + path(d, '#ffffff55', w * 0.26)
const arrow = (d: string) =>
  `<path d="${d}" stroke="#ffffdd" stroke-dasharray="6 10" stroke-width="3" fill="none" marker-end="url(#ci-arrow)"/>`
const polygon = (x: number, y: number, r: number, n: number, c: string) =>
  path(
    many(
      n,
      (i) =>
        (i ? 'L' : 'M') +
        (x + r * Math.sin((2 * Math.PI * i) / n)) +
        ' ' +
        (y - r * Math.cos((2 * Math.PI * i) / n)),
    ) + 'Z',
    ink,
    3,
    c,
  )
const specks = (x: number, y: number, rx: number, ry: number, n: number, c: string) =>
  many(n, (i) => {
    const a = i * 2.4,
      r = Math.sqrt(i / n)
    return oval(x + rx * Math.cos(a) * r, y + ry * Math.sin(a) * r, 1 + (i % 3), 1 + (i % 3), c, c, 0)
  })
const mitochondrion =
  path(
    'M-65 -4C-62 -40 -18 -29 -5 -21C16 -9 51 -33 65 1C74 31 16 31 -4 27C-31 20 -65 44 -65 -4Z',
    ink,
    4,
    '#ff815e',
  ) +
  path('M-55 0C-51 -21 -33 -30 -34 -3S-19 18 -16 -3S-2 -15 0 3S13 24 16 1S30 -17 33 0S48 20 53 1', gold, 7)
const nucleus =
  oval(0, 0, 95, 89, '#6d52ae', '#282148', 13) +
  oval(0, 0, 94, 88, 'none', purple, 5) +
  specks(0, 0, 87, 81, 75, '#c6a9ff88') +
  path('M-67 -14Q-41 -63 6 -33T55 -33M-53 33Q-20 66 8 42T60 31M-19 -58Q-2 -71 30 -61', '#baa0ff', 6) +
  ball(12, 2, 34, pink) +
  specks(12, 2, 29, 26, 30, '#80268188') +
  many(10, (i) =>
    g(94 * Math.cos(0.628 * i), 88 * Math.sin(0.628 * i), oval(0, 0, 9, 5, ink, purple, 3), 90 + 36 * i),
  )
const cellEdge =
  'M64 269C17 135 164 30 302 35C425 30 558 71 573 203C599 349 456 423 308 426C202 432 98 390 64 269Z'
function cell() {
  return (
    obj('cell', path(cellEdge, ink, 24, 'url(#ci-fluid)')) +
    obj('membrane', path(cellEdge, mint, 14) + path(cellEdge, '#1f697e', 5)) +
    obj('cytoplasm', specks(310, 229, 245, 188, 265, '#a4fff954')) +
    obj(
      'skeleton',
      many(5, (i) =>
        path(
          `M${84 + i * 14} ${225 + i * 20}Q${195 + i * 25} ${442 - i * 11} ${403 + i * 26} ${382 - i * 25}`,
          '#78fff77a',
          3,
        ),
      ),
    ) +
    obj(
      'rough',
      many(4, (i) =>
        g(
          257,
          207,
          tube(
            `M${-74 - i * 9} 77 Q${35 + i * 16} ${157 + i * 20} ${84 + i * 17} ${38 - i * 13} Q${114 + i * 14} -39 ${54 + i * 12} ${-86 - i * 10}`,
            sky,
            11,
          ) +
            many(10, (j) =>
              ball(
                (113 + i * 14) * Math.cos(0.25 + j * 0.21),
                (104 + i * 12) * Math.sin(0.25 + j * 0.21),
                4.6,
                gold,
              ),
            ),
          -13,
        ),
      ),
    ) +
    obj('nucleus', g(252, 193, nucleus, -23, 0.93)) +
    obj(
      'smooth',
      g(
        480,
        224,
        many(3, (i) => g(i * 24, 0, tube('M-22 -62C23 -44 -36 -11 -4 7S7 38 -7 54', mint, 10), 14)),
      ),
    ) +
    obj(
      'mitochondrion',
      g(420, 109, mitochondrion, 26) +
        g(139, 262, mitochondrion, 62, 0.85) +
        g(180, 99, mitochondrion, -23, 0.64),
    ) +
    obj(
      'golgi',
      g(
        444,
        333,
        many(5, (i) =>
          tube(
            `M${-53 + i * 6} ${-37 + i * 16}Q0 ${-10 + i * 20} ${55 - i * 5} ${-40 + i * 17}`,
            i % 2 ? pink : peach,
            11,
          ),
        ),
        -21,
      ),
    ) +
    obj('lysosome', ball(210, 361, 31, gold) + specks(210, 361, 26, 23, 20, '#b64e32')) +
    obj(
      'vesicle',
      many(6, (i) => ball(502 + i * 9, 342 - i * 20, 9 + (i % 3) * 3, sky)) +
        ball(142, 165, 14, pink) +
        ball(324, 82, 12, peach),
    )
  )
}
function helix(n: number) {
  return (
    many(n, (i) => {
      const x = i * 15,
        y = Math.sin((i * Math.PI) / 6) * 37
      return (
        path(`M${x} ${-y}v${y}`, i % 2 ? peach : mint, 7) + path(`M${x} 0v${y}`, i % 2 ? gold : purple, 7)
      )
    }) +
    many(Math.ceil((n - 1) / 6), (i) =>
      [1, -1]
        .map((s) =>
          tube('M' + 90 * i + ' 0q45 ' + s * (i % 2 ? -1 : 1) * 74 + ' 90 0', s === 1 ? sky : pink, 9),
        )
        .join(''),
    )
  )
}
const nucleic =
  polygon(0, 0, 28, 5, peach) +
  ball(-47, -18, 16, gold) +
  path('M-30 -14L-22 -9M23 -11L38 -20', gold, 5) +
  polygon(54, -30, 20, 6, mint)
function dna() {
  return (
    obj('nucleolus', g(136, 146, nucleus, 0, 1.08)) +
    obj('pore', g(213, 83, oval(0, 0, 23, 13, ink, mint, 6), 44)) +
    arrow('M234 146L268 146') +
    obj(
      'chromosome',
      g(
        331,
        137,
        tube('M-32 -64Q-30 -19 0 0T37 72', purple, 32) +
          tube('M33 -64Q29 -15 0 0T-38 72', pink, 32) +
          ball(0, 0, 15, gold),
      ),
    ) +
    arrow('M392 110Q403 88 426 92') +
    obj(
      'chromatin',
      g(
        502,
        130,
        many(5, (i) =>
          g(
            27 * Math.sin(i * 1.6),
            -77 + i * 39,
            ball(0, 0, 25, purple) + path('M-27 -7Q-17 19 25 4M-23 -17Q-14 3 26 -6', sky, 5),
            -25,
          ),
        ),
      ),
    ) +
    arrow('M516 244Q501 286 457 301') +
    obj('dna', g(61, 354, helix(25))) +
    obj('gene', path('M244 304V282H423V304M244 406V425H423V406', gold, 5)) +
    arrow('M437 352L460 352') +
    obj('nucleotide', g(527, 375, nucleic, 18, 1.05))
  )
}
const strand = (n: number) =>
  path('M0 0h' + n * 14, mint, 9) + many(n, (i) => path(`M${i * 14 + 7} 0v-17`, colors[2 + ((i * 7) % 4)], 8))
const carrier = tube(
  'M0 0v-29C-60 -14 -60 -65 -9 -48L-9 -93M8 -93V-49C52 -66 60 -19 9 -30V0Q6 10 0 0',
  mint,
  10,
)
const trna = carrier + ball(0, -110, 16, gold)
const largeSub = path(
  'M-98 8C-117 -36 -87 -108 -55 -101C-18 -176 77 -128 86 -71Q125 -22 91 8Z',
  ink,
  5,
  '#8859c5',
)
const rrna = path(
  'M-70 -42C-34 -8 -20 -86 -65 -61S-35 -87 -10 -72S-6 -5 22 -41S7 -102 53 -78S23 -24 74 -14',
  pink,
  8,
)
const ribo = largeSub + rrna
const smallSub = path('M-89 16Q-13 9 88 18C121 62 48 78 21 66Q-91 99 -89 16Z', ink, 5, purple)
function linkedChain(n: number, r: number, position: (i: number) => [number, number]) {
  const points = Array.from({ length: n }, (_, i) => position(i))
  const bonds = path('M' + points.map(([x, y]) => x + ' ' + y).join('L'), '#e7deff', 6)
  return bonds + points.map(([x, y], i) => ball(x, y, r, colors[i % 6])).join('')
}
const chain = (n: number) => linkedChain(n, 12, (i) => [i * 21, 10 * Math.sin(i * 0.94)])
function rna() {
  return (
    obj(
      'rna',
      g(
        109,
        120,
        tube(
          'M-59 24Q-81 -40 -32 -8T-31 -62Q-28 -99 -9 -78T11 -14Q36 -45 53 -8T6 36Q-12 68 -32 43',
          mint,
          9,
        ) + path('M-28 -45h22M-23 -32h22M-13 11l20 9M-2 0L19 9', gold, 6),
      ),
    ) +
    obj('chain', g(292, 201, chain(8), -80)) +
    obj('ribosome', g(301, 312, largeSub, 0, 1.13)) +
    obj('rrna', g(301, 312, rrna, 0, 1.13)) +
    obj('mrna', g(58, 328, strand(36))) +
    obj('codon', path('M167 347V367H216V347', gold, 5)) +
    obj('trna', g(462, 299, trna, 20, 1.42)) +
    arrow('M447 129Q403 99 366 164') +
    obj('ribosome', g(301, 312, smallSub, 0, 1.13))
  )
}
const fold =
  tube(
    'M-68 5Q-78 -81 -12 -39C56 4 -78 48 -34 -11S67 -63 61 -6Q46 56 -7 51Q-49 32 -1 -4T32 30T52 57',
    sky,
    17,
  ) + tube('M-62 38Q-31 73 0 9T68 7M-10 -69C6 -36 32 -45 26 -12', pink, 15)
const enzyme =
  path('M-31 -55L-23 -21L-4 -9L21 -19L34 -54C94 -25 83 63 18 67C-73 77 -99 -25 -31 -55Z', ink, 5, mint) +
  polygon(0, -58, 22, 6, gold)
function protein() {
  return (
    obj('amino', g(100, 109, chain(5), -52, 0.91) + ball(58, 157, 24, gold)) +
    arrow('M172 125L209 125') +
    obj('protein', g(301, 114, fold)) +
    obj('enzyme', g(495, 122, enzyme)) +
    obj(
      'antibody',
      g(
        116,
        342,
        tube('M-58 -63L-10 -5V64M58 -63L10 -5V64', purple, 16) +
          tube('M-73 -51L-30 -1M73 -51L30 -1', sky, 12) +
          ball(-70, -68, 12, gold) +
          ball(70, -68, 12, gold),
      ),
    ) +
    obj(
      'hemoglobin',
      g(
        308,
        335,
        many(4, (i) =>
          g(
            i % 2 ? 33 : -29,
            i < 2 ? -29 : 30,
            ball(0, 0, 49, i === 1 || i === 2 ? pink : peach) + polygon(2, 2, 14, 4, gold),
          ),
        ),
      ),
    ) +
    obj(
      'collagen',
      g(
        460,
        257,
        many(3, (j) =>
          tube(
            many(50, (i) => (i ? 'L' : 'M') + i * 3.3 + ' ' + Math.sin(i * 0.43 + j * 2.1) * 20),
            colors[j],
            10,
          ),
        ),
        65,
      ),
    )
  )
}

const ion = ball(0, 0, 16, gold) + path('M-7 0H7M0 -7V7', ink, 3)
function membrane() {
  const head = tube('M-6 10V41L-12 63M6 10V45L11 64', gold, 5) + ball(0, 0, 14, mint)
  return (
    obj(
      'lipid',
      many(19, (i) => g(39 + 30 * i, 168, head) + g(39 + 30 * i, 317, head, 180)),
    ) +
    obj(
      'cholesterol',
      g(
        207,
        271,
        many(4, (i) => polygon((i % 2) * 10, -i * 20, 13, 6, peach)),
      ),
    ) +
    obj(
      'channel',
      g(
        308,
        240,
        [-1, 1].map((s) => g(37 * s, 0, tube(`M${s * 20} -92Q${-21 * s} -28 0 83`, purple, 38))).join(''),
      ),
    ) +
    obj('ion', g(291, 78, ion) + g(309, 210, ion) + g(342, 390, ion) + arrow('M306 249L306 357')) +
    obj(
      'receptor',
      g(
        475,
        218,
        tube('M-44 -95L-6 -54V101L-36 144M42 -95L9 -54V101L36 144', pink, 24) + polygon(0, -120, 28, 5, sky),
      ),
    ) +
    obj(
      'sugar',
      g(
        103,
        159,
        path('M0 0L10 -60L-31 -103M10 -60L55 -90', mint, 6) +
          many(6, (i) =>
            polygon(
              [3, 8, 21, 50, -12, -32][i],
              [-16, -42, -67, -88, -72, -102][i],
              12,
              6,
              i % 2 ? purple : sky,
            ),
          ),
      ),
    )
  )
}
const glucose =
  polygon(0, 0, 53, 6, '#774929') +
  many(6, (i) =>
    ball(Math.sin((i * Math.PI) / 3) * 53, Math.cos((i * Math.PI) / 3) * 53, 12, i === 3 ? peach : gold),
  )
function chemistry() {
  return (
    obj(
      'atom',
      g(
        109,
        115,
        many(3, (i) =>
          g(
            0,
            0,
            oval(0, 0, 83, 27, 'none', '#71bafa', 2) + ball(82, 0, 7, sky) + ball(-82, 0, 7, sky),
            60 * i,
          ),
        ) + many(12, (i) => ball(18 * Math.cos(2.4 * i), 18 * Math.sin(2.4 * i), 12, i % 2 ? pink : purple)),
      ),
    ) +
    obj(
      'water',
      g(
        305,
        95,
        tube('M-62 45L0 0L62 45', '#cacdef', 13) +
          ball(0, 0, 48, peach) +
          ball(-62, 45, 24, sky) +
          ball(62, 45, 24, sky),
      ),
    ) +
    obj('glucose', g(504, 115, glucose, 25)) +
    obj(
      'glycogen',
      g(
        496,
        329,
        many(5, (i) =>
          g(
            0,
            0,
            many(5, (j) => g(18 * j, 0, glucose, 0, 0.19)) +
              g(57, 21, glucose, 0, 0.19) +
              g(70, 36, glucose, 0, 0.19),
            i * 72,
          ),
        ),
      ),
    ) +
    obj(
      'atp',
      g(
        200,
        329,
        path('M-146 0H97', sky, 10) +
          polygon(-125, 0, 36, 6, purple) +
          polygon(-76, -21, 25, 5, purple) +
          polygon(-32, 0, 31, 5, mint) +
          many(3, (i) => ball(19 + i * 46, 0, 23, gold)),
      ),
    )
  )
}
const rod = (c: string, w: number) => tube('M0 0H140', c, w) + oval(140, 0, w * 0.25, w * 0.5, c, ink, 3)
const human =
  ball(0, -67, 22, sky) +
  tube('M0 -32V51', sky, 50) +
  tube('M-14 40L-23 142M14 40L23 142M-23 -26L-47 15L-50 67M23 -26L44 14L74 -15', sky, 17) +
  tube('M28 -23L43 8', peach, 17)
function filaments(shrink: number) {
  const left = 35 + 52 * shrink,
    right = 310 - 52 * shrink
  const thin = many(12, (i) => ball(i * 9, 0, 6.6, mint))
  return (
    obj(
      'actin',
      g(left, 300, thin) + g(right, 300, thin, 180) + g(left, 395, thin) + g(right, 395, thin, 180),
    ) +
    obj(
      'sarcomere',
      path(`M${left} 281v132M${right} 281v132`, sky, 8) + path(`M${left} 267V248H${right}V267`, gold, 4),
    ) +
    obj(
      'myosin',
      tube('M98 346H247', pink, 16) +
        many(6, (i) =>
          [1, -1]
            .map((s) =>
              g(106 + i * 27, 346, tube(`M0 0L${(i < 3 ? -1 : 1) * (13 - 22 * shrink)} ${37 * s}`, peach, 7)),
            )
            .join(''),
        ),
    )
  )
}
function body() {
  return (
    obj('body', g(93, 123, human, 0, 0.84)) +
    arrow('M153 98L192 98') +
    obj(
      'muscle',
      g(
        285,
        115,
        tube('M-85 28L81 -30', '#ffe8cb', 17) +
          many(5, (i) =>
            path(
              `M-71 21Q-19 ${-63 + i * 20} 71 -23Q12 ${-34 + i * 22} -71 21`,
              ink,
              2,
              i % 2 ? pink : peach,
            ),
          ),
      ),
    ) +
    arrow('M370 100H407') +
    obj(
      'fiber',
      g(
        447,
        130,
        rod(peach, 70) +
          many(7, (i) => path(`M${i * 20} -31V31`, '#80334866', 4)) +
          oval(28, -26, 14, 7, purple) +
          oval(93, 28, 15, 7, purple) +
          many(7, (i) => ball(140 + 8 * Math.sin(i), 21 * Math.cos(i), 6, pink)),
        -13,
        0.89,
      ),
    ) +
    arrow('M514 166Q545 194 510 244') +
    obj(
      'myofibril',
      g(
        409,
        322,
        rod(pink, 50) + many(7, (i) => path(`M${i * 20} -24V24`, i % 2 ? purple : peach, 11)),
        0,
        1.05,
      ),
    ) +
    arrow('M384 326H337') +
    filaments(0)
  )
}
function types() {
  return (
    obj(
      'neuron',
      g(
        118,
        116,
        many(7, (i) => g(0, 0, path('M0 0L51 -9L76 -39M51 -9L90 4M65 -26L91 -24', sky, 6), 42 + i * 44)) +
          tube('M0 0Q77 -25 110 0T211 -8', sky, 7) +
          ball(0, 0, 37, sky) +
          ball(-6, 4, 17, purple) +
          many(4, (i) => oval(58 + i * 38, [-10, -6, 9, 10][i], 15, 9, gold)),
      ),
    ) +
    obj(
      'red',
      g(
        462,
        120,
        oval(0, 0, 89, 61, grad(peach), ink, 5) +
          oval(0, 0, 55, 31, '#af364c', '#fc9379', 6) +
          oval(0, -5, 40, 19, '#cf4850', '#e85e5c', 2),
        -18,
      ),
    ) +
    obj(
      'plant',
      g(
        113,
        325,
        polygon(0, 0, 103, 6, '#88df74') +
          polygon(0, 0, 94, 6, '#429872') +
          oval(0, 0, 50, 62, grad(sky)) +
          ball(54, -25, 19, purple) +
          many(7, (i) => g(66 * Math.sin(i), 72 * Math.cos(i), oval(0, 0, 16, 9, '#a8fa66'), -57 * i)),
      ),
    ) +
    obj(
      'yeast',
      g(
        302,
        338,
        oval(0, 0, 66, 79, grad(gold), peach, 9) +
          ball(47, -68, 38, gold) +
          ball(-15, 10, 31, purple) +
          ball(25, 36, 18, mint) +
          g(0, -39, mitochondrion, 5, 0.44),
      ),
    ) +
    obj(
      'bacterium',
      g(
        502,
        330,
        path('M34 10Q126 0 89 74T132 118', mint, 5) +
          tube('M-41 0H41', mint, 86) +
          specks(0, 0, 72, 37, 50, '#226d78') +
          path('M-57 2Q-29 -41 -11 4T15 2T49 -8Q35 24 -7 -8T-53 4', '#893e9a', 5),
        42,
      ),
    )
  )
}
const scenes: Record<string, () => string> = {
  cell,
  dna,
  rna,
  protein,
  lipid: membrane,
  atom: chemistry,
  body,
  types,
}
function frame(content: string) {
  return `<svg viewBox="0 0 620 460" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${defs}${content}</svg>`
}
export const cellPicture = (id: string) => frame(scenes[id]())
const label = (x: number, y: number, t: string, c: string) =>
  `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="25" font-weight="800" stroke="${ink}" stroke-width="7" paint-order="stroke">${t}</text>`
// Each panel is an independent conceptual motion, on a normalized clock.
export function proteinFrame(step: number, progress: number) {
  const t = progress * progress * (3 - 2 * progress)
  const x = 115 + t * 390
  if (step === 0)
    return frame(
      g(40, 163, helix(37)) +
        oval(x, 163, 45, 68, '#ffcb5544', gold, 6) +
        path(`M${x} 218Q${x} 279 ${x - 50} 279`, mint, 9) +
        g(59, 279, strand(1 + Math.floor(t * 28))) +
        label(311, 68, 'DNA', sky) +
        label(311, 361, 'RNA', mint),
    )
  if (step === 1)
    return frame(
      oval(-161, 226, 474, 500, '#513988', purple, 10) +
        path('M299 148V304', ink, 52) +
        g(305, 149, ball(0, 0, 23, purple)) +
        g(305, 303, ball(0, 0, 23, purple)) +
        g(19 + t * 380, 242, strand(14)) +
        label(117 + t * 380, 192, 'mRNA', mint) +
        g(111, 88, helix(13), 0, 0.64) +
        arrow('M359 360H542'),
    )
  if (step === 2)
    return frame(
      g(x, 256, ribo) +
        g(32, 272, strand(40)) +
        g(x, 256, smallSub) +
        path(`M${x - 25} 279V304H${x + 24}V279`, gold, 5) +
        label(x, 80, 'rRNA', pink) +
        label(308, 384, 'mRNA', mint),
    )
  if (step === 3) {
    const approach = Math.min(1, t * 1.6),
      leave = Math.max(0, (t - 0.78) / 0.22)
    const tx = 493 - approach * 195 + leave * 156,
      ty = 229 + approach * 74 + leave * 36
    const transfer = Math.min(1, Math.max(0, (t - 0.625) / 0.155))
    return frame(
      g(272, 303, ribo, 0, 1.3) +
        g(50, 324, strand(37)) +
        g(272, 303, smallSub, 0, 1.3) +
        g(260 - 14 * transfer, 155 - 17 * transfer, chain(5), -125) +
        g(tx, ty, carrier, -8) +
        ball(
          (478 - 195 * approach) * (1 - transfer) + 260 * transfer,
          (229 + approach * 74 - 109) * (1 - transfer) + 155 * transfer,
          16,
          gold,
        ) +
        label(tx + 18, ty - 136, 'tRNA', mint) +
        label(478, 389, 'mRNA', mint),
    )
  }
  if (step === 4) {
    const beads = linkedChain(23, 14, (i) => [
      310 + (i - 11) * 24 * (1 - t) + t * (95 * Math.sin(i * 0.65) + 28 * Math.sin(i * 1.3)),
      223 + Math.sin(i * 0.94) * 15 * (1 - t) + t * 101 * Math.cos(i * 0.38),
    ])
    return frame(
      `<g opacity="${Math.min(1, 4 - 4 * t)}">${beads}</g><g opacity="${Math.max(0, 4 * t - 3)}">${g(310, 225, fold, 0, 1.65)}</g>`,
    )
  }
  return frame(
    g(0, -388, filaments(t), 0, 1.8) +
      label(310, 427, 'ATP', gold) +
      arrow('M93 70H223') +
      arrow('M527 70H397'),
  )
}
