import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { elements } from '../src/data/elements.ts'
import { phaseAt } from '../src/data/element-physics.ts'
import { transitions, pathFrom } from '../src/data/decay.ts'
import { samples } from '../src/data/samples.ts'
import { products } from '../src/data/everyday.ts'
import { abundance, environments } from '../src/data/abundance.ts'
import { rootFor, families } from '../src/data/name-roots.ts'

test('1 atm states agree with the table and account for sublimation and missing measurements', () => {
  for (const el of elements) assert.equal(phaseAt(el.number, 293.15), el.phase, el.symbol)
  assert.equal(phaseAt(2, 0), 'Liquid')
  assert.equal(phaseAt(2, 4.22), 'Gas')
  assert.equal(phaseAt(6, 3914), 'Solid')
  assert.equal(phaseAt(6, 3915), 'Gas')
  assert.equal(phaseAt(33, 887), 'Gas')
  assert.equal(phaseAt(74, 3695), 'Liquid')
  assert.equal(phaseAt(74, 5828), 'Gas')
  assert.equal(phaseAt(91, 5000), 'Unknown')
  assert.equal(phaseAt(118, 0), 'Unknown')
})

test('each element has a name root and four mass fractions or explicit gaps', () => {
  for (const { symbol } of elements) {
    for (const lang of ['en', 'sv', 'el']) {
      const root = rootFor(symbol, lang)
      assert.ok(root.family in families && root.text.trim())
    }
    assert.equal(abundance[symbol].length, environments.length)
    for (const amount of abundance[symbol]) assert.ok(amount === null || (amount > 0 && amount <= 100))
  }
  for (const i of environments.keys()) {
    const total = Object.values(abundance).reduce((sum, values) => sum + (values[i] ?? 0), 0)
    assert.ok(Math.abs(total - 100) < 1)
  }
})

test('each highlighted component and every credited photo resolves to a real element', () => {
  const symbols = new Set(elements.map(el => el.symbol))
  for (const { parts } of products) {
    const seen = new Set()
    for (const [group, ...labels] of parts) {
      assert.equal(labels.length, 3)
      for (const symbol of group.split(' ')) {
        assert.ok(symbols.has(symbol) && !seen.has(symbol), symbol)
        seen.add(symbol)
      }
    }
  }
  for (const [symbol, [credit, url, license]] of Object.entries(samples)) {
    assert.ok(symbols.has(symbol) && credit && url.startsWith('https://') && license)
    const file = readFileSync(new URL('../public/samples/' + symbol + '.webp', import.meta.url))
    assert.equal(file.toString('ascii', 8, 12), 'WEBP')
  }
})

test('every modeled alpha and beta-minus transition conserves charge and mass number', () => {
  function parse(id) {
    const [symbol, mass] = id.split('-')
    return [elements.find(el => el.symbol === symbol).number, parseInt(mass)]
  }
  const endStates = new Set(['Pb-206', 'Pb-207', 'Pb-208', 'He-3', 'N-14', 'S-32', 'Cl-35', 'Ni-60', 'Xe-131', 'Zr-90'])
  for (const [parent, [halfLife, unit, child]] of Object.entries(transitions)) {
    assert.ok(halfLife > 0 && unit)
    const [z, a] = parse(parent)
    const [nextZ, nextA] = parse(child)
    assert.deepEqual([nextZ, nextA], nextZ < z ? [z - 2, a - 4] : [z + 1, a])
    assert.ok(endStates.has(pathFrom(parent).at(-1)))
  }
  assert.equal(pathFrom('U-238').at(-1), 'Pb-206')
  assert.equal(pathFrom('U-235').at(-1), 'Pb-207')
  assert.equal(pathFrom('Th-232').at(-1), 'Pb-208')
})
