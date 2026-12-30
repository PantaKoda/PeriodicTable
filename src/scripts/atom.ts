import { elementPhysicsByNumber } from '../data/element-physics'
import { populations } from './electron-shells'
import { $, t, picker, nameOf } from './explorer-ui'

type Point = [number, number, number]
type Face = { points: Point[], sign: number, normal: Point }
const tau = Math.PI * 2
function rotate([x, y, z]: Point, a: number, b: number): Point {
  const d = z * Math.cos(a) - x * Math.sin(a)
  return [x * Math.cos(a) + z * Math.sin(a), y * Math.cos(b) - d * Math.sin(b), d * Math.cos(b) + y * Math.sin(b)]
}
function normal(p: Point, q: Point, r: Point): Point {
  const [a, b, c] = q.map((v, i) => v - p[i])
  const [d, e, f] = r.map((v, i) => v - p[i])
  const u = b*f - c*e, v = c*d - a*f, w = a*e - b*d
  const length = Math.hypot(u, v, w) || 1
  return [u / length, v / length, w / length]
}

// Polar plots of real spherical harmonics. Radius shows angular amplitude
// normalized within each example. The two colors encode opposite signs.
function orbitalMesh(l: number) {
  const faces: Face[] = []
  function sample(i: number, j: number) {
    const theta = i * tau / 64, phi = j * Math.PI / 32
    const x = Math.sin(phi) * Math.cos(theta), y = Math.cos(phi), z = Math.sin(phi) * Math.sin(theta)
    const amplitude = [0.78, y, 2*x*z, Math.sqrt(27)*x*y*z][l]
    const radius = Math.abs(amplitude) * 114
    return { point: [x * radius, y * radius, z * radius] as Point, amplitude }
  }
  for (let i = 0; i < 64; i++) {
    for (let j = 0; j < 32; j++) {
      const corners = [sample(i,j), sample(i+1,j), sample(i+1,j+1), sample(i,j+1)]
      const points = corners.map(c => c.point)
      const mid = sample(i+0.5,j+0.5)
      const n = normal(mid.point, sample(i+0.55,j+0.5).point, sample(i+0.5,j+0.55).point)
      faces.push({ points, normal: n, sign: Math.sign(mid.amplitude) })
    }
  }
  return faces
}

