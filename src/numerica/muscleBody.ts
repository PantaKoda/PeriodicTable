import { type Part, type Motion, poseAt, change } from './muscleData.ts'

export type Vec = [number, number, number]
type Node = [number, number, number, number, number?]
export const plus = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const scale = (a: Vec, s: number): Vec => [a[0] * s, a[1] * s, a[2] * s]
export const diff = (a: Vec, b: Vec) => plus(a, scale(b, -1))
export const mix = (a: Vec, b: Vec, t: number) => plus(a, scale(diff(b, a), t))
export const unit = (v: Vec) => scale(v, 1 / (Math.hypot(...v) || 1))
export const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const deg = Math.PI / 180
const rot = (x: Vec, y: Vec, v: number) => plus(scale(x, Math.cos(v * deg)), scale(y, Math.sin(v * deg)))

// Body-local coordinates: x runs outwards, y down, z anterior. Mirroring
// the frame keeps the same joint convention on either side of the body.
export class Frame {
  readonly o: Vec
  readonly i: Vec
  readonly j: Vec
  readonly k: Vec
  constructor(o: Vec, i: Vec = [1, 0, 0], j: Vec = [0, 1, 0], k: Vec = [0, 0, 1]) {
    this.o = o
    this.i = i
    this.j = j
    this.k = k
  }
  p(x: number, y: number, z: number = 0): Vec {
    return plus(this.o, plus(scale(this.i, x), plus(scale(this.j, y), scale(this.k, z))))
  }
  at(x: number, y: number, z = 0) {
    return new Frame(this.p(x, y, z), this.i, this.j, this.k)
  }
  x(a = 0) {
    return new Frame(this.o, this.i, rot(this.j, this.k, a), rot(this.k, this.j, -a))
  }
  y(a = 0) {
    return new Frame(this.o, rot(this.i, this.k, -a), this.j, rot(this.k, this.i, a))
  }
  z(a = 0) {
    return new Frame(this.o, rot(this.i, this.j, a), rot(this.j, this.i, -a), this.k)
  }
}
export type Ring = [Vec, number, number]
export type Shape = {
  kind: Part | 'base' | 'bone' | 'detail' | 'joint'
  side: number
  axis: Vec
  rings: Ring[]
  short: number
}
export function body(motion: Motion, t: number) {
  const shapes: Shape[] = []
  const frames: Frame[][] = []
  for (const s of [1, -1]) {
    const pose = poseAt(motion, t, s)
    const {
      hinge = 0,
      spine = 0,
      bend = 0,
      twist = 0,
      neck = 0,
      tilt = 0,
      turn = 0,
      shrug = 0,
      reach = 0,
      arm = 0,
      spread = 10,
      sweep = 0,
      rotate = 0,
      elbow = 0,
      palm = 0,
      wrist = 0,
      deviate = 0,
      grip = 0,
      thumb = 0,
      hip = 0,
      out = 0,
      swivel = 0,
      knee = 0,
      ankle = 0,
      roll = 0,
      toes = 0,
    } = pose
    const root = new Frame([0, 82, 0], [s, 0, 0])
    const pelvis = root.x(-hinge)
    const waist = pelvis
      .at(0, -6)
      .x(-spine * 0.4)
      .z(bend * s * 0.4)
      .y(twist * s * 0.4)
    const chest = waist
      .at(0, -15)
      .x(-spine * 0.6)
      .z(bend * s * 0.6)
      .y(twist * s * 0.6)
    const head = chest
      .at(0, -34)
      .z(tilt * s)
      .x(-neck)
      .y(turn * s)
    // The shoulder blades slide around the ribs during a reach or row.
    // Carry the shoulders and muscle attachments with them, including the
    // outward swing of the lower tip when the arms go overhead.
    const lift = Math.max(0, Math.max(arm, spread) - 45) * 0.32
    const scap = chest.at(10 + reach * 0.8, -24 - shrug, -8 + reach * 0.4).z(-lift)
    const shoulder = chest.at(19 + reach * 0.46, -28 - shrug, reach)
    // Arm elevation is resolved in the scapular plane first, then the
    // elbow and forearm rotate around local axes carried by the humerus.
    const upper = shoulder.y(-sweep).z(-spread).x(arm).y(rotate)
    const fore = upper.at(0, 31).x(elbow)
    const radius = fore.y(-palm)
    const hand = radius.at(0, 25).z(-deviate).x(wrist)
    const thigh = pelvis.at(10, 0).z(-out).x(hip).y(swivel)
    const leg = thigh.at(0, 44).x(-knee)
    const foot = leg.at(0, 42).x(ankle).z(roll)
    frames.push([head, chest, waist, shoulder, upper, fore, hand, pelvis, thigh, leg, foot])
    function solid(f: Frame, kind: Shape['kind'], ...nodes: Node[]) {
      shapes.push({
        kind,
        side: s,
        axis: f.i,
        short: 0,
        rings: nodes.map(([x, y, z, a, b]) => [f.p(x, y, z), a, b ?? a]),
      })
    }
    // Each belly follows two attachment landmarks through a middle guide.
    // The colored belly shortens and widens as the illustrative pull increases.
    function muscle(kind: Part, axis: Vec, a: Vec, b: Vec, c: Vec, w: number, d: number) {
      const short = change(motion, kind, s) * t
      const r = 1 + short * 0.17
      const rings: Ring[] = []
      for (let j = 0; j <= 10; j++) {
        const u = j / 10
        const radius = 0.07 + 0.93 * Math.pow(Math.sin(Math.PI * u), 1.1 + short * 0.55)
        const center = plus(mix(a, c, u), scale(diff(b, mix(a, c, 0.5)), 4 * u * (1 - u)))
        rings.push([center, w * radius * r, d * radius * r])
      }
      shapes.push({ kind, axis, rings, side: s, short })
    }
    function rod(a: Vec, b: Vec, width: number, axis: Vec, kind: Shape['kind'] = 'bone') {
      shapes.push({
        kind,
        axis,
        side: s,
        short: 0,
        rings: [
          [a, 0.02, 0.02],
          [mix(a, b, 0.12), width, width],
          [mix(a, b, 0.87), width * 0.91, width * 0.91],
          [b, 0.02, 0.02],
        ],
      })
    }
    // Neutral supports and bony landmarks, including jaw, clavicle and patella.
    if (s === 1) {
      solid(
        head,
        'bone',
        [0, -27, 0, 0.2],
        [0, -26, 0, 4.6, 5.5],
        [0, -23, 0, 7, 8.4],
        [0, -17, 0, 8.1, 9.3],
        [0, -12, 0.2, 7.6, 8.9],
        [0, -8, 2, 6.6, 7],
        [0, -5, 4, 4.8, 5],
        [0, -4, 5, 2.4, 3],
        [0, -3.9, 5, 0.1],
      )
      solid(head, 'bone', [0, -16, 8, 0.1], [0, -11, 10, 1.3, 1.6], [0, -10, 9, 1.5, 1.4], [0, -9, 8, 0.1])
      solid(head, 'base', [0, -7, 0, 4, 5], [0, 2, 0, 5.2, 5], [0, 6, 0, 6.6, 5], [0, 9, 0, 7.2, 5])
      solid(
        chest,
        'base',
        [0, -31, 0, 6.5, 5],
        [0, -27, -0.8, 16, 8.3],
        [0, -20, 0, 16.9, 10],
        [0, -12, 0.2, 15, 9.2],
        [0, -3, 0, 12.7, 8.5],
        [0, 4, 0, 10, 7.4],
      )
      solid(
        waist,
        'base',
        [0, -19, 0, 12, 8],
        [0, -10, 0, 11.8, 8.1],
        [0, -3, 0, 12.6, 8],
        [0, 5, 0, 12.5, 7.8],
      )
      solid(
        pelvis,
        'base',
        [0, -13, 0, 10.7, 7],
        [0, -8, 0.1, 14.4, 8.7],
        [0, -1, 0.1, 15.2, 9],
        [0, 6, 0, 12, 8],
        [0, 10, 0, 5, 5.6],
        [0, 11, 0, 1, 2],
      )
      for (let i = 0; i < 9; i++) {
        const a = chest.at(0, -29 + i * 3.1, -(i < 2 ? 8.2 : 9.6))
        solid(a, 'bone', [0, -1.7, 0, 0.4], [0, 0, 0, 1.2, 1.2], [0, 1.7, 0, 0.6])
      }
    }
    solid(
      head,
      'bone',
      [7.6, -15, 0, 0.2],
      [8, -13, 0.1, 1.1, 1.65],
      [7.7, -10, 0, 1, 1.3],
      [7.3, -9, 0, 0.15],
    )
    solid(
      head,
      'detail',
      [3, -15, 8.7, 0.3],
      [3, -14, 8.7, 1.8, 0.65],
      [3, -13.6, 8.7, 1.6, 0.6],
      [3, -13, 8.7, 0.1],
    )
    rod(head.p(0.2, -7, 9), head.p(2.4, -7, 8.55), 0.28, head.j, 'detail')
    rod(chest.p(0, -27, 7), shoulder.p(1, -2, 2), 1.15, chest.j)
    solid(
      upper,
      'joint',
      [0, -4, 0, 0.2],
      [0, -2, 0, 4.2],
      [0, 1, 0, 5.5],
      [0, 5, 0, 4.9],
      [0, 12, 0, 3.8],
      [0, 23, 0, 3.35],
      [0, 31, 0, 3.25],
      [0, 34, 0, 0.1],
    )
    solid(
      fore,
      'joint',
      [0, -2, 0, 0.1],
      [0, 0, 0, 3.4],
      [0, 5, 0, 3.7],
      [0, 14, 0, 3, 2.6],
      [0, 25, 0, 2.4, 2],
      [0, 26, 0, 0.1],
    )
    solid(
      hand,
      'bone',
      [0, -1, 0, 0.3],
      [0, 0, 0, 2.6, 1.9],
      [0, 3, 0, 3.9, 1.8],
      [0, 8, 0, 4.1, 1.45],
      [0, 10, 0, 3.1, 1],
      [0, 10.5, 0, 0.2],
    )
    const thumbRoot = hand
      .at(3, 3, 0)
      .z(-38 + thumb * 0.72)
      .x(thumb)
    rod(thumbRoot.o, thumbRoot.p(0, 4.7), 1.32, thumbRoot.i)
    const tip = thumbRoot.at(0, 4.1).x(thumb * 0.65)
    rod(tip.o, tip.p(0, 3.8), 1.06, tip.i)
    for (let n = 0; n < 4; n++) {
      const finger = hand
        .at(2.93 - n * 1.95, 8.3, 0)
        .z((n - 1.5) * 3)
        .x(grip)
      const length = [4.7, 5.1, 4.75, 3.8][n]
      const end = finger.at(0, length - 0.55).x(grip * 1.08)
      rod(finger.o, finger.p(0, length), 0.94, finger.i)
      rod(end.o, end.p(0, length * 0.68), 0.84, end.i)
      const nail = end.at(0, length * 0.57).x(grip * 0.62)
      rod(nail.o, nail.p(0, length * 0.52), 0.75, nail.i)
    }
    solid(
      thigh,
      'base',
      [0, -5, 0, 1],
      [0, 0, 0, 6.4, 7],
      [0, 7, 0, 7.7, 8.3],
      [0, 20, 0, 6.5, 7],
      [0, 33, 0, 5.2, 5.4],
      [0, 43, 0, 4.6, 4.8],
      [0, 46, 0, 0.1],
    )
    solid(
      leg,
      'joint',
      [0, -3, 0, 0.1],
      [0, 0, 0, 4.8, 5.2],
      [0, 6, 0, 4.4, 4.9],
      [0, 15, -0.7, 4.4, 5],
      [0, 29, 0, 3, 3.25],
      [0, 42, 0, 3.1, 3.3],
      [0, 44, 0, 0.3],
    )
    solid(leg, 'bone', [0, -4, 4, 0.1], [0, -1, 4.9, 2.8, 1.55], [0, 2, 4.8, 2.3, 1.55], [0, 4, 4.4, 0.15])
    const sole = foot.at(0, 2, -5).x(90)
    solid(
      sole,
      'bone',
      [0, 0, 0, 0.2],
      [0, 2, 0, 3.4, 4.8],
      [0, 6, 0, 3.7, 5.2],
      [0, 11, -1, 4, 3.6],
      [0, 18, -2, 5.2, 2.6],
      [0, 21, -2.5, 4.6, 2.2],
      [0, 22, -2.6, 0.2],
    )
    for (let n = 0; n < 5; n++) {
      const digit = foot.at(-3.85 + 1.91 * n, 4.6, 15.2 - n * 0.29).x(toes)
      rod(digit.o, digit.p(0, 0, 6.6 - n * 0.47), n === 0 ? 1.39 : 1.04, digit.i)
    }
    // Neck, shoulder girdle and spinal extensors
    muscle('scm', head.i, head.p(6.7, -9, -0.6), head.p(4.6, 1, 3.8), chest.p(1.7, -26, 8.2), 1.35, 1.05)
    muscle('longus', head.i, head.p(1.4, -5, 2), head.p(1.9, 1, 4.2), chest.p(0.9, -24, 5), 1.5, 1.1)
    muscle('splenius', head.i, head.p(5.3, -9, -5), head.p(3.9, 0, -4), chest.p(1, -23, -9), 2.4, 1.7)
    muscle('spleniusC', head.i, head.p(3.8, -5, -3), head.p(3.3, 1, -4), chest.p(1, -19, -8), 1.65, 1.4)
    muscle('semispinalis', head.i, head.p(2, -8, -6), head.p(1.9, 2, -5.5), chest.p(3, -21, -8), 1.7, 1.4)
    for (const [i, id] of (['scaleneA', 'scaleneM', 'scaleneP'] as const).entries()) {
      muscle(
        id,
        head.k,
        head.p(3, -5 + i, -i),
        head.p(4.4, 1, 2.4 - i * 1.9),
        chest.p(6.4 + i, -25, 4 - i * 3),
        1.1,
        1.25,
      )
    }
    muscle(
      'levator',
      chest.i,
      head.p(4, -5, -2),
      chest.p(6, -31 - shrug * 0.5, -4.2),
      scap.p(-2, -3, 1),
      2.1,
      1.5,
    )
    for (let i = 0; i < 4; i++) {
      const u = i / 3
      muscle(
        'trapU',
        chest.j,
        head.p(1, -6 + u * 5, -6),
        mix(chest.p(5, -32 - shrug * 0.55, -5.3), chest.p(7 + reach * 0.32, -24 - shrug * 0.55, -10), u),
        shoulder.p(-1 - 6 * u, -2 + 5 * u, -2 - 4 * u),
        2.15,
        1.65,
      )
      muscle(
        'trapM',
        chest.j,
        chest.p(0.2, -27 + u * 11, -9.6),
        chest.p(7 + reach * 0.42, -25 + u * 6 - shrug * 0.6 - lift * 0.05, -10.65 + reach * 0.17),
        scap.p(6, 1 + u * 2, 2),
        1.8,
        1.3,
      )
      muscle(
        'trapL',
        chest.i,
        chest.p(0.2, -15 + u * 15, -9.7),
        chest.p(5.6 + reach * 0.4, -16 + u * 6 - shrug * 0.5, -10.4 + reach * 0.12),
        scap.p(3, 2, 1),
        2.2,
        1.35,
      )
      muscle(
        'lats',
        chest.i,
        waist.p(1 + u * 11, -10 + u * 7, -8),
        chest.p(8 + u * 7 + lift * 0.065, -7 - u * 2 - lift * 0.15 - shrug * 0.5, -9.8 + u * 3.3),
        upper.p(-2.8, 8, 1.5),
        3.25,
        1.67,
      )
    }
    muscle(
      'rhomboid',
      chest.j,
      chest.p(1, -22, -9),
      chest.p(5 + reach * 0.4, -19 - shrug * 0.5, -9.3),
      scap.p(-2, 9, -1),
      4.6,
      1.6,
    )
    muscle(
      'rhomboidS',
      chest.j,
      chest.p(1, -27, -8),
      chest.p(5 + reach * 0.4, -25 - shrug * 0.5, -9.3),
      scap.p(-2, 1, 0),
      1.65,
      1.3,
    )
    for (const [i, id] of (['spinalis', 'longissimus', 'iliocostalis'] as const).entries()) {
      muscle(
        id,
        chest.i,
        chest.p(1 + i * 3, -23, -8),
        waist.p(1.8 + 2.8 * i, -13, -9 + 0.5 * i),
        pelvis.p(2 + 2 * i, -5, -8),
        1.8,
        1.65,
      )
    }
    muscle('multifidus', chest.i, chest.p(0.7, -10, -8), waist.p(2.4, -5, -7.2), pelvis.p(4, 1, -7.5), 2, 1.8)
    muscle('ql', waist.i, chest.p(10, -1, -5), waist.p(8, -7, -5.8), pelvis.p(11, -8, -5.5), 2.6, 1.7)

    // Fan-shaped muscles are built from several fibers sharing one ID.
    for (let i = 0; i < 5; i++) {
      const u = i / 4
      muscle(
        'pec',
        chest.j,
        chest.p(0.65, -26 + u * 16, 7.4 + u * 2.7),
        chest.p(8.7, -25 + u * 12, 8.7 + u * 2.1),
        upper.p(-1.6, 6 + u * 3, 3.6),
        2.65,
        2.65,
      )
      muscle(
        'serratus',
        chest.j,
        scap.p(-1, 11, 0),
        chest.p(16 - u * 2.5, -18 + u * 13, -0.7),
        chest.p(12 - u * 2, -13 + u * 12, 7.8),
        1.65,
        1.9,
      )
    }
    muscle('pecMinor', chest.i, chest.p(7, -12, 8), chest.p(10, -19, 8.5), shoulder.p(-3, -0.6, 4), 3.3, 1.45)
    const navel = waist.p(3.15, -7, 8.5)
    const sternum = chest.p(3.2, -11, 10)
    const pubis = pelvis.p(2.1, 5, 8)
    function belly(u: number) {
      return u < 0.56 ? mix(sternum, navel, u / 0.56) : mix(navel, pubis, (u - 0.56) / 0.44)
    }
    for (let i = 0; i < 4; i++) {
      const u = i * 0.23
      muscle(
        'abs',
        chest.i,
        belly(u),
        plus(belly(u + 0.13), scale(waist.k, 1.1)),
        belly(u + (i === 3 ? 0.31 : 0.27)),
        i === 3 ? 2.6 : 3.1,
        1.8,
      )
      muscle(
        'oblique',
        waist.i,
        chest.p(12.4 + i * 0.45, -9 + i * 3, 6.6 - i * 1.7),
        waist.p(8 + i * 1.55, -10 + i, 7.2 - i * 0.95),
        pelvis.p(3 + i * 3, 2 - i * 3, 8 - i * 0.8),
        2.25,
        1.7,
      )
    }
    muscle('innerOblique', waist.i, pelvis.p(12, -7, 3), waist.p(10, -9, 4), chest.p(7, -4, 8), 4.1, 1.65)
    muscle('deltF', upper.i, shoulder.p(-6, -2, 4.8), upper.p(-0.7, 3, 5.3), upper.p(3.2, 14, 0.8), 4.4, 2.5)
    muscle('deltM', upper.k, shoulder.p(0, -4.1, 0), upper.p(5.3, 2.3, 0), upper.p(3.2, 15, 0), 4.95, 2.6)
    muscle('deltB', upper.i, scap.p(1, 1, 0), upper.p(0.1, 2, -5.4), upper.p(3.2, 14, -1), 4.2, 2.45)
    muscle('supraspinatus', chest.j, scap.p(-4, -2, 0), scap.p(1, -4, 1), upper.p(4, -1, 0), 2.5, 1.6)
    muscle('infraspinatus', chest.j, scap.p(-3, 6, 0), scap.p(2, 5, -0.4), upper.p(4, 1, -2), 4, 2)
    muscle('subscapularis', chest.j, scap.p(-4, 7, 2), scap.p(2, 5, 2), upper.p(-1, 2, 4), 4.4, 1.5)
    muscle('teresMin', chest.j, scap.p(1, 11, 0), scap.p(5, 6, 1), upper.p(4, 4, -2), 1.5, 1.6)
    muscle('teresMaj', chest.j, scap.p(0, 14, 0), scap.p(6, 10, 2), upper.p(-2, 6, 3), 2.5, 1.9)

    // Arm and forearm
    muscle('biceps', upper.i, shoulder.p(-2, -1, 3), upper.p(-0.65, 17, 4.35), radius.p(1, 4, 2.35), 3.5, 2.6)
    muscle('brachialis', upper.i, upper.p(1, 12, 2), upper.p(1.5, 23, 3.1), fore.p(-0.6, 2.6, 3), 3.2, 2.2)
    muscle('coraco', upper.k, shoulder.p(-3, -0.6, 4), upper.p(-4, 9, 1.7), upper.p(-3, 17, 0), 2, 1.65)
    muscle('triceps', upper.i, scap.p(6, 5, 3), upper.p(-1.6, 16, -3.9), fore.p(-0.6, 1, -3.4), 2.7, 2.45)
    muscle('tricepsLat', upper.i, upper.p(3, 6, -1.7), upper.p(2.4, 16, -3.3), fore.p(0.6, 1, -3.4), 2.2, 2.4)
    muscle('tricepsMed', upper.i, upper.p(-1, 12, -2), upper.p(-1, 23, -3), fore.p(0, 1, -3.4), 2.4, 1.9)
    muscle('anconeus', fore.i, upper.p(3, 29, -1), fore.p(2, 2, -2.8), fore.p(0, 7, -3), 1.6, 1.4)
    muscle('brachio', fore.k, upper.p(3.3, 21, 0.5), fore.p(3.55, 5, 1.6), radius.p(2, 24, 0), 2, 1.8)
    muscle('pronator', fore.i, upper.p(-3, 29, 1.1), fore.p(-0.35, 5, 4.1), radius.p(3, 11, 0.4), 1.8, 1.35)
    muscle('pronatorQ', radius.j, fore.p(-2.4, 22, 0), radius.p(0, 22, 2.1), radius.p(2.6, 22, 0), 1.95, 0.85)
    muscle('supinator', fore.i, upper.p(3, 30, -1.1), fore.p(2.1, 4, -2.9), radius.p(2.8, 8, 1), 1.95, 1.7)
    const digitFlex = hand.at(1, 8, 1).x(grip)
    for (const [id, x, z, end, w] of [
      ['fcr', 2.2, 3.5, 2.4, 1.3],
      ['fcu', -3.55, 1.7, -3.3, 1.35],
      ['palmaris', -0.3, 4.2, 0, 0.78],
      ['fds', -1.6, 3.65, 0, 1.65],
      ['fdp', -1.35, 2.8, -1, 1.7],
      ['fpl', 2.95, 2.3, 3, 1.1],
      ['ecrl', 3.65, -1.2, 2.4, 1.45],
      ['ecrb', 2.9, -1.95, 1.4, 1.3],
      ['ecu', -3.45, -1.9, -3.2, 1.25],
      ['ed', 0, -4.05, 0, 1.86],
      ['edm', -2.1, -3.42, -2.8, 0.87],
      ['ei', 1, -2.9, 1, 0.98],
      ['epl', 1.8, -2.65, 3, 0.99],
      ['epb', 2.65, -2.85, 3.4, 0.95],
    ] as const) {
      const sign = Math.sign(z)
      const begin = id === 'ei' || id === 'epl' || id === 'epb' || id === 'fpl' ? 7 : 0
      const base = fore.p(-sign * 2.65, begin, sign * 1.7)
      const guide = fore.y(-palm * 0.3).p(x, 9 + begin * 0.6, z)
      const wristPoint = hand.p(end, 1.8, sign * 1.55)
      muscle(id, fore.i, base, guide, wristPoint, w, w * 0.93)
      const tipPoint =
        id === 'fpl' || id === 'epl' || id === 'epb'
          ? tip.p(0, 2)
          : id === 'fds' || id === 'fdp' || id === 'ed' || id === 'ei' || id === 'edm'
            ? plus(digitFlex.p(0, 3), scale(hand.i, end - 1))
            : hand.p(end, 6, sign * 1.65)
      rod(wristPoint, tipPoint, 0.32, hand.i)
    }
    muscle('fpb', hand.i, hand.p(1, 1, 1), hand.p(2.6, 4, 1.9), thumbRoot.p(0, 4), 1.45, 1.15)
    muscle(
      'fdm',
      hand.i,
      hand.p(-2, 1, 0.9),
      hand.p(-3, 4, 1.55),
      hand.at(-3, 8, 0).x(grip).p(0, 2),
      1.04,
      0.92,
    )

    // Pelvis, hip rotators and thigh
    for (let i = 0; i < 3; i++) {
      muscle(
        'gluteMax',
        pelvis.i,
        pelvis.p(2, -10 + i * 6, -7.2),
        pelvis.p(9, 0 + i * 2, -8.5),
        thigh.p(6 - i * 2, 9 + i * 2, -4.5),
        4.6,
        3.8,
      )
    }
    muscle(
      'gluteMed',
      pelvis.k,
      pelvis.p(11, -13, -3.3),
      pelvis.p(14, -6, -2.5),
      thigh.p(6.7, 4, 0),
      6.2,
      3.45,
    )
    muscle('gluteMin', pelvis.k, pelvis.p(12, -10, 0.7), pelvis.p(14, -4, 0.5), thigh.p(6, 3, 1), 4.8, 2.1)
    muscle('tfl', thigh.k, pelvis.p(13, -8, 4), thigh.p(6.4, 6, 4), thigh.p(7.5, 17, 1), 2.6, 1.9)
    rod(thigh.p(7.5, 16, 1), leg.p(4, 3, 1), 0.85, thigh.k)
    muscle('psoas', pelvis.i, waist.p(3, -11, -1), pelvis.p(5, -3, 6.6), thigh.p(-3.2, 6, 0.5), 2.8, 3)
    muscle('iliacus', pelvis.i, pelvis.p(12, -13, 1), pelvis.p(10, -6, 5.4), thigh.p(-3, 6, 1), 4.1, 2.4)
    for (const [i, id] of (
      ['piriformis', 'gemellusS', 'obturator', 'gemellusI', 'quadratus'] as const
    ).entries()) {
      muscle(
        id,
        pelvis.j,
        pelvis.p(3, -6 + i * 3, -5),
        pelvis.p(9, -3.5 + i * 2.35, -6.5),
        thigh.p(5, 1.1 + i * 1.35, -3),
        i === 0 ? 2.3 : 1.55,
        1.4,
      )
    }
    muscle('pectineus', thigh.i, pelvis.p(3, 3, 6.8), thigh.p(-4.4, 7, 5.5), thigh.p(-2, 13, 0.4), 2.5, 1.9)
    muscle('adductorL', thigh.k, pelvis.p(3, 4, 5.2), thigh.p(-6.7, 13, 3.6), thigh.p(-3.5, 25, 0), 3.7, 2.35)
    muscle('adductorB', thigh.k, pelvis.p(3, 5, 4), thigh.p(-5, 11, 2), thigh.p(-2, 17, 0), 3, 2.1)
    muscle('adductorM', thigh.k, pelvis.p(4, 6, -3.3), thigh.p(-6.1, 18, -2.5), thigh.p(-4, 39, 0), 4.4, 2.35)
    muscle('gracilis', thigh.k, pelvis.p(3, 5, 3), thigh.p(-7.1, 21, 0.3), leg.p(-4, 4, 2), 1.75, 1.6)
    muscle(
      'sartorius',
      thigh.i,
      pelvis.p(13, -8, 5.5),
      thigh.p(-3.9, 17, 8.85),
      leg.p(-4, 4, 2.3),
      1.35,
      1.25,
    )
    muscle('rectus', thigh.i, pelvis.p(11, -5, 6.3), thigh.p(0.3, 20, 7.85), leg.p(0, 2, 5.2), 3.85, 2.85)
    muscle('vastLat', thigh.k, thigh.p(6, 3, 1), thigh.p(5.5, 19, 4.4), leg.p(1.7, 1, 5), 4.3, 3.3)
    muscle('vastMed', thigh.i, thigh.p(-2, 13, 3), thigh.p(-3.5, 30, 4.75), leg.p(-1.3, 1, 5.1), 2.95, 2.7)
    muscle('vastInt', thigh.i, thigh.p(1, 6, 4), thigh.p(0.1, 22, 5), leg.p(0, 2, 5), 4.5, 2.7)
    muscle('bicepsF', thigh.i, pelvis.p(6, 5, -6), thigh.p(2.95, 21, -6.8), leg.p(4.5, 3, -0.6), 3.38, 3)
    muscle('bicepsFS', thigh.k, thigh.p(1, 16, -3), thigh.p(4.1, 31, -3.5), leg.p(4.5, 3, -0.5), 2.45, 2.1)
    muscle('semitend', thigh.i, pelvis.p(6, 5, -6), thigh.p(-2.2, 19, -7.1), leg.p(-4, 4, 1), 2.7, 2.4)
    muscle('semimem', thigh.i, pelvis.p(6, 5, -6), thigh.p(-3.5, 25, -5.7), leg.p(-3.6, 0.8, -2.4), 3.5, 2.45)

    // Lower leg, Achilles tendon and foot
    const heel = foot.p(0, 4, -4.6)
    for (const sign of [-1, 1]) {
      muscle(
        'gastro',
        leg.i,
        thigh.p(sign * 3, 40, -3.5),
        leg.p(sign * 2.45, 12, -5.85),
        foot.p(sign * 0.6, -4, -4),
        3.15,
        3.1,
      )
      muscle('soleus', leg.i, leg.p(sign * 3, 5, -2.6), leg.p(sign * 2.6, 19, -4.8), heel, 2.85, 2.25)
    }
    rod(leg.p(0, 24, -5.5), heel, 1.26, leg.i)
    muscle('plantaris', leg.i, thigh.p(3, 41, -2.6), leg.p(1, 6, -4), leg.p(-2, 14, -4.4), 1.3, 1.1)
    rod(leg.p(-2, 14, -4.4), heel, 0.48, leg.i)
    muscle('popliteus', leg.i, thigh.p(4, 43, -1), leg.p(0.5, 3, -4.6), leg.p(-3, 7, -2.7), 2.1, 1.4)
    for (const [id, x, z, tx, tz] of [
      ['tibA', 1.8, 4.3, -2.8, 10],
      ['tibP', -2, -3.75, -3.3, 7],
      ['fibL', 4.55, -0.4, 4, 2],
      ['fibB', 4.2, -1.2, 4, 10],
      ['fibT', 3.3, 1.6, 4, 12],
      ['edl', 3.62, 2.96, 2, 16],
      ['ehl', 0.25, 3.85, -3, 16],
      ['fhl', 1.3, -4, -3, 16],
      ['fdl', -3.1, -3.32, 1, 16],
    ] as const) {
      const high = id === 'fibT' ? 21 : id === 'fibB' ? 11 : 3
      const front = z > 0
      const ankleGuide = foot.p(front ? x * 0.55 : x * 0.66, 0, front ? 3.7 : -2.6)
      const w = id === 'tibA' || id === 'fibL' ? 1.95 : 1.4
      muscle(id, leg.i, leg.p(x * 0.9, high, z * 0.72), leg.p(x, 16 + high * 0.6, z), ankleGuide, w, w * 0.96)
      rod(ankleGuide, foot.p(tx, front ? 2.5 : 6.4, tz), 0.38, foot.i)
    }
    for (const [id, x, y] of [
      ['edb', 2, 1.5],
      ['ehb', -2, 1.4],
      ['fdb', 1, 7],
      ['fhb', -2.6, 7],
    ] as const) {
      muscle(
        id,
        foot.i,
        foot.p(y < 4 ? 3 : 0, y, 1),
        foot.p(x, y, 10),
        foot.at(x, 4.6, 15).x(toes).p(0, 0, 3.2),
        x > 0 ? 2.8 : 1.7,
        1.3,
      )
    }
  }
  // Keep the supporting foot fixed through a squat, hinge or heel raise.
  if (['squat', 'hinge', 'calf', 'tiptoe', 'jack'].includes(motion.id)) {
    const toe = frames[0][10].p(0, 4.6, 15.2)
    const translation: Vec = [0, 172.6 - toe[1], 15.2 - toe[2]]
    for (const sh of shapes) for (const ring of sh.rings) ring[0] = plus(ring[0], translation)
  }
  return shapes
}
