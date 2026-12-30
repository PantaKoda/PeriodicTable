import { elements } from '../data/elements'
import { elementPhysicsByNumber as physics } from '../data/element-physics'
import { historyBySymbol } from '../data/element-history'
import { getElementFact, ui } from '../data/i18n'
import { samples } from '../data/samples'
import { transitions } from '../data/decay'
import { families, rootFor } from '../data/name-roots'
import { atomViewer } from './atom'
import { compare } from './compare'
import { decayPlayer } from './decay-player'
import { quiz } from './quiz'
import { $, t, tools, local, lang, nameOf, numberText, picker, icon, source, theme, maps,
  exploreLabel, closeLabel, type Tool, type MapMode } from './explorer-ui'

const pictured = elements.filter(el => samples[el.symbol])
function today() {
  const d = new Date()
  const day = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000
  return pictured[(day * 37) % pictured.length]
}

function photo(n: number) {
  const { symbol } = elements[n - 1]
  const [credit, url, license] = samples[symbol]
  const [, kind, version] = license.split(' ')
  const licenseLink = license.startsWith('CC')
    ? source('https://creativecommons.org/licenses/' + kind.toLowerCase() + '/' + version + '/', license)
    : license
  const notes: Record<string, string> = {
    Pm: t('Promethium-147 in solution', 'Prometium-147 i lösning', 'Διάλυμα προμηθίου-147'),
    Fe: t('Iron meteorite fragments', 'Fragment av järnmeteorit', 'Τμήματα σιδηρομετεωρίτη'),
    Tc: t('Technetium on gold foil', 'Teknetium på guldfolie', 'Τεχνήτιο σε φύλλο χρυσού'),
    Ac: t('Actinium-225 vial', 'Flaska med aktinium-225', 'Φιαλίδιο ακτινίου-225'),
    Ra: t('Radium on copper foil', 'Radium på kopparfolie', 'Ράδιο σε φύλλο χαλκού'),
    Bk: t('Berkelium in solution', 'Berkelium i lösning', 'Διάλυμα μπερκελίου'),
    O: t('Liquid oxygen', 'Flytande syre', 'Υγρό οξυγόνο'),
    F: t('Liquid fluorine', 'Flytande fluor', 'Υγρό φθόριο'),
  }
  const caption = notes[symbol] ?? (['H','He','N','Ne','Ar','Kr','Xe'].includes(symbol)
    ? nameOf(n) + ' · ' + t('gas discharge', 'gasurladdning', 'εκκένωση αερίου') : nameOf(n))
  return `<figure><img src="/samples/${symbol}.webp" alt="${caption}">
    <figcaption><strong>${caption}</strong><small>${source(url, credit)} · ${licenseLink} · ${t('Resized WebP', 'Förminskad WebP', 'Σμίκρυνση WebP')}</small></figcaption></figure>`
}
const more = (n: number) => `<button class="primary" data-inspect="${n}">${nameOf(n)} · ${ui[lang()].moreDetails} ↗</button>`

function gallery(body: HTMLElement, n: number) {
  let index = Math.max(0, pictured.findIndex(el => el.number === n))
  function draw(focus?: string) {
    const current = pictured[index]
    body.innerHTML = `<div class="gallery-controls">
      <button id="photo-prev" aria-label="${ui[lang()].previousElement}">←</button>
      ${picker(current.number, 'photo-choice', pictured)}
      <button id="photo-next" aria-label="${ui[lang()].nextElement}">→</button></div>
      <div aria-live="polite">${photo(current.number)}</div>
      <div class="photo-footer"><b>${index + 1} / ${pictured.length}</b>${more(current.number)}</div>`
    const choice = $<HTMLSelectElement>('photo-choice')
    choice.onchange = () => { index = choice.selectedIndex; draw(choice.id) }
    $('photo-prev').onclick = () => { index = (index + pictured.length - 1) % pictured.length; draw('photo-prev') }
    $('photo-next').onclick = () => { index = (index + 1) % pictured.length; draw('photo-next') }
    if (focus) $(focus).focus({ preventScroll: true })
  }
  draw()
}

function records(body: HTMLElement) {
  const rows: [number, string, string][] = [
    [76, t('Highest density', 'Högst densitet', 'Μεγαλύτερη πυκνότητα'), numberText(physics[76].density!.value) + ' g/cm³'],
    [1, t('Lightest atom', 'Lättast atom', 'Ελαφρύτερο άτομο'), elements[0].mass + ' u'],
    [85, t('Among the rarest in Earth’s crust', 'Bland de mest sällsynta i jordskorpan', 'Από τα σπανιότερα στον φλοιό της Γης'), t('Traces', 'Spår', 'Ίχνη')],
    [9, t('Highest electronegativity', 'Högst elektronegativitet', 'Μεγαλύτερη ηλεκτραρνητικότητα'), numberText(3.98) + ' Pauling'],
    [74, t('Highest melting point of any metal', 'Högst smältpunkt av alla metaller', 'Υψηλότερο σημείο τήξης μετάλλου'), numberText(physics[74].meltingK!) + ' K'],
    [2, t('Lowest boiling point at 1 atm', 'Lägst kokpunkt vid 1 atm', 'Χαμηλότερο σημείο βρασμού σε 1 atm'), numberText(physics[2].boilingK!) + ' K'],
    [118, t('Highest confirmed atomic number', 'Högst bekräftat atomnummer', 'Μεγαλύτερος επιβεβαιωμένος ατομικός αριθμός'), '118'],
  ]
  body.innerHTML = rows.map(([n, title, value]) => {
    const el = elements[n - 1]
    return `<button class="record" data-inspect="${n}"><b style="background:var(--${el.category})">${el.symbol}</b>
      <span>${title}<strong>${nameOf(n)} · ${value}</strong></span>↗</button>`
  }).join('') + `<small>${source('https://periodic-table.rsc.org/', 'Royal Society of Chemistry')}</small>`
}