export function atomViewer(body: HTMLElement, n: number) {
  const shellLabel = t('Shells', 'Skal', 'Στιβάδες')
  const orbitalLabel = t('Orbital shapes', 'Orbitalformer', 'Σχήματα τροχιακών')
  const instructions = t('Drag or use arrow keys to rotate', 'Dra eller rotera med piltangenterna', 'Σύρετε ή πατήστε τα βέλη για περιστροφή')
  body.innerHTML = `${picker(n)}
    <div id="atom-scene"><canvas width="840" height="540" tabindex="0"></canvas>
      <button id="rotate-atom">↻</button><span>${instructions}</span></div>
    <div class="atom-tabs"><button id="shell-mode">${shellLabel}</button><button id="orbital-mode">${orbitalLabel}</button></div>
    <div id="atom-choices"></div><small id="atom-caption"></small>`
  const canvas = body.querySelector('canvas')!
  const ctx = canvas.getContext('2d')!
  ctx.setTransform(2, 0, 0, 2, 420, 270)
  let a = 0.62, b = 0.51, mode = -1, selected = -1
  let mesh: Face[] = []
  let shells = populations(n)
  let rotating = !matchMedia('(prefers-reduced-motion: reduce)').matches
  let frame = 0
  let pointer: { x: number, y: number } | null = null

  function ball(x: number, y: number, r: number, color: string) {
    const fill = ctx.createRadialGradient(x-r*0.34, y-r*0.4, r*0.04, x, y, r)
    fill.addColorStop(0, 'white')
    fill.addColorStop(0.35, color)
    fill.addColorStop(1, '#222042')
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.arc(x, y, r, 0, tau)
    ctx.fill()
  }
  function drawShells() {
    const dots: { p: Point, bright: boolean }[] = []
    shells.forEach((count, i) => {
      const radius = 20 + 96 * (i + 1) / shells.length
      const bright = selected === -1 || selected === i
      const orbit = (angle: number): Point => {
        const x = radius * Math.cos(angle), y = radius * Math.sin(angle)
        return rotate(rotate([x, y, 0], i * 0.72, i * 0.5), a, b)
      }
      ctx.strokeStyle = bright ? 'rgba(174,227,255,.77)' : 'rgba(174,227,255,.15)'
      ctx.lineWidth = i === selected ? 2 : 1
      ctx.beginPath()
      for (let k = 0; k <= 96; k++) {
        const [x,y] = orbit(tau*k/96)
        ctx.lineTo(x, y)
      }
      ctx.stroke()
      for (let k = 0; k < count; k++) dots.push({ p: orbit(i*0.4 + tau*k/count), bright })
    })
    dots.push({ p: [0,0,0], bright: true })
    for (const { p: [x,y,z], bright } of dots.sort((l,r) => l.p[2] - r.p[2])) {
      ctx.globalAlpha = bright ? 1 : 0.2
      if (x === 0 && y === 0 && z === 0) ball(0, 0, 17, '#ffb72e')
      else ball(x, y, 4.9 + z/70, selected === -1 ? '#52dcfa' : '#9dfaa3')
    }
    ctx.globalAlpha = 1
  }
  function drawOrbital() {
    const visible = []
    for (const {points, normal, sign} of mesh) {
      const [x,y,z] = rotate(normal, a, b)
      if (z <= 0) continue
      const light = Math.max(0, -0.4*x - 0.55*y + 0.72*z)
      const projected = points.map(p => rotate(p, a, b))
      const depth = projected.reduce((sum,p) => sum + p[2], 0)
      visible.push({ projected, depth, color: `hsl(${sign > 0 ? 188 : 19} 91% ${33 + light * 42 + (1-z)**4*21}%)` })
    }
    ctx.lineWidth = 0.8
    for (const { projected, color } of visible.sort((l,r) => l.depth - r.depth)) {
      ctx.beginPath()
      projected.forEach(([x,y]) => ctx.lineTo(x,y))
      ctx.closePath()
      ctx.fillStyle = ctx.strokeStyle = color
      ctx.fill()
      ctx.stroke()
    }
  }
  function draw() {
    ctx.clearRect(-210, -135, 420, 270)
    if (mode === -1) drawShells()
    else drawOrbital()
  }
  let last = 0
  function tick(time: number) {
    if (time - last >= 32) {
      a += Math.min(60, time - last) * 0.00042
      last = time
      draw()
    }
    frame = requestAnimationFrame(tick)
  }
  function spin(value: boolean) {
    cancelAnimationFrame(frame)
    rotating = value
    const button = $('rotate-atom')
    button.setAttribute('aria-label', t('Auto rotate', 'Rotera automatiskt', 'Αυτόματη περιστροφή'))
    button.setAttribute('aria-pressed', String(value))
    if (rotating) frame = requestAnimationFrame(tick)
  }
  function update() {
    const orbitals = mode !== -1
    $('shell-mode').setAttribute('aria-pressed', String(!orbitals))
    $('orbital-mode').setAttribute('aria-pressed', String(orbitals))
    const choices = orbitals ? ['s', 'py', 'dxz', 'fxyz'] : [t('All', 'Alla', 'Όλες'), ...shells.map((v, i) => 'KLMNOPQ'[i] + ' · ' + v)]
    $('atom-choices').innerHTML = choices.map((v,i) =>
      `<button aria-pressed="${i === (orbitals ? mode : selected + 1)}">${orbitals && i ? v[0] + '<sub>' + v.slice(1) + '</sub>' : v}</button>`).join('')
    $('atom-choices').querySelectorAll('button').forEach((btn, i) => {
      btn.onclick = () => {
        if (orbitals) mode = i
        else selected = i - 1
        update()
        $('atom-choices').querySelectorAll('button')[i].focus({ preventScroll: true })
      }
    })
    if (orbitals) mesh = orbitalMesh(mode)
    const config = elementPhysicsByNumber[n].electronConfig
    $('atom-caption').textContent = config + ' · ' + (orbitals
      ? t('Reference shapes for any atom, including unoccupied orbitals. Radius shows angular amplitude and color shows its sign.',
        'Exempel för alla atomer, även tomma orbitaler. Radien visar vinkelamplitud och färgen dess tecken.',
        'Ενδεικτικά σχήματα για κάθε άτομο, ακόμη και για κενά τροχιακά. Η ακτίνα δείχνει το γωνιακό πλάτος και το χρώμα το πρόσημο.')
      : t('Dots count electrons per shell. Rings are schematic and sizes are exaggerated.',
        'Punkterna visar elektroner per skal. Ringarna är schematiska och storlekarna överdrivna.',
        'Οι κουκκίδες δείχνουν ηλεκτρόνια ανά στιβάδα. Οι δακτύλιοι είναι σχηματικοί και τα μεγέθη μεγεθυμένα.'))
    canvas.setAttribute('aria-label', nameOf(n) + ' · ' + (orbitals ? choices[mode] : shells.join(', ')) + '. ' + instructions)
    draw()
  }
  $('shell-mode').onclick = () => { mode = -1; update() }
  $('orbital-mode').onclick = () => { mode = 1; update() }
  $('rotate-atom').onclick = () => spin(!rotating)
  const field = $<HTMLSelectElement>('tool-element')
  field.onchange = () => {
    n = Number(field.value)
    shells = populations(n)
    selected = mode = -1
    update()
  }
  canvas.onpointerdown = e => {
    spin(false)
    canvas.setPointerCapture(e.pointerId)
    pointer = { x: e.clientX, y: e.clientY }
  }
  canvas.onpointermove = e => {
    if (!pointer) return
    a += (e.clientX - pointer.x) * 0.013
    b -= (e.clientY - pointer.y) * 0.013
    pointer = { x: e.clientX, y: e.clientY }
    draw()
  }
  canvas.onlostpointercapture = () => { pointer = null }
  canvas.onkeydown = e => {
    if (!e.key.startsWith('Arrow')) return
    spin(false)
    e.preventDefault()
    if (e.key === 'ArrowUp') b += 0.18
    if (e.key === 'ArrowDown') b -= 0.18
    if (e.key === 'ArrowLeft') a -= 0.18
    if (e.key === 'ArrowRight') a += 0.18
    draw()
  }
  update()
  spin(rotating)
  return () => cancelAnimationFrame(frame)
}
