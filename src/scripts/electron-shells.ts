import { elementPhysicsByNumber } from '../data/element-physics'
import { elements } from '../data/elements'

// Expand the noble-gas core, then sum the occupied subshells by principal quantum number.
export function populations(number: number): number[] {
  const config = elementPhysicsByNumber[number].electronConfig.normalize('NFKC')
  const core = config.match(/^\[(\w+)\]/)
  const shells = core ? populations(elements.find((element) => element.symbol === core[1])!.number) : []
  for (const [, level, count] of config.matchAll(/(\d)[spdf](\d+)/g)) {
    const index = Number(level) - 1
    shells[index] = (shells[index] ?? 0) + Number(count)
  }
  return shells
}

export function drawShells(number: number) {
  const rings = document.querySelector<SVGGElement>('#shell-rings')!
  const shells = populations(number)
  rings.replaceChildren()
  shells.forEach((count, index) => {
    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    ring.setAttribute('cx', '50')
    ring.setAttribute('cy', '50')
    ring.setAttribute('r', String(12 + 30 * (index + 1) / shells.length))
    ring.setAttribute('stroke-width', shells.length > 4 ? '0.85' : '1.6')

    // One round dot per electron, evenly spaced along the ring.
    const electrons = ring.cloneNode() as SVGCircleElement
    electrons.setAttribute('pathLength', String(count))
    electrons.setAttribute('stroke-dasharray', '0 1')
    electrons.setAttribute('stroke-linecap', 'round')
    electrons.setAttribute('stroke-width', String(Math.min(9, 23 / shells.length)))
    electrons.setAttribute('transform', `rotate(${index * 47 - 67} 50 50)`)
    rings.append(ring, electrons)
  })
}
