import { body, type Vec, scale, unit, cross, diff, plus, mix } from './muscleBody.ts'
import { type Part, type Motion, parts, anatomy, backParts } from './muscleData.ts'

type RGB = [number, number, number]
const idle: RGB = [195, 93, 105],
  short: RGB = [255, 163, 43],
  long: RGB = [48, 211, 239]
const palette = {
  base: [134, 75, 92],
  bone: [235, 214, 177],
  joint: [201, 162, 136],
  detail: [69, 49, 66],
} as const
const codes = Object.fromEntries(parts.map((id, i) => [id, i + 1]))
const steps = 12
const cos = Array.from({ length: steps }, (_, i) => Math.cos((i * Math.PI * 2) / steps))
const sin = Array.from({ length: steps }, (_, i) => Math.sin((i * Math.PI * 2) / steps))

// Small orthographic depth buffer. The hit map uses the same winning pixels
// as the color pass, including the optional transparent overlying layers.
export class AtlasView {
  private z: Float32Array
  private id: Int16Array
  private pixels: ImageData
  private width: number
  private height: number
  private ctx: CanvasRenderingContext2D
  private temp = new Float64Array(steps * 8)
  readonly canvas: HTMLCanvasElement
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.width = canvas.width
    this.height = canvas.height
    this.ctx = canvas.getContext('2d')!
    this.pixels = this.ctx.createImageData(this.width, this.height)
    this.z = new Float32Array(this.width * this.height)
    this.id = new Int16Array(this.z.length)
  }
  hit(x: number, y: number) {
    const b = this.canvas.getBoundingClientRect()
    const i = Math.round(((x - b.left) * this.width) / b.width),
      j = Math.round(((y - b.top) * this.height) / b.height)
    const range = Math.ceil((9 * this.width) / b.width)
    let nearest = Infinity,
      code = 0
    for (let dy = -range; dy <= range; dy++)
      for (let dx = -range; dx <= range; dx++) {
        const d = dx * dx + dy * dy
        const n = this.id[i + dx + (j + dy) * this.width]
        if (n && d < nearest) {
          code = n
          nearest = d
        }
      }
    if (code !== 0) return { part: parts[Math.abs(code) - 1], side: Math.sign(code) }
  }
  // Barycentric rasterization with interpolated depth and lighting.
  private triangle(a: number, b: number, c: number, color: RGB, id: number) {
    const p = this.temp,
      w = this.width
    const x = p[a],
      y = p[a + 1],
      bx = p[b] - x,
      by = p[b + 1] - y,
      cx = p[c] - x,
      cy = p[c + 1] - y
    const det = bx * cy - cx * by
    if (Math.abs(det) < 0.01) return
    const x0 = Math.max(0, Math.ceil(x + Math.min(0, bx, cx)))
    const x1 = Math.min(w - 1, Math.floor(x + Math.max(0, bx, cx)))
    const y0 = Math.max(0, Math.ceil(y + Math.min(0, by, cy)))
    const y1 = Math.min(this.height - 1, Math.floor(y + Math.max(0, by, cy)))
    if (x1 < x0 || y1 < y0) return
    const z = p[a + 2],
      zB = p[b + 2] - z,
      zC = p[c + 2] - z,
      l = p[a + 3],
      lB = p[b + 3] - l,
      lC = p[c + 3] - l
    const du = cy / det,
      dv = -by / det
    const data = this.pixels.data
    for (let j = y0; j <= y1; j++) {
      let u = (x0 - x) * du - ((j - y) * cx) / det,
        v = (x0 - x) * dv + ((j - y) * bx) / det
      let n = j * w + x0
      for (let i = x0; i <= x1; i++, n++, u += du, v += dv) {
        if (u < -0.00001 || v < -0.00001 || u + v > 1.00001) continue
        const depth = z + u * zB + v * zC
        if (depth < this.z[n]) continue
        this.z[n] = depth
        this.id[n] = id
        const light = l + u * lB + v * lC
        const k = n * 4
        data[k] = color[0] * light
        data[k + 1] = color[1] * light
        data[k + 2] = color[2] * light
        data[k + 3] = 255
      }
    }
  }
  private framing?: { motion: Motion; angle: number; target: string; origin: Vec; mag: number }
  draw(m: Motion, t: number, angle: number, selected: Part, side: number, zoom: number, solo: boolean) {
    const shapes = body(m, t)
    const focus = shapes.filter((sh) => sh.kind === selected && sh.side === side)
    const w = this.width,
      h = this.height
    const yaw = (angle * Math.PI) / 180,
      ca = Math.cos(yaw),
      sa = Math.sin(yaw)
    const pitch = zoom > 1 && anatomy[selected].area === 10 ? 0.46 : 0.065
    const cp = Math.cos(pitch),
      sp = Math.sin(pitch)
    const view = ([x, y, z]: Vec): Vec => [
      x * ca - z * sa,
      y * cp + (x * sa + z * ca) * sp,
      (x * sa + z * ca) * cp - y * sp,
    ]
    const points = focus.flatMap((sh) => sh.rings.map(([v]) => v))
    const center = scale(points.reduce(plus, [0, 0, 0] as Vec), 1 / points.length)
    // Keep both sides of the back in view at a constant scale. Following the
    // changing length of a single muscle can visually cancel its shortening.
    const fixed = zoom === 1 || backParts.has(selected)
    const target = zoom === 1 ? 'body' : zoom === 2 ? 'torso' : selected + side
    if (
      fixed &&
      (this.framing?.motion !== m || this.framing.angle !== angle || this.framing.target !== target)
    ) {
      let left = Infinity,
        right = -Infinity,
        top = Infinity,
        bottom = -Infinity
      const samples = m.id === 'triceps-pair' ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.5, 1]
      for (const phase of samples)
        for (const shape of body(m, phase)) {
          if (zoom === 1 && codes[shape.kind]) continue
          if (zoom === 2 && !backParts.has(shape.kind as Part)) continue
          if (zoom === 3 && (shape.kind !== selected || shape.side !== side)) continue
          for (const [p, a, b] of shape.rings) {
            const [x, y] = view(p),
              r = Math.max(a, b)
            left = Math.min(left, x - r)
            right = Math.max(right, x + r)
            top = Math.min(top, y - r)
            bottom = Math.max(bottom, y + r)
          }
        }
      this.framing = {
        motion: m,
        angle,
        target,
        origin: [(left + right) / 2, (top + bottom) / 2, 0],
        mag: Math.min(h / (bottom - top + 14), w / (right - left + 14)),
      }
    }
    const length = Math.max(...points.map((v) => Math.hypot(...diff(v, center)))) * 2
    const close = Math.min(h, w) / Math.max(34, length * 1.72)
    const mag = fixed ? this.framing!.mag : close * (zoom === 2 ? 1 : 1.55)
    const origin = fixed ? this.framing!.origin : view(center)
    const project = (v: Vec): Vec => {
      const a = view(v)
      return [(a[0] - origin[0]) * mag + w * 0.5, (a[1] - origin[1]) * mag + h * 0.49, a[2]]
    }
    const picked = anatomy[selected]
    const through = solo || picked.deep
    this.z.fill(-Infinity)
    this.id.fill(0)
    this.pixels.data.fill(0)
    for (const sh of shapes) {
      // At close range most of the mesh lies entirely outside the viewport.
      if (zoom !== 1) {
        let left = true,
          right = true,
          above = true,
          below = true
        for (const [p, a, b] of sh.rings) {
          const [x, y] = project(p),
            r = mag * Math.max(a, b)
          left &&= x + r < 0
          right &&= x - r > w
          above &&= y + r < 0
          below &&= y - r > h
          if (!(left || right || above || below)) break
        }
        if (left || right || above || below) continue
      }
      const special = sh.kind === selected && sh.side === side
      const code = (codes[sh.kind] ?? 0) * sh.side
      const isMuscle = code !== 0
      const strength = Math.abs(sh.short)
      const target = sh.short > 0 ? short : long
      let color: RGB = isMuscle
        ? mix(idle, target, Math.min(1, strength * 2.7))
        : [...palette[sh.kind as keyof typeof palette]]
      if (solo && !special) color = isMuscle ? [77, 87, 113] : [113, 116, 137]
      if (special) color = mix(color, [255, 255, 255], 0.18)
      const front = special && through ? 500 : 0
      const nodes = sh.rings
      let last: Vec | undefined
      for (let i = 0; i < nodes.length; i++) {
        const [o, rx, rz] = nodes[i]
        const prev = nodes[Math.max(0, i - 1)],
          next = nodes[Math.min(nodes.length - 1, i + 1)]
        const delta = diff(next[0], prev[0])
        const tangent = unit(delta)
        let normal = cross(tangent, last ?? sh.axis)
        if (Math.hypot(...normal) < 0.001)
          normal = cross(tangent, Math.abs(tangent[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0])
        const v = unit(normal),
          u = unit(cross(v, tangent))
        last = u
        const slope = (prev[1] + prev[2] - next[1] - next[2]) / (2 * Math.max(0.1, Math.hypot(...delta)))
        const a = (i % 2) * steps * 4,
          b = (1 - (i % 2)) * steps * 4
        const U = view(u),
          V = view(v),
          T = view(tangent),
          O = project(o)
        const light = (v: Vec) => -0.32 * v[0] - 0.37 * v[1] + 0.82 * v[2]
        const lu = light(U),
          lv = light(V),
          lt = light(T)
        for (let j = 0; j < steps; j++) {
          const k = a + j * 4,
            dx = rx * cos[j],
            dz = rz * sin[j]
          this.temp[k] = O[0] + mag * (U[0] * dx + V[0] * dz)
          this.temp[k + 1] = O[1] + mag * (U[1] * dx + V[1] * dz)
          this.temp[k + 2] = O[2] + U[2] * dx + V[2] * dz + front
          const lum = (lu * cos[j] + lv * sin[j] + lt * slope) / Math.sqrt(1 + slope * slope)
          this.temp[k + 3] = 0.55 + 0.58 * Math.max(-0.31, lum) + (isMuscle && j % 2 ? 0.055 : 0)
        }
        if (!i) continue
        const cap = isMuscle && (i === 1 || i === nodes.length - 1)
        const paint = cap && (!solo || special) ? mix(color, [243, 214, 173], 0.65) : color
        for (let j = 0; j < steps; j++) {
          const r = j * 4,
            l = ((j + 1) % steps) * 4
          this.triangle(b + r, b + l, a + r, paint, code)
          this.triangle(a + r, b + l, a + l, paint, code)
        }
      }
    }
    const bytes = this.pixels.data,
      chosen = codes[selected] * side
    // Outline muscle boundaries. A gold edge keeps the picked part visible
    // even when it changes color or passes behind another muscle.
    for (let n = w + 1; n < this.id.length - w - 1; n++) {
      const k = n * 4
      if (!bytes[k + 3]) continue
      const id = this.id[n]
      if (id !== this.id[n - 1] || id !== this.id[n + 1] || id !== this.id[n - w] || id !== this.id[n + w]) {
        if (id === chosen) {
          bytes[k] = 255
          bytes[k + 1] = 241
          bytes[k + 2] = 153
        } else {
          bytes[k] *= 0.66
          bytes[k + 1] *= 0.66
          bytes[k + 2] *= 0.74
        }
      }
    }
    this.ctx.putImageData(this.pixels, 0, 0)
    // Place the pointer on a visible pixel of the chosen muscle.
    const [x, y] = project(center)
    let distance = Infinity,
      ix = 0,
      iy = 0
    for (let i = 0; i < this.id.length; i++)
      if (this.id[i] === chosen) {
        const a = i % w,
          b = (i / w) | 0
        const d = (x - a) ** 2 + (y - b) ** 2
        if (d < distance) {
          ix = a
          iy = b
          distance = d
        }
      }
    if (distance === Infinity) return false
    const ctx = this.ctx
    ctx.beginPath()
    ctx.arc(ix, iy, Math.max(5, w / 94), 0, Math.PI * 2)
    ctx.strokeStyle = '#141527'
    ctx.lineWidth = 5
    ctx.stroke()
    ctx.strokeStyle = '#fff4ae'
    ctx.lineWidth = 2.7
    ctx.stroke()
    return true
  }
}
