import test from 'node:test'
import assert from 'node:assert/strict'
import {
  anatomy,
  areas,
  backRegion,
  backParts,
  change,
  motions,
  parts,
  poseAt,
  adjust,
  withAngles,
  joints,
} from '../src/numerica/muscleData.ts'
import { body, diff } from '../src/numerica/muscleBody.ts'
import { AtlasView } from '../src/numerica/muscleView.ts'

const get = (id) => motions.find((m) => m.id === id)
test('every selectable muscle has geometry, a modeled action and at least one motion', () => {
  assert.equal(parts.length, 103)
  assert.equal(new Set(motions.map((m) => m.id)).size, 71)
  assert.equal(motions.length, 71)
  const neutral = body(get('curl'), 0)
  for (const p of parts) {
    assert.ok(areas[anatomy[p].area])
    assert.ok(
      motions.some((m) => Math.abs(change(m, p)) > 0.025),
      p,
    )
    for (const s of [-1, 1])
      assert.ok(
        neutral.some((sh) => sh.kind === p && sh.side === s),
        p,
      )
    for (const key of Object.keys(anatomy[p].actions)) assert.ok(key in joints)
  }
  for (const m of motions) {
    assert.equal(m.name.split('|').length, 3)
    assert.ok(Math.abs(change(m, m.main)) > 0.025, m.id)
    for (const t of [0, 0.5, 1]) {
      const shapes = body(m, t)
      for (const sh of shapes) {
        assert.ok(Math.abs(sh.short) <= 1)
        assert.ok(
          sh.rings.every(
            ([pt, x, y]) => pt.every(Number.isFinite) && Number.isFinite(x + y) && x > 0 && y > 0,
          ),
          m.id,
        )
      }
    }
  }
})
test('every back muscle has a rear demonstration that changes the length of its 3D fibers', () => {
  const demos = motions.filter((m) => m.region === backRegion)
  assert.equal(demos.length, 12)
  assert.deepEqual(new Set(demos.map((m) => m.main)), backParts)
  for (const m of demos) {
    assert.ok(m.view >= 120 && m.view <= 240, m.id)
    for (const side of [1, -1]) {
      const length = (t) =>
        body(m, t)
          .filter((sh) => sh.side === side && sh.kind === m.main)
          .flatMap(({ rings }) => rings.slice(1).map(([v], i) => Math.hypot(...diff(v, rings[i][0]))))
          .reduce((sum, distance) => sum + distance, 0)
      const start = length(0)
      const end = length(1)
      assert.ok(Math.abs(start - end) > 0.01 * start, m.id)
      assert.equal(Math.sign(start - end), Math.sign(change(m, m.main, side)), m.id)
    }
  }
  const bend = get('back-side')
  assert.ok(change(bend, 'ql', 1) > 0 && change(bend, 'ql', -1) < 0)
  for (const part of backParts) assert.equal(change(get('curl'), part), 0)
})
test('opposing muscle groups and side-specific movements have the expected signs', () => {
  const pair = (id, short, long) => {
    assert.ok(change(get(id), short) > 0, short)
    assert.ok(change(get(id), long) < 0, long)
  }
  pair('curl', 'biceps', 'triceps')
  pair('straighten', 'triceps', 'brachialis')
  pair('knee', 'semitend', 'vastMed')
  pair('kick', 'rectus', 'bicepsF')
  pair('ankle', 'tibA', 'gastro')
  pair('point', 'soleus', 'tibA')
  pair('lateral', 'deltM', 'lats')
  pair('pronate', 'pronator', 'supinator')
  pair('fist', 'fds', 'ed')
  assert.ok(change(get('turn'), 'scm', 1) < 0 && change(get('turn'), 'scm', -1) > 0)
  assert.equal(change(get('hip-up'), 'psoas', -1), 0)
  assert.deepEqual(poseAt(get('march'), 1, -1), {})
})
test('two-joint comparisons respond to both angles without mutating presets', () => {
  const raise = get('hamstrings')
  const a = withAngles(raise, '70,0'),
    b = withAngles(raise, '70,90')
  assert.ok(change(a, 'semitend') < change(b, 'semitend'))
  assert.equal(change(a, 'psoas'), change(b, 'psoas'))
  const calf = get('calf-pair')
  const straight = withAngles(calf, '16,0'),
    bent = withAngles(calf, '16,55')
  assert.ok(change(straight, 'gastro') < change(bent, 'gastro'))
  assert.equal(change(straight, 'soleus'), change(bent, 'soleus'))
  assert.deepEqual(raise.to, { hip: 77, knee: 10 })
  assert.deepEqual(withAngles(raise, '900,NaN').to, raise.to)
  assert.equal(poseAt(a, 0.5, 1).hip, 35)
  for (const [id, controls] of Object.entries(adjust)) {
    for (const field of ['min', 'max']) {
      const m = withAngles(get(id), controls.map((a) => a[field]).join(','))
      for (const c of controls) assert.equal(m.to[c.axis], c[field])
    }
  }
})
test('squat and hinge keep the supporting foot fixed', () => {
  for (const id of ['squat', 'hinge', 'calf']) {
    const feet = (t) =>
      body(get(id), t)
        .filter((sh) => sh.kind === 'bone')
        .at(-1).rings[0][0]
    for (const t of [0.2, 0.55, 0.85, 1]) assert.ok(Math.hypot(...diff(feet(t), feet(0))) < 1e-8)
  }
})
test('the software renderer exposes a pickable muscle on both sides and through overlying tissue', () => {
  let pin
  const noop = () => {}
  const ctx = {
    createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    putImageData: noop,
    beginPath: noop,
    stroke: noop,
    arc: (x, y) => {
      pin = [x, y]
    },
  }
  const view = new AtlasView({
    width: 284,
    height: 330,
    getContext: () => ctx,
    getBoundingClientRect: () => ({ width: 284, height: 330, left: 0, top: 0 }),
  })
  for (const m of motions) {
    assert.ok(view.draw(m, 0.72, m.view, m.main, 1, 1, false), m.id)
    assert.equal(view.hit(...pin)?.part, m.main, m.id)
    if (m.region === backRegion) {
      for (const t of [0, 0.5, 1]) {
        assert.ok(view.draw(m, t, m.view, m.main, 1, 2, false), m.id)
        assert.equal(view.hit(...pin)?.part, m.main, m.id)
      }
    }
  }
  for (const part of parts) {
    const m = motions.find((m) => Math.abs(change(m, part)) > 0.025)
    const side = m.unilateral ? 1 : -1
    assert.ok(view.draw(m, 0.45, anatomy[part].view * side, part, side, 2, true), part)
    assert.deepEqual(view.hit(...pin), { part, side })
  }
})