function menu(body: HTMLElement) {
  const day = today()
  const button = (key: Tool) => `<button data-tool="${key}"><span style="background:${theme[key]}">${icon(key)}</span>${local(tools[key])}</button>`
  const extras: Tool[] = ['atom', 'decay', 'compare', 'photos', 'quiz', 'records']
  body.innerHTML = `<button class="daily" data-tool="today"><img alt="" src="/samples/${day.symbol}.webp"/>
    <span>${local(tools.today)}<strong>${nameOf(day.number)} · ${day.symbol}</strong></span>↗</button>
    <h3>${t('Table views', 'Tabellvyer', 'Προβολές πίνακα')}</h3>
    <div class="tool-tiles">${maps.map(button).join('')}</div>
    <h3>${t('Tools & activities', 'Verktyg och aktiviteter', 'Εργαλεία και δραστηριότητες')}</h3>
    <div class="tool-tiles">${extras.map(button).join('')}</div>`
}

interface Navigation {
  selection(): number
  openMap(mode: MapMode): void
  inspect(n: number): void
}

export function setupExplorer(nav: Navigation) {
  const dialog = $<HTMLDialogElement>('explorer')
  const body = $('tool-body')
  const heading = $('tool-heading')
  const back = $('tool-back')
  let cleanup: (() => void) | undefined
  let selected = nav.selection()
  let fromDetails = false

  function open(key?: Tool) {
    cleanup?.()
    cleanup = undefined
    back.hidden = !key || fromDetails
    $('numerica').hidden = Boolean(key)
    back.setAttribute('aria-label', exploreLabel())
    $('tool-close').setAttribute('aria-label', closeLabel())
    heading.textContent = key ? local(tools[key]) : exploreLabel()
    dialog.style.setProperty('--accent', key ? theme[key] : '#ffda54')
    if (!key) menu(body)
    else if (key === 'atom') cleanup = atomViewer(body, selected)
    else if (key === 'decay') cleanup = decayPlayer(body, fromDetails ? selected : 92)
    else if (key === 'compare') compare(body, selected)
    else if (key === 'quiz') quiz(body)
    else if (key === 'photos') gallery(body, selected)
    else if (key === 'records') records(body)
    else if (key === 'today') {
      const day = today()
      const history = historyBySymbol[day.symbol]
      body.innerHTML = `${photo(day.number)}<b>${getElementFact(day, lang())}</b>
        <p>${history.period ?? ui[lang()].ancient} · ${history.story[lang()]}</p>${more(day.number)}`
    } else {
      dialog.close()
      nav.openMap(key)
      return
    }
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    heading.focus({ preventScroll: true })
  }

  $('open-explorer').onclick = () => {
    selected = nav.selection()
    fromDetails = false
    open()
  }
  back.onclick = () => open()
  $('tool-close').onclick = () => dialog.close()
  dialog.onclose = () => {
    cleanup?.()
    cleanup = undefined
  }
  dialog.onclick = event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
    }
    const button = (event.target as Element).closest('button')
    if (button?.dataset.tool) open(button.dataset.tool as Tool)
    if (button?.dataset.inspect) {
      dialog.close()
      nav.inspect(Number(button.dataset.inspect))
    }
  }

  function details(n: number) {
    const element = elements[n - 1]
    const root = rootFor(element.symbol, lang())
    $('history-root').textContent = t('English name', 'Engelskt namn', 'Αγγλικό όνομα') + ' · ' + element.name + ' · ' + local(families[root.family]) + ' · ' + root.text
    const keys: Tool[] = ['atom', 'compare']
    if (samples[element.symbol]) keys.push('photos')
    if (Object.keys(transitions).some(id => id.startsWith(element.symbol + '-'))) keys.push('decay')
    $('detail-tools').innerHTML = keys.map(key =>
      `<button style="--accent:${theme[key]}" data-tool="${key}">${icon(key)}${key === 'photos' ? t('Photo', 'Foto', 'Φωτογραφία') : key === 'decay' ? t('Decay', 'Sönderfall', 'Διάσπαση') : local(tools[key])}</button>`).join('')
    $('detail-tools').onclick = event => {
      const button = (event.target as Element).closest('button')
      if (!button) return
      fromDetails = true
      selected = n
      open(button.dataset.tool as Tool)
    }
  }
  return { details }
}
