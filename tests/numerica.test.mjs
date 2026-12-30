import test from 'node:test'
import assert from 'node:assert/strict'
import { Graph, random, local } from '../src/numerica/core.ts'
import { math, solve } from '../src/numerica/math.ts'
import { probability } from '../src/numerica/probability.ts'
import { distributions } from '../src/numerica/distributions.ts'
import { statistics, fit } from '../src/numerica/statistics.ts'
import { numerics, orbit, orbitEnergy } from '../src/numerica/numerics.ts'
import { mechanics } from '../src/numerica/mechanics.ts'
import { fields, fluid } from '../src/numerica/fields.ts'
import { chaos } from '../src/numerica/chaos.ts'
import { bridges } from '../src/numerica/bridges.ts'
import { biology, beat } from '../src/numerica/biology.ts'

const labs = [
  ...math,
  ...probability,
  ...distributions,
  ...statistics,
  ...numerics,
  ...mechanics,
  ...fields,
  ...chaos,
  ...bridges,
  ...biology,
]
// No browser dependency. Numerical models use the same plotting calls as on the
// page, with drawing replaced by coordinate checks in this smoke test.
const check = (...args) => {
  for (const arg of args)
    if (typeof arg === 'number') assert.ok(Number.isFinite(arg), 'Non-finite canvas coordinate')
}
const ctx = new Proxy(
  { createImageData: (w, h) => ({ data: new Uint8ClampedArray(4 * w * h) }) },
  { get: (target, key) => target[key] ?? check },
)
const g = new Graph(ctx)
globalThis.document = { createElement: () => ({ getContext: () => ctx }) }
function run(id, settings = {}) {
  const lab = labs.find((item) => item.id === id)
  const draw = lab.model(
    lab.params.map((p, i) => settings[i] ?? p.value),
    random(928),
  )
  return (t, excludeTiming = false) => {
    g.reset()
    return draw(g, t)
      .filter(([name]) => !excludeTiming || name !== 'ms')
      .map((row) => row[1])
  }
}
function near(x, y, tolerance = 1e-8) {
  assert.ok(Math.abs(x - y) < tolerance, `${x} ≠ ${y}`)
}
test('catalog has distinct routes, complete translations and finite initial frames', () => {
  const ids = new Set()
  for (const item of labs) {
    assert.match(item.id, /^[a-z0-9-]+$/)
    assert.ok(!ids.has(item.id), item.id)
    ids.add(item.id)
    for (const lang of [0, 1, 2]) {
      assert.ok(local(item.name, lang).trim())
      assert.ok(item.note.split('|')[lang]?.trim(), item.id)
    }
    for (const p of item.params) {
      assert.ok(p.min <= p.value && p.value <= p.max && p.step > 0)
      for (const v of [p.value, p.max]) near((v - p.min) / p.step, Math.round((v - p.min) / p.step))
    }
    const frame = run(item.id)
    for (const t of [0, item.start, item.start + 1]) {
      for (const v of frame(t)) assert.ok(typeof v === 'number' ? Number.isFinite(v) : v.length, item.id)
    }
  }
  assert.equal(distributions.length, 18)
  for (const d of distributions) assert.equal(d.derivation.split('|').length, 3)
})
test('opening a seeded step directly reproduces the readings from playback', () => {
  for (const item of labs) {
    const next = run(item.id)
    const t = Math.min(item.steps, Math.max(3, item.start))
    for (let i = 0; i < t; i++) next(i)
    // Estimated runtimes vary even on the same machine.
    assert.deepEqual(run(item.id)(t, true), next(t, true), item.id)
  }
})
test('human biology has translated explanations and finite readings at slider limits', () => {
  assert.equal(biology.length, 12)
  for (const item of biology) {
    assert.equal(item.theory.split('|').filter(Boolean).length, 3)
    for (const bound of ['min', 'max']) {
      const frame = run(
        item.id,
        item.params.map((p) => p[bound]),
      )
      for (let t = 0; t <= item.steps; t++) {
        for (const v of frame(t)) assert.ok(typeof v === 'number' ? Number.isFinite(v) : v.length, item.id)
      }
    }
  }
})
test('circulation, oxygen uptake and ventilation obey the model equations', () => {
  near(beat(72, 70, 0).output, 5.04)
  near(beat(60, 70, 0.6).volume - beat(60, 70, 0.96).volume, 70)
  near(run('vessels', { 0: 0.5 })(12)[0], 1 / 16)
  near(run('oxygen')(52)[0], 50)
  const deep = run('lungs')(0),
    shallow = run('lungs', { 0: 20, 1: 300 })(0)
  near(deep[1], shallow[1])
  near(deep[2], 4.2)
  near(shallow[2], 3)
})
test('sensory and mechanical models have the expected timing and equilibrium', () => {
  const nerve = run('neuron')(300)
  near(nerve[0], 50)
  near(nerve[1], 50)
  near(run('reflex')(0)[3], 32)
  near(run('muscle')(0)[0], (3 * 9.81 * 0.3) / 0.04)
  near(run('vision')(120)[0], 0)
  near(run('hearing', { 0: 6 })(20)[2], 0)
  near(run('hearing', { 0: 0 })(20)[2], 100)
})
test('water and energy balances close and sleep pressure changes direction', () => {
  const [urine, filtered, returned] = run('kidneys')(240)
  near(urine + returned, filtered)
  near(urine, 1.8)
  near(run('heat-balance', { 2: 110 })(300)[0], 0)
  const sleep = run('sleep')
  assert.ok(sleep(0)[0] > sleep(84)[0])
  assert.ok(sleep(84)[0] < sleep(276)[0])
})
test('root solvers converge and flag a flat secant', () => {
  for (const method of [0, 1, 2]) {
    const result = solve(method, method === 2 ? 1 : 0, 2, 48)
    near(result.x, 1.5213797068045676, 1e-10)
  }
  assert.equal(solve(1, 0, 0, 3).failed, true)
})
test('four integration methods approximate π', () => {
  for (let i = 0; i < 4; i++)
    near(run('quadrature', { 0: i, 1: 30 })(96)[i + 4], Math.PI, i === 3 ? 0.045 : 1e-6)
})
test('probability and statistics reference values', () => {
  near(run('birthday')(1)[2], 0.5072972343)
  near(run('monty', { 2: 2 })(100)[1], 2 / 3, 0.002)
  near(run('binomial')(100)[3], 14 * 0.4)
  near(run('normal')(199)[2], 1, 0.08)
  near(run('markov')(80)[0], 0.95 / 1.75, 1e-7)
  const { a, b, r } = fit([1, 2, 3], [4, 6, 8])
  near(a, 2)
  near(b, 2)
  near(r, 1)
  near(run('inference')(399)[2], 0.95, 0.025)
})
test('circular orbit and conservative collision limits', () => {
  let y = [1, 0, 0, 1]
  for (let j = 0; j < 1000; j++) y = orbit(y, (2 * Math.PI) / 1000, 1)
  near(y[0], 1)
  near(y[1], 0)
  near(orbitEnergy(y), -0.5)
  const elastic = run('collision', { 2: 1 })
  near(elastic(0)[0], elastic(110)[0])
  near(elastic(110)[2], 0)
})
test('conservation, convergence and finite grid states', () => {
  const heat = run('diffusion')
  near(heat(80)[2], 1)
  near(run('schrodinger')(300)[0], 1, 0.01)
  const fem = run('fem')
  assert.ok(fem(30)[2] < fem(0)[2] / 50)
  const flow = fluid(0.1, 0.02, 8, 0)
  for (let i = 0; i < 100; i++) flow.step()
  assert.ok(flow.ok())
  assert.ok(flow.vx.every(Number.isFinite))
  assert.ok(flow.vy.some((x) => Math.abs(x) > 0.01))
})
