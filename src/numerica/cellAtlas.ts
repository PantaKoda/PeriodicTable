import { $, btn, icon, names, reduced, tr } from './ui'
import {
  allPoints,
  cellScenes,
  cellTitle,
  getPoint,
  getScene,
  journey,
  sources,
  type CellPoint,
} from './cellData.ts'
import { cellPicture, proteinFrame } from './cellArt'
import { atlasTitle } from './muscleGuide'

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replaceAll('ς', 'σ')
const otherTerms: Record<string, string> = {
  mitochondrion: 'mitochondria mitokondrier μιτοχόνδρια',
  cell: 'cells organism organelles',
  nucleus: 'nuclei organelle',
  gene: 'genes transcription',
  ribosome: 'ribosomes translation',
  protein: 'proteins folding',
  lipid: 'lipids fats fatty acids bilayer',
  glycogen: 'carbohydrates',
  amino: 'amino acids',
  rough: 'endoplasmic reticulum',
  smooth: 'endoplasmic reticulum',
  bacterium: 'bacteria prokaryote',
  fiber: 'fibre tissue muscle cells',
  neuron: 'nerve cell',
  red: 'erythrocyte erythrocytes red blood cells',
}
const keywords = allPoints.map((p) => norm([p.id, p.name, otherTerms[p.id]].join(' ')))
const topics = norm(
  cellTitle +
    ' human biology anatomy organelles genes proteins cells cellular ribosomes amino acids mitochondria lipids carbohydrates DNA transcription translation cell biology',
)
export function cellsPromo() {
  return `<a id="cells-promo" href="#cells">${cellPicture('cell')}<span><b>${tr(cellTitle)}</b><small>${tr('Inside a cell · DNA → RNA → protein|Inuti cellen · DNA → RNA → protein|Μέσα στο κύτταρο · DNA → RNA → πρωτεΐνη')}</small></span>${icon('open')}</a>`
}
const link = (p: CellPoint) => '#cells?part=' + p.id
export function filterCells(eligible: boolean, words: string[]) {
  const a = $<HTMLAnchorElement>('cells-promo')
  const matches = (s: string) => words.every((w) => s.includes(w))
  const exact = allPoints.find((p) => matches(norm(p.id + ' ' + p.name)))
  const related =
    allPoints.find((_, i) => matches(keywords[i])) ?? cellScenes.find((s) => matches(norm(s.name)))?.points[0]
  a.hidden = !eligible || !(matches(topics) || related)
  a.href = link(exact ?? related ?? allPoints[0])
  return !a.hidden
}
const modes = [
  'Explore|Utforska|Εξερεύνηση',
  'DNA → protein|DNA → protein|DNA → πρωτεΐνη',
  'Quiz|Frågor|Κουίζ',
]
const findLabel = 'Find a part|Hitta en del|Βρες ένα μέρος'
const subject = 'Human biology|Människans biologi|Βιολογία του ανθρώπου'
const next = 'Next|Nästa|Επόμενο'
const previous = 'Previous|Föregående|Προηγούμενο'
const schematic =
  'Illustrations are simplified. Sizes and timing vary.|Bilderna är förenklade. Skala och tid varierar.|Οι εικόνες είναι απλουστευμένες. Οι κλίμακες και οι χρόνοι διαφέρουν.'
