import { elements } from '../data/elements'
import { phaseAt } from '../data/element-physics'
import { abundance, environments } from '../data/abundance'
import { families, rootFor, type Family } from '../data/name-roots'
import { products } from '../data/everyday'
import { ui } from '../data/i18n'
import { $, t, lang, local, numberText, nameOf, source, theme, tools, icon, closeLabel, type MapMode } from './explorer-ui'

const stateColors = { Solid: '#83cafa', Liquid: '#6fddb0', Gas: '#ff9d67', Unknown: '#ddd9d2' }
const familyColors: Record<Family, string> = {
  greek: '#83cafa', latin: '#ffa174', places: '#74dcad', people: '#ffda54',
  sky: '#bcabff', myth: '#f6abd8', other: '#dad5c9',
}
const scale = ['#dcd8d0', '#e5f4fb', '#9cddff', '#6ee1bd', '#ffdc5d', '#ff9868']
const swatch = (color: string, label: string) => `<span><i style="background:${color}"></i>${label}</span>`
const envNames = () => [
  t('Universe', 'Universum', 'Σύμπαν'), t('Earth’s crust', 'Jordskorpan', 'Φλοιός της Γης'),
  t('Seawater', 'Havsvatten', 'Θαλασσινό νερό'), t('Human body', 'Människokroppen', 'Ανθρώπινο σώμα'),
]
function select(label: string, choices: string[], selected: number) {
  return `<select id="map-choice" aria-label="${label}">${choices.map((text, i) =>
    `<option value="${i}" ${i === selected ? 'selected' : ''}>${text}</option>`).join('')}</select>`
}

