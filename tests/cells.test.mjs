import test from 'node:test'
import assert from 'node:assert/strict'
import { allPoints, cellScenes, getPoint, getScene, journey, sources } from '../src/numerica/cellData.ts'
import { cellPicture, proteinFrame } from '../src/numerica/cellArt.ts'

function translated(text) {
  const values = text.split('|')
  assert.equal(values.length, 3, text)
  assert.ok(
    values.every((x) => x.trim()),
    text,
  )
}
test('all cell topics have illustrations, translations, active markers and working cross-links', () => {
  assert.equal(cellScenes.length, 8)
  const ids = new Set(allPoints.map((p) => p.id))
  assert.equal(ids.size, 54)
  assert.equal(ids.size, allPoints.length)
  for (const scene of cellScenes) {
    translated(scene.name)
    translated(scene.note)
    assert.match(sources[scene.id], /^https:/)
    const drawing = cellPicture(scene.id)
    assert.doesNotMatch(drawing, /NaN|undefined|Infinity/)
    const objects = new Set([...drawing.matchAll(/data-object="([^"]+)"/g)].map((m) => m[1]))
    assert.deepEqual(objects, new Set(scene.points.map((p) => p.id)))
    assert.ok(scene.points.length >= 3)
    for (const p of scene.points) {
      assert.equal(getScene(p), scene)
      assert.equal(getPoint(p.id), p)
      if (!['DNA', 'RNA', 'ATP'].includes(p.name)) translated(p.name)
      translated(p.structure)
      translated(p.job)
      assert.ok(p.x > 28 && p.x < 592 && p.y > 28 && p.y < 432, p.id)
      for (const other of scene.points)
        if (other !== p) assert.ok(Math.hypot(p.x - other.x, p.y - other.y) > 65, p.id)
      for (const link of p.links) assert.ok(ids.has(link) && link !== p.id, link)
    }
  }
  assert.equal(getPoint('__proto__').id, 'cell')
})
test('the six phases animate and reference real entries and sources', () => {
  assert.equal(journey.length, 6)
  for (const [step, slide] of journey.entries()) {
    translated(slide.name)
    translated(slide.text)
    assert.match(sources[slide.source], /^https:/)
    for (const id of slide.parts) assert.equal(getPoint(id).id, id)
    const frames = [0, 0.25, 0.5, 0.75, 1].map((t) => proteinFrame(step, t))
    assert.equal(new Set(frames).size, 5, slide.name)
    for (const frame of frames) assert.doesNotMatch(frame, /undefined|NaN|Infinity/)
  }
})