const stepTime = 7
const limit = journey.length * stepTime
function source(key: string) {
  const url = sources[key]
  return `<a class="ci-source" href="${url}" target="_blank" rel="noreferrer">${url.includes('openstax') ? 'OpenStax' : url.includes('genome.gov') ? 'NHGRI' : 'MedlinePlus'} ↗</a>`
}
const num = (n: number) => String(n).padStart(2, '0')
const choose = (a: CellPoint[]) => a[Math.floor(Math.random() * a.length)]
export function cellAtlas(app: HTMLElement, q: URLSearchParams) {
  let current = getPoint(q.get('part')),
    scene = getScene(current)
  let mode = q.get('mode') === 'story' ? 1 : q.get('mode') === 'quiz' ? 2 : 0
  let time = Math.min(limit, Math.max(0, Number(q.get('time')) || 0))
  let running = mode === 1 && !q.has('time') && !reduced(),
    stamp = 0,
    raf = 0,
    rendered = -1
  let round = 0,
    score = 0,
    attempts = 0,
    answered = false,
    answer = current
  const state = () =>
    new URLSearchParams({
      part: current.id,
      ...(mode === 1
        ? { mode: 'story', time: String(+time.toFixed(2)) }
        : mode === 2
          ? { mode: 'quiz' }
          : {}),
    })
  const store = () => {
    const hash = '#cells?' + state()
    if (location.hash !== hash) history.replaceState(null, '', hash)
  }
  app.style.setProperty('--tone', '#6fdfc5')
  document.title = tr(cellTitle) + ' · Numerica'
  app.innerHTML = `<article id="cells">
 <div class="ci-nav"><a href="#biology">${icon('prev')}${tr(subject)}</a><button id="ci-find">${icon('search')}${tr(findLabel)}</button></div>
 <div class="ci-heading"><h1>${tr(cellTitle)}</h1>
 <div id="ci-tabs">${modes.map((s, i) => `<button data-mode="${i}">${tr(s)}</button>`).join('')}</div></div>
 <div class="ci-layout">
 <section class="ci-stage">
 <div class="ci-picker"><button id="ci-prev" aria-label="${tr(previous)}">${icon('prev')}</button>
 <select id="ci-scene" aria-label="${tr('Topic|Ämne|Θέμα')}"></select>
 <button id="ci-next" aria-label="${tr(next)}">${icon('next')}</button></div>
 <div id="ci-map">
  <div id="ci-picture"></div>
  <div id="ci-markers"></div>
 </div>
 <div id="ci-controls">${btn('play', 'ci-play')}<input id="ci-range" aria-label="${tr('Animation progress|Animeringens förlopp|Πρόοδος κίνησης')}" type="range" min="0" max="${limit}" step="0.05"><output id="ci-progress"></output></div>
 <div id="ci-caption"><span id="ci-selected" aria-live="polite"></span><button id="ci-toggle" aria-pressed="true" title="${tr('Show numbers|Visa nummer|Εμφάνιση αριθμών')}">123</button></div>
 </section>
 <div id="ci-info"></div>
 <section class="ci-keys" id="ci-index"></section>
 </div>
 <section id="ci-topics"><h2>${tr('All topics|Alla ämnen|Όλα τα θέματα')}</h2><div>
 ${cellScenes.map((s) => `<button data-go="${s.points[0].id}"><img alt="" loading="lazy" src="data:image/svg+xml,${encodeURIComponent(cellPicture(s.id).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}"><span>${tr(s.name)}</span></button>`).join('')}
 </div></section>
 <div class="ci-footer"><span>${tr(schematic)}</span><a href="#muscles">${tr(atlasTitle)} ↗</a></div>
 <dialog id="ci-dialog"><div class="ci-nav"><h2>${tr(findLabel)}</h2><button id="ci-close" aria-label="${tr('Close|Stäng|Κλείσιμο')}">×</button></div>
 <input id="ci-search" type="search" aria-label="${tr(findLabel)}" placeholder="DNA, ATP, mRNA…" autocomplete="off">
 <div id="ci-results"></div></dialog></article>`
  const root = $('cells'),
    map = $('ci-map'),
    image = $('ci-picture'),
    info = $('ci-info'),
    index = $('ci-index'),
    markers = $('ci-markers')
  const menu = $<HTMLSelectElement>('ci-scene'),
    dlg = $<HTMLDialogElement>('ci-dialog'),
    input = $<HTMLInputElement>('ci-search')
  const play = $('ci-play'),
    range = $<HTMLInputElement>('ci-range')
  const related = (ids: string[]) =>
    `<div class="ci-links">${ids.map((id) => `<button data-go="${id}">${tr(getPoint(id).name)} ↗</button>`).join('')}</div>`
  const reveal = () => {
    const box = map.getBoundingClientRect()
    if (box.top < 0 || box.top > window.innerHeight * 0.55)
      map.parentElement!.scrollIntoView({ block: 'start' })
  }
  function setTitle() {
    root
      .querySelectorAll<HTMLButtonElement>('[data-mode]')
      .forEach((el, i) => el.setAttribute('aria-pressed', String(i === mode)))
    $('ci-controls').hidden = mode !== 1
    $('ci-caption').hidden = mode !== 0
    $('ci-prev').hidden = $('ci-next').hidden = mode === 2
    menu.parentElement!.hidden = mode === 2
    index.hidden = mode === 2
    markers.hidden = mode === 0 && $('ci-toggle').getAttribute('aria-pressed') === 'false'
    $('ci-topics').hidden = mode === 2
  }
  function paintMap(pins: CellPoint[]) {
    image.innerHTML = cellPicture(scene.id)
    markers.innerHTML = pins
      .map(
        (p) =>
          `<button data-pin="${p.id}" style="left:${p.x / 6.2}%;top:${p.y / 4.6}%" aria-label="${tr(p.name)}" title="${tr(p.name)}">${scene.points.indexOf(p) + 1}</button>`,
      )
      .join('')
  }
  function highlight(p: CellPoint) {
    root
      .querySelectorAll<HTMLElement>('[data-pin]')
      .forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.pin === p.id)))
    image
      .querySelectorAll<SVGElement>('[data-object]')
      .forEach((el) => el.classList.toggle('ci-lit', el.dataset.object === p.id))
  }
  function open(p: CellPoint, scroll = true) {
    const rebuild = mode !== 0 || scene !== getScene(p) || !markers.children.length
    running = false
    current = p
    scene = getScene(p)
    mode = 0
    setTitle()
    if (rebuild) {
      menu.innerHTML = cellScenes.map((s) => `<option value="${s.id}">${tr(s.name)}</option>`).join('')
      menu.value = scene.id
      paintMap(scene.points)
      index.innerHTML = scene.points
        .map((entry, i) => `<button data-pin="${entry.id}"><b>${i + 1}</b>${tr(entry.name)}</button>`)
        .join('')
    }
    highlight(p)
    const n = scene.points.indexOf(p) + 1
    $('ci-selected').innerHTML = `<b>${n}</b> ${tr(p.name)}`
    info.innerHTML = `<section class="ci-card"><small>${tr(scene.name)} · ${num(n)} / ${num(scene.points.length)}</small>
 <h2>${tr(p.name)}</h2><p>${tr(p.structure)}</p><p class="ci-job">${tr(p.job)}</p>
 <h3>${tr('Connected to|Hänger ihop med|Συνδέεται με')}</h3>${related(p.links)}
 </section>
 <section class="ci-note"><p>${tr(scene.note)}</p>${source(scene.id)}</section>`
    store()
    if (scroll) reveal()
  }
  const phase = () => Math.min(journey.length - 1, Math.floor(time / stepTime))
  function playLabel() {
    const key = running ? 'pause' : time === limit ? 'replay' : 'play'
    play.innerHTML = icon(key)
    play.setAttribute('aria-label', tr(names[key]))
  }
  function draw() {
    const i = phase(),
      slide = journey[i]
    image.innerHTML = proteinFrame(i, time / stepTime - i)
    range.value = String(time)
    if (i === rendered) return
    rendered = i
    menu.value = String(i)
    $('ci-progress').textContent = i + 1 + ' / ' + journey.length
    index.querySelectorAll('button').forEach((el, n) => el.setAttribute('aria-pressed', String(i === n)))
    info.innerHTML = `<section class="ci-card"><small>${tr(modes[1])} · ${num(i + 1)} / ${num(journey.length)}</small><h2>${tr(slide.name)}</h2><p>${tr(slide.text)}</p>
 <h3>${tr('Explore these parts|Utforska delarna|Εξερεύνησε τα μέρη')}</h3>${related(slide.parts)}</section>
 <section class="ci-note"><p>${tr('DNA holds the information. mRNA carries a message. The ribosome and tRNA use the message to assemble a protein chain.|DNA lagrar information. mRNA bär ett meddelande. Ribosomen och tRNA använder meddelandet för att bygga en proteinkedja.|Το DNA αποθηκεύει την πληροφορία. Το mRNA μεταφέρει ένα μήνυμα. Το ριβόσωμα και το tRNA χρησιμοποιούν το μήνυμα για να συνθέσουν μια πρωτεϊνική αλυσίδα.')}</p>${source(slide.source)}</section>`
  }
  function tick(now: number) {
    if (!running) return
    if (now - stamp >= 50) {
      if (!dlg.open && !document.hidden) time = Math.min(limit, time + Math.min(120, now - stamp) / 1000)
      stamp = now
      draw()
      if (time === limit) {
        running = false
        playLabel()
        store()
        return
      }
    }
    raf = requestAnimationFrame(tick)
  }
  function playback(yes: boolean, save = true) {
    cancelAnimationFrame(raf)
    running = yes
    if (running && time === limit) time = 0
    draw()
    playLabel()
    if (save) store()
    stamp = performance.now()
    if (running) raf = requestAnimationFrame(tick)
  }
  function story(start: number, playIt: boolean) {
    mode = 1
    time = start
    rendered = -1
    markers.replaceChildren()
    setTitle()
    menu.innerHTML = journey.map((j, i) => `<option value="${i}">${tr(j.name)}</option>`).join('')
    index.innerHTML = journey
      .map((j, i) => `<button data-step="${i}"><b>${i + 1}</b>${tr(j.name)}</button>`)
      .join('')
    playback(playIt)
  }
  function question() {
    mode = 2
    running = false
    setTitle()
    attempts = 0
    answered = false
    scene = cellScenes[(cellScenes.indexOf(getScene(current)) + round) % cellScenes.length]
    answer = choose(scene.points)
    const options = [answer]
    while (options.length < 3) {
      const p = choose(scene.points)
      if (!options.includes(p)) options.push(p)
    }
    const choices = scene.points.filter((p) => options.includes(p))
    paintMap(choices)
    info.innerHTML = `<section class="ci-card"><small>${tr(scene.name)} · ${round + 1} / ${cellScenes.length}</small><h2>${tr('Which one fits?|Vilken passar?|Ποιο ταιριάζει;')}</h2>
 <p>${tr(answer.job)}</p><div class="ci-answers">${choices.map((p) => `<button data-pin="${p.id}"><b>${scene.points.indexOf(p) + 1}</b>${tr(p.name)}</button>`).join('')}</div>
 <div id="ci-feedback" role="status"></div><button id="ci-continue" hidden>${tr(round + 1 === cellScenes.length ? 'Results|Resultat|Αποτελέσματα' : next)} ${icon('next')}</button></section>`
    store()
  }
  function respond(p: CellPoint) {
    if (answered || !info.querySelector(`[data-pin="${p.id}"]`)) return
    answered = p === answer
    const out = $('ci-feedback')
    if (answered) {
      if (!attempts) score++
      highlight(p)
      out.textContent = tr('Correct!|Rätt!|Σωστά!') + ' ' + tr(p.structure)
      $('ci-continue').hidden = false
    } else {
      attempts++
      root.querySelectorAll<HTMLButtonElement>(`[data-pin="${p.id}"]`).forEach((b) => (b.disabled = true))
      out.textContent = tr('Try again.|Försök igen.|Δοκίμασε ξανά.') + ' ' + tr(p.name) + ' · ' + tr(p.job)
    }
  }
  function advance(dir: number) {
    if (mode === 0)
      open(cellScenes[(cellScenes.indexOf(scene) + dir + cellScenes.length) % cellScenes.length].points[0])
    else {
      time = ((phase() + dir + journey.length) % journey.length) * stepTime
      playback(running)
    }
  }
  menu.onchange = () => {
    if (mode === 0) open(cellScenes.find((s) => s.id === menu.value)!.points[0])
    else {
      time = Number(menu.value) * stepTime
      playback(running)
    }
  }
  play.onclick = () => playback(!running)
  $('ci-toggle').onclick = () => {
    markers.hidden = !markers.hidden
    $('ci-toggle').setAttribute('aria-pressed', String(!markers.hidden))
  }
  range.oninput = () => {
    time = Number(range.value)
    playback(false, false)
  }
  range.onchange = store
  $('ci-prev').onclick = () => advance(-1)
  $('ci-next').onclick = () => advance(1)
  root.onclick = (e) => {
    const b = (e.target as Element).closest<HTMLElement>(
      '[data-mode],[data-go],[data-step],[data-pin],[data-object],#ci-continue',
    )
    if (!b) return
    const d = b.dataset
    if (d.mode !== undefined) {
      if (d.mode === '0') open(current, false)
      if (d.mode === '1') story(0, !reduced())
      if (d.mode === '2') {
        round = score = 0
        question()
      }
    } else if (d.go) {
      if (dlg.open) dlg.close()
      open(getPoint(d.go))
    } else if (d.pin || d.object) {
      const p = getPoint(d.pin ?? d.object!)
      if (mode === 2) respond(p)
      else if (mode === 0) open(p, !!b.closest('#ci-index'))
    } else if (d.step) {
      time = Number(d.step) * stepTime
      playback(running)
      reveal()
    } else if (b.id === 'ci-continue') {
      if (++round === cellScenes.length) {
        info.innerHTML = `<section class="ci-card"><small>${tr(modes[2])}</small><h2>${score} / ${cellScenes.length}</h2><p>${tr('Correct on the first try|Rätt på första försöket|Σωστά με την πρώτη προσπάθεια')}</p><button data-mode="2">${tr(names.replay)}</button></section>`
      } else question()
      reveal()
    }
  }
  const search = () => {
    const words = norm(input.value).trim().split(/\s+/)
    $('ci-results').innerHTML =
      allPoints
        .filter((_, i) => words.every((w) => keywords[i].includes(w)))
        .map((p) => `<button data-go="${p.id}">${tr(p.name)}<small>${tr(getScene(p).name)}</small></button>`)
        .join('') || tr('No matches|Inga träffar|Κανένα αποτέλεσμα')
    $('ci-results').scrollTop = 0
  }
  input.oninput = search
  $('ci-find').onclick = () => {
    input.value = ''
    search()
    dlg.showModal()
    input.focus()
  }
  $('ci-close').onclick = () => dlg.close()
  if (mode === 1) story(time, running)
  else if (mode === 2) question()
  else open(current, false)
  return () => {
    cancelAnimationFrame(raf)
    return state()
  }
}