export function tableMaps(cards: HTMLButtonElement[], refresh: () => void) {
  let kelvin = 293.15
  const choices = { objects: 0, roots: 0, abundance: 0 }
  const panel = $('map-panel')
  const familyKeys = Object.keys(families) as Family[]
  const phases = Object.keys(stateColors) as (keyof typeof stateColors)[]
  const matches = new Set<number>()

  function panelBody(view: MapMode) {
    const title = local(tools[view])
    if (view === 'heat') {
      return `<div class="heat-input"><div class="temperature-reading">
        <input id="exact-k" aria-label="${title} (K)" inputmode="decimal" type="number" min="0" max="6500" step="0.01" value="${kelvin}"/> K
        <output id="temp-readout" for="thermal exact-k"></output></div>
        <input id="thermal" type="range" min="0" max="6500" step="0.01" value="${kelvin}" aria-label="${title}"/>
        <div class="heat-presets">${[0, 77, 293.15, 1000, 6500].map(k =>
          `<button type="button" data-k="${k}">${k === 293.15 ? '20 °C' : k + ' K'}</button>`).join('')}</div></div>
        <div class="map-key">${phases.map(p => swatch(stateColors[p], ui[lang()].phases[p])).join('')}</div>
        <small>${t('At 1 atm · idealized phases, excluding plasma', 'Vid 1 atm · förenklade faser utan plasma', 'Σε 1 atm · απλοποιημένες φάσεις χωρίς πλάσμα')}</small>`
    }
    if (view === 'abundance') {
      return select(title, envNames(), choices.abundance) +
        `<div class="map-key">${[t('No estimate', 'Uppgift saknas', 'Χωρίς εκτίμηση'), '&lt;1 ppb', '≥1 ppb', '≥1 ppm', '≥0.01%', '≥1%'].map((label, i) => swatch(scale[i], label)).join('')}</div>
        <small>${t('Approximate mass fractions', 'Ungefärliga massandelar', 'Εκτίμηση κατά μάζα')} · ${source('https://periodictable.com/Properties/A/' + environments[choices.abundance] + 'Abundance.html', 'PeriodicTable.com')}</small>`
    }
    if (view === 'objects') {
      const product = products[choices.objects]
      return select(title, products.map(p => local(p.name)), choices.objects) +
        `<small>${t('Example components, including alloys and compounds. Designs vary.', 'Exempel på delar, även legeringar och föreningar. Utförandet varierar.', 'Ενδεικτικά μέρη, κράματα και ενώσεις. Η σύνθεση ποικίλλει.')} ${source(...product.source)}</small>`
    }
    return select(title, [ui[lang()].showAll, ...familyKeys.map(k => local(families[k]))], choices.roots) +
      `<div class="map-key">${familyKeys.map(k => swatch(familyColors[k], local(families[k]))).join('')}</div>
      <small>${t('One root per English name · sources in More details', 'En rot per engelskt namn · källor under Mer information', 'Μία ρίζα ανά αγγλικό όνομα · πηγές στις λεπτομέρειες')}</small>`
  }

  function paint(view: MapMode) {
    matches.clear()
    let reading = ''
    if (view === 'heat') {
      const degrees = numberText(Math.round((kelvin - 273.15) * 100) / 100) + ' °C'
      reading = numberText(kelvin) + ' K · ' + degrees
      $('temp-readout').textContent = '· ' + degrees
      $('thermal').setAttribute('aria-valuetext', reading)
      panel.querySelectorAll<HTMLButtonElement>('[data-k]').forEach(btn =>
        btn.setAttribute('aria-pressed', String(Number(btn.dataset.k) === kelvin)))
    }
    cards.forEach((card, i) => {
      const { symbol, number: n, name } = elements[i]
      let color: string
      let info: string
      let included = true
      if (view === 'heat') {
        const phase = phaseAt(n, kelvin)
        color = stateColors[phase]
        info = ui[lang()].phases[phase] + ' · ' + reading
      } else if (view === 'abundance') {
        const v = abundance[symbol][choices.abundance]
        color = scale[v === null ? 0 : v >= 1 ? 5 : v >= 0.01 ? 4 : v >= 1e-4 ? 3 : v >= 1e-7 ? 2 : 1]
        const share = v === null ? t('No estimate', 'Uppgift saknas', 'Χωρίς εκτίμηση')
          : v >= 0.01 ? numberText(v) + '%' : v >= 1e-4 ? numberText(v * 1e4) + ' ppm' : numberText(v * 1e7) + ' ppb'
        info = envNames()[choices.abundance] + ' · ' + share
      } else if (view === 'roots') {
        const root = rootFor(symbol, lang())
        color = familyColors[root.family]
        included = !choices.roots || root.family === familyKeys[choices.roots - 1]
        info = (lang() === 'en' ? '' : name + ' · ') + local(families[root.family]) + ' · ' + root.text
      } else {
        const part = products[choices.objects].parts.find(([syms]) => syms.split(' ').includes(symbol))
        included = Boolean(part)
        color = 'var(--' + elements[i].category + ')'
        info = part ? local(products[choices.objects].name) + ' · ' + local(part.slice(1)) : '—'
      }
      if (included) matches.add(n)
      card.style.setProperty('--map-color', color)
      if (card.dataset.mapInfo !== info) {
        card.querySelector<HTMLElement>('.map-value')!.textContent = info
        card.dataset.mapInfo = info
      }
    })
  }
  function show(view: MapMode) {
    panel.style.setProperty('--accent', theme[view])
    panel.innerHTML = `<div class="map-heading">${icon(view)}<strong>${local(tools[view])}</strong>
      <button id="leave-map" aria-label="${closeLabel()}">×</button></div>
      <div class="map-content">${panelBody(view)}</div><div id="map-result" aria-live="polite"></div>`
    if (view === 'heat') {
      const slider = $<HTMLInputElement>('thermal')
      const exact = $<HTMLInputElement>('exact-k')
      exact.oninput = () => {
        if (!exact.value || !exact.validity.valid) return
        slider.value = exact.value
        kelvin = slider.valueAsNumber
        paint(view)
        refresh()
      }
      exact.onblur = () => { exact.value = slider.value }
      slider.oninput = () => {
        exact.value = slider.value
        kelvin = Number(slider.value)
        paint(view)
        refresh()
      }
      slider.onkeydown = event => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp'].includes(event.key)) return
        event.preventDefault()
        const direction = ['ArrowLeft', 'ArrowDown'].includes(event.key) ? -1 : 1
        slider.value = String(kelvin + direction * (event.shiftKey ? 100 : 1))
        slider.dispatchEvent(new Event('input'))
      }
      panel.querySelectorAll<HTMLButtonElement>('[data-k]').forEach(button => {
        button.onclick = () => {
          slider.value = button.dataset.k!
          slider.dispatchEvent(new Event('input'))
        }
      })
    } else {
      const choice = $<HTMLSelectElement>('map-choice')
      choice.onchange = () => {
        choices[view] = Number(choice.value)
        show(view)
        refresh()
        $('map-choice').focus({ preventScroll: true })
      }
    }
    paint(view)
  }

  function describe(card: HTMLButtonElement) {
    $('map-result').textContent = nameOf(Number(card.dataset.number)) + '  ·  ' + card.dataset.mapInfo
  }
  return { matches, show, describe, get kelvin() { return kelvin } }
}
