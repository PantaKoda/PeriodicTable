import { $, tr, icon, names, reduced } from './ui'
import {
  anatomy,
  areas,
  backParts,
  backRegion,
  comparisonRegion,
  motions,
  regions,
  parts,
  change,
  adjust,
  withAngles,
  type Part,
  type Motion,
} from './muscleData.ts'
import { AtlasView } from './muscleView.ts'
import { cellTitle } from './cellData'
import {
  actionsFor,
  atlasTitle,
  concise,
  collection,
  shorter,
  longer,
  neutral,
  movementCount,
  aliases,
  referencePages,
} from './muscleGuide'

const nameOf = (p: Part) => tr(anatomy[p].name)
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replaceAll('ς', 'σ')
const actionWord = 'Movement|Rörelse|Κίνηση'
const chosenWord = 'Selected muscle|Vald muskel|Επιλεγμένος μυς'
const browseWord = 'Find a muscle|Hitta en muskel|Βρες έναν μυ'
const sideWord = (side: number) => tr(side === 1 ? 'Left|Vänster|Αριστερά' : 'Right|Höger|Δεξιά')
const stateClass = (v: number) => (Math.abs(v) < 0.025 ? 'still' : v > 0 ? 'short' : 'long')
const statusWord = (v: number) => tr(Math.abs(v) < 0.025 ? neutral : v > 0 ? shorter : longer)
const validPart = (s: string | null): s is Part => !!s && Object.hasOwn(anatomy, s)
const directory = parts.map((p) => normalize([anatomy[p].name, areas[anatomy[p].area], aliases(p)].join(' ')))
const backMoves = motions.filter((m) => m.region === backRegion)
const backShortcuts = [
  ['pinch', 'Upper back|Övre rygg|Άνω πλάτη'],
  ['pull', 'Lats|Breda ryggen|Πλατύς ραχιαίος'],
  ['back-side', 'Lower back|Ländrygg|Μέση'],
]
const defaultZoom = (m: Motion) => (m.region === backRegion ? 2 : 1)
const key = (style: string, label: string) => `<span class="ma-key ${style}"><i></i>${tr(label)}</span>`

export function musclePromo() {
  return `<a id="muscle-promo" href="#muscles"><canvas height="212" width="233" aria-hidden="true"></canvas>
 <span><b>${tr(atlasTitle)}</b><small>${parts.length} ${tr(concise)} · ${motions.length} ${tr(movementCount)}</small></span>${icon('open')}</a>`
}
export function attachPromo() {
  const link = $('muscle-promo')
  const thumb = link.querySelector('canvas')!
  let drawn = false
  return (eligible: boolean, words: string[]) => {
    const matches = (s: string) => words.every((w) => s.includes(w))
    const show =
      eligible &&
      (matches(normalize(collection + ' ' + atlasTitle + ' human biology anatomy')) ||
        directory.some(matches) ||
        motions.some((m) => matches(normalize(m.name))))
    link.hidden = !show
    if (show && !drawn) {
      new AtlasView(thumb).draw(motions[0], 0.72, 53, 'biceps', 1, 2, false)
      drawn = true
    }
    return show
  }
}
export function muscleAtlas(app: HTMLElement, q: URLSearchParams) {
  let motion = withAngles(motions.find((m) => m.id === q.get('move')) ?? motions[0], q.get('angles'))
  const queryPart = q.get('part')
  let part: Part = validPart(queryPart) ? queryPart : motion.main
  let side = q.get('side') === '-1' ? -1 : 1
  let progress = q.has('pose') ? Math.max(0, Math.min(1, Number(q.get('pose')) / 100 || 0)) : 0.7
  let angle = q.has('view') ? Number(q.get('view')) % 360 || 0 : motion.view
  let zoom = [1, 2, 3].find((v) => v === Number(q.get('zoom'))) ?? defaultZoom(motion)
  let isolate = q.get('solo') === '1'
  let running = !reduced() && !q.has('pose'),
    speed = 1,
    raf = 0,
    stamp = 0,
    alive = true
  const state = () =>
    new URLSearchParams({
      move: motion.id,
      part,
      side: String(side),
      pose: String(Math.round(progress * 100)),
      view: String(Math.round(angle)),
      zoom: String(zoom),
      solo: isolate ? '1' : '0',
      angles: (adjust[motion.id] ?? []).map((c) => motion.to[c.axis] ?? 0).join(','),
    })
  app.style.setProperty('--tone', '#ff928d')
  document.title = tr(atlasTitle) + ' · Numerica'
  const rotateHint = tr(
    'Drag to rotate · Tap a muscle|Dra för att rotera · Tryck på en muskel|Σύρε για περιστροφή · Πάτησε έναν μυ',
  )
  const arrow = (direction: 'prev' | 'next') =>
    `<button id="ma-${direction}" aria-label="${tr(direction === 'prev' ? 'Previous movement|Föregående rörelse|Προηγούμενη κίνηση' : 'Next movement|Nästa rörelse|Επόμενη κίνηση')}">${icon(direction)}</button>`
  app.innerHTML = `<div id="atlas">
  <div class="ma-crumb"><a href="#biology">${icon('prev')} ${tr('Human biology|Människans biologi|Βιολογία του ανθρώπου')}</a>
  <button id="ma-share">${tr('Copy link|Kopiera länk|Αντιγραφή')}${icon('open')}</button></div><small id="ma-notice" role="status"></small>
  <div class="ma-title"><h1>${tr(atlasTitle)}</h1>
   <button id="ma-find">${icon('search')}${tr(browseWord)} <b>${parts.length}</b></button></div>
  <div class="ma-layout">
    <div class="ma-stage">
      <div class="ma-pick">${arrow('prev')}
       <select id="ma-motion" aria-label="${tr(actionWord)}">${regions
         .map(
           (r, i) =>
             `<optgroup label="${tr(r)}">${motions
               .filter((m) => m.region === i)
               .map((m) => `<option value="${m.id}">${tr(m.name)}</option>`)
               .join('')}</optgroup>`,
         )
         .join('')}</select>
       ${arrow('next')}
      </div>
      <div class="ma-view">
        <div class="ma-angles">${['Front|Fram|Εμπρός', 'Side|Sida|Πλάι', 'Back|Bak|Πίσω'].map((a, i) => `<button data-angle="${i * 90}">${tr(a)}</button>`).join('')}</div>
        <div class="ma-canvas"><canvas id="ma-body" tabindex="0" aria-label="${rotateHint}"></canvas>
        <div class="ma-zooms">
         <button id="ma-plus" aria-label="${tr('Zoom in|Zooma in|Μεγέθυνση')}">+</button>
         <button id="ma-minus" aria-label="${tr('Zoom out|Zooma ut|Σμίκρυνση')}">−</button>
        </div></div>
        <p id="ma-hint">${rotateHint}</p>
        <div id="ma-back" role="group" aria-label="${tr(regions[backRegion])}" hidden>
          ${backShortcuts.map(([id, label]) => `<button data-demo="${id}" aria-label="${tr(names.play)} · ${tr(label)}">${icon('play')}${tr(label)}</button>`).join('')}
        </div>
        <button id="ma-demo" hidden>${icon('play')}<span></span></button>
        <button id="ma-callout" aria-label="${tr(chosenWord)}"><span></span><strong></strong></button>
      </div>
      <div class="ma-play">
       <button id="ma-play"></button>
       <input id="ma-progress" aria-label="${tr('Movement progress|Rörelsens förlopp|Πρόοδος κίνησης')}" type="range" min="0" max="100">
       <output for="ma-progress" id="ma-percent"></output>
       <select id="ma-rate" aria-label="${tr(names.speed)}"><option value=".25">¼×</option><option value=".5">½×</option><option value="1" selected>1×</option><option value="2">2×</option></select>
       <button id="ma-reset" aria-label="${tr(names.reset)}" title="${tr(names.reset)}">${icon('reset')}</button>
      </div>
      <div class="ma-legend">${key('short', shorter)}${key('long', longer)}${key('still', neutral)}</div>
    </div>
    <div class="ma-info">
      <section class="ma-panel">
       <div class="ma-role"><span class="eyebrow" id="ma-area"></span><button id="ma-side"></button></div>
       <h2 id="ma-part"></h2>
       <div class="ma-tools">
        <button id="ma-focus">${tr('Focus|Fokusera|Εστίαση')}</button>
        <button id="ma-solo">${tr('Isolate|Isolera|Απομόνωση')}</button>
        <button id="ma-list">${tr(collection)}</button>
       </div>
       <div class="ma-fiber">
         <div><b>${tr('Compared with start|Jämfört med start|Σε σχέση με την αρχή')}</b><strong id="ma-status"></strong></div>
         <svg viewBox="0 0 354 65" aria-hidden="true"><path stroke="#e8dec9" stroke-width="3" stroke-dasharray="4 5" d="M56 3V62 M298 3V62"/>
          <g id="ma-length">
          <path stroke="#fff4d8" stroke-width="7" stroke-linecap="round" d="M57 32H297"/>
          <path d="M60 32Q97 32 126 21C154 9 200 9 228 21Q257 32 294 32Q257 32 228 43C200 55 154 55 126 43Q97 32 60 32" fill="currentColor"/>
          <path stroke="#fff8" stroke-width="2" fill="none" d="M98 32Q177 7 256 32Q177 57 98 32M98 32H256"/>
          </g></svg>
         <small id="ma-layer"></small>
       </div>
       <h3>${tr('Actions|Funktioner|Λειτουργίες')}</h3>
       <p id="ma-functions"></p>
       <label class="ma-try">${tr('Try this muscle in|Prova muskeln i|Δοκίμασε τον μυ σε')}<select id="ma-other"></select></label>
      </section>
      <section class="ma-panel ma-pair">
       <h2>${tr(regions[comparisonRegion])}</h2>
       <select id="ma-compare" aria-label="${tr(regions[comparisonRegion])}">
         <option value="">${tr('Pick a comparison|Välj jämförelse|Διάλεξε σύγκριση')}</option>
         ${motions
           .filter((m) => adjust[m.id])
           .map((m) => `<option value="${m.id}">${tr(m.name)}</option>`)
           .join('')}
       </select>
       <div id="ma-mini"><canvas width="380" height="250" aria-hidden="true"></canvas><b></b></div>
       <div id="ma-adjust"></div>
       <p>${tr('Change the end angles one at a time. Two joints can pull the same muscle in opposite directions. A negative angle reverses the labeled direction.|Ändra en slutvinkel i taget. Två leder kan dra samma muskel åt olika håll. En negativ vinkel anger motsatt riktning.|Άλλαξε τις τελικές γωνίες μία μία. Δύο αρθρώσεις μπορούν να τραβούν τον ίδιο μυ αντίθετα. Η αρνητική γωνία δηλώνει την αντίθετη κατεύθυνση.')}</p>
      </section>
      <section class="ma-panel ma-changes">
       <h2>${tr('At the end of the move|I slutet av rörelsen|Στο τέλος της κίνησης')}</h2>
       <p id="ma-compared"></p>
       <div id="ma-groups"></div>
      </section>
    </div>
  </div>
  <a class="push" style="margin-top:24px" href="#cells?part=fiber">${tr(cellTitle)} · ${tr('Muscle fiber|Muskelfiber|Μυϊκή ίνα')} ${icon('open')}</a>
  <details class="ma-panel ma-explain"><summary>${tr('How to read the model & sources|Så läser du modellen och källorna|Ερμηνεία του μοντέλου και πηγές')}</summary>
    <p>${tr('The colors compare the current pose with the start, even on the way back. Gold means shorter and blue means longer. A thin ring marks your selection. Use the side switch to compare the two sides of the body.|Färgen jämför läget med starten även på vägen tillbaka. Guld betyder kortare och blått längre. En ring markerar ditt val. Byt sida för att jämföra kroppshalvorna.|Τα χρώματα συγκρίνουν τη στάση με την αρχή, ακόμη και στην επιστροφή. Το χρυσό σημαίνει πιο κοντός και το μπλε πιο μακρύς. Ο κύκλος δείχνει την επιλογή σου. Άλλαξε πλευρά για σύγκριση.')}</p>
    <p>${tr('This teaching model combines joint motion with each muscle’s main actions. For muscles spanning several joints, those effects may add or oppose each other. Shapes, tendon paths and changes in length are schematic. The percentage tracks movement progress only. A muscle can produce force while getting longer. These colors cannot tell you activation, tension or a safe range of motion.|Modellen kombinerar ledrörelser med musklernas viktigaste funktioner. För muskler som korsar flera leder kan effekterna förstärka eller motverka varandra. Form, senor och längdändring är schematiska. Procenttalet visar hur långt rörelsen har kommit. En muskel kan utveckla kraft när den förlängs. Färgerna visar inte aktivering, spänning eller säkert rörelseomfång.|Το μοντέλο συνδυάζει τις κινήσεις των αρθρώσεων με τις κύριες δράσεις κάθε μυός. Οι επιδράσεις πολλών αρθρώσεων μπορεί να αθροίζονται ή να αντιτίθενται. Τα σχήματα, οι τένοντες και οι μεταβολές μήκους είναι σχηματικά. Το ποσοστό αφορά μόνο την πρόοδο της κίνησης. Ένας μυς μπορεί να παράγει δύναμη ενώ μακραίνει. Τα χρώματα δεν μετρούν ενεργοποίηση, τάση ή ασφαλές εύρος κίνησης.')}</p>
    <b>OpenStax · Anatomy and Physiology 2e</b>
    <div>${referencePages.map(([id, n]) => `<a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/${id}" target="_blank" rel="noreferrer">${tr(n)} ↗</a>`).join('')}</div>
  </details>
  <dialog id="ma-dialog" aria-label="${tr(collection)}">
    <div><h2>${tr(collection)}</h2><button id="ma-close" aria-label="${tr('Close|Stäng|Κλείσιμο')}">×</button></div>
    <input id="ma-search" type="search" autocomplete="off" placeholder="${tr(browseWord)}" aria-label="${tr(browseWord)}">
    <select id="ma-filter" aria-label="${tr('Region|Område|Περιοχή')}"><option value="-1">${tr('All regions|Alla områden|Όλες οι περιοχές')}</option>${areas.map((a, i) => `<option value="${i}">${tr(a)}</option>`).join('')}</select>
    <div id="ma-results"></div>
  </dialog>
 </div>`

  const canvas = $<HTMLCanvasElement>('ma-body')
  const scrub = $<HTMLInputElement>('ma-progress')
  const preset = $<HTMLSelectElement>('ma-motion')
  const other = $<HTMLSelectElement>('ma-other')
  const compare = $<HTMLSelectElement>('ma-compare')
  const mini = $('ma-mini')
  const closeup = new AtlasView(mini.querySelector('canvas')!)
  let showMini = false
  const inView = new IntersectionObserver((entries) => {
    showMini = entries[0].isIntersecting
    if (showMini) dirty = true
  })
  inView.observe(mini)
  const dialog = $<HTMLDialogElement>('ma-dialog')
  const find = $<HTMLInputElement>('ma-search')
  const area = $<HTMLSelectElement>('ma-filter')
  const solo = $('ma-solo')
  const demo = $('ma-demo')
  const shortcuts = $('ma-back')
  let view: AtlasView
  let dirty = true,
    phase = Math.acos(1 - 2 * progress),
    visible = true
  const resize = () => {
    const box = canvas.parentElement!.getBoundingClientRect()
    const scale = Math.min(2, Math.sqrt(340000 / (box.width * box.height)))
    canvas.width = Math.max(1, Math.round(box.width * scale))
    canvas.height = Math.max(1, Math.round(box.height * scale))
    view = new AtlasView(canvas)
    dirty = true
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas.parentElement!)
  function playButton() {
    const key = running ? 'pause' : 'play'
    $('ma-play').innerHTML = icon(key)
    $('ma-play').setAttribute('aria-label', tr(names[key]))
  }
  function playback(play: boolean) {
    running = play
    stamp = performance.now()
    playButton()
  }
  function paint() {
    visible = view.draw(motion, progress, angle, part, side, zoom, isolate)
    const output = $('ma-status')
    const delta = change(motion, part, side) * progress
    output.textContent = statusWord(delta)
    output.className = stateClass(delta)
    const status = $('ma-callout').querySelector('strong')!
    status.className = stateClass(delta)
    status.textContent = statusWord(delta)
    if (showMini) {
      closeup.draw(motion, progress, angle, part, side, 2, true)
      const summary = mini.querySelector('b')!
      summary.textContent = nameOf(part) + ' · ' + statusWord(delta)
      summary.className = stateClass(delta)
    }
    const svg = $('ma-length')
    svg.setAttribute(
      'transform',
      `translate(177 32) scale(${1 - 0.3 * delta} ${1 + 0.24 * delta}) translate(-177 -32)`,
    )
    svg.setAttribute('class', stateClass(delta))
    $('ma-layer').textContent = !visible
      ? tr(
          'Hidden from this angle · Try Isolate|Dold från denna vinkel · Prova Isolera|Κρυμμένος από αυτή τη γωνία · Δοκίμασε απομόνωση',
        )
      : anatomy[part].deep || isolate
        ? tr(
            'Shown through overlying tissue|Visas genom vävnaden ovanför|Προβολή μέσα από τους άλλους ιστούς',
          )
        : tr(
            'Dotted lines mark starting length|Streckade linjer visar startlängden|Οι διακεκομμένες γραμμές δείχνουν το αρχικό μήκος',
          )
    scrub.value = String(Math.round(progress * 100))
    $('ma-percent').textContent = scrub.value + '%'
    dirty = false
  }
  function animate(now: number) {
    const elapsed = Math.min(80, now - stamp)
    if (running && !dialog.open && elapsed >= 32 && (showMini || canvas.getBoundingClientRect().bottom > 0)) {
      phase = (phase + (elapsed * speed * Math.PI) / 2850) % (2 * Math.PI)
      progress = (1 - Math.cos(phase)) * 0.5
      dirty = true
      stamp = now
    }
    if (dirty) paint()
    raf = requestAnimationFrame(animate)
  }
  function viewSettings() {
    const showBack = Math.cos((angle * Math.PI) / 180) <= -0.5
    shortcuts.hidden = !showBack || !demo.hidden
    $('ma-hint').hidden = !shortcuts.hidden || !demo.hidden
    $<HTMLButtonElement>('ma-plus').disabled = zoom === 3
    $<HTMLButtonElement>('ma-minus').disabled = zoom === 1
    solo.setAttribute('aria-pressed', String(isolate))
    $('ma-focus').textContent = tr(
      zoom > 1 ? 'Whole body|Hela kroppen|Όλο το σώμα' : 'Focus|Fokusera|Εστίαση',
    )
    app
      .querySelectorAll<HTMLButtonElement>('[data-angle]')
      .forEach((b) =>
        b.setAttribute('aria-pressed', String(Math.abs((angle - side * Number(b.dataset.angle)) % 360) < 1)),
      )
    dirty = true
  }
  const effect = (m: Motion, k: Part) => change(m, k, side)
  function adjustments() {
    const controls = adjust[motion.id] ?? []
    mini.hidden = !controls.length
    compare.value = controls.length ? motion.id : ''
    $('ma-adjust').innerHTML = controls
      .map(
        ({ axis, label, min, max }, i) =>
          `<label class="control"><span>${tr(label)}</span><output id="ma-angle-${i}" for="ma-slider-${i}">${motion.to[axis] ?? 0}°</output><input id="ma-slider-${i}" type="range" min="${min}" max="${max}" value="${motion.to[axis] ?? 0}"></label>`,
      )
      .join('')
    controls.forEach(({ axis }, i) => {
      const input = $<HTMLInputElement>('ma-slider-' + i)
      input.oninput = () => {
        playback(false)
        progress = 1
        phase = Math.PI
        motion = { ...motion, to: { ...motion.to, [axis]: Number(input.value) } }
        $('ma-angle-' + i).textContent = input.value + '°'
        describe()
      }
    })
  }
  function describe() {
    const info = anatomy[part]
    preset.value = motion.id
    $('ma-area').textContent = tr(areas[info.area])
    $('ma-part').textContent = nameOf(part)
    $('ma-callout').querySelector('span')!.textContent = nameOf(part)
    $('ma-callout').setAttribute(
      'aria-label',
      tr(chosenWord) + ' · ' + nameOf(part) + ' · ' + tr('Show details|Visa detaljer|Λεπτομέρειες'),
    )
    $('ma-side').textContent = sideWord(side) + ' ⇄'
    $('ma-side').setAttribute(
      'aria-label',
      tr('Switch side|Byt sida|Αλλαγή πλευράς') + ' · ' + sideWord(side),
    )
    $('ma-functions').textContent = actionsFor(part).join(' · ')
    // Keep the current movement on inspection, but make an example for
    // an unaffected back muscle immediately playable beside the figure.
    const example = Math.abs(effect(motion, part)) < 0.025 && backMoves.find((m) => m.main === part)
    demo.hidden = !example
    if (example) {
      demo.dataset.demo = example.id
      demo.querySelector('span')!.textContent = tr(names.play) + ' · ' + tr(example.name)
    }
    canvas.setAttribute('aria-label', tr(motion.name) + ' · ' + nameOf(part) + ' · ' + rotateHint)
    const choices = motions.map((m) => (m.id === motion.id ? motion : m))
    const group = (positive: boolean) => choices.filter((m) => effect(m, part) * (positive ? 1 : -1) >= 0.025)
    other.innerHTML =
      `<option value="">${tr('Choose a movement|Välj rörelse|Επίλεξε κίνηση')}</option>` +
      [true, false]
        .map((sign) => {
          const options = group(sign)
          return options.length
            ? `<optgroup label="${tr(sign ? shorter : longer)}">${options.map((m) => `<option value="${m.id}">${tr(m.name)}</option>`).join('')}</optgroup>`
            : ''
        })
        .join('')
    other.value = Array.from(other.options).some((o) => o.value === motion.id) ? motion.id : ''
    const affected = parts
      .filter((p) => Math.abs(effect(motion, p)) >= 0.025)
      .sort((a, b) => Math.abs(effect(motion, b)) - Math.abs(effect(motion, a)))
    $('ma-compared').textContent = sideWord(side) + ' · ' + tr(motion.name)
    $('ma-groups').innerHTML = affected.length
      ? [1, -1]
          .map((sign) => {
            const match = affected.filter((p) => effect(motion, p) * sign > 0)
            if (!match.length) return ''
            return `<div>${key(sign > 0 ? 'short' : 'long', sign > 0 ? shorter : longer)}${match.map((p) => `<button data-part="${p}" aria-pressed="${p === part}">${nameOf(p)}</button>`).join('')}</div>`
          })
          .join('')
      : motion.unilateral && side < 0
        ? `<p>${tr('This side stays still. Switch sides to see the moving limb.|Denna sida står stilla. Byt sida för att se rörelsen.|Η πλευρά αυτή μένει ακίνητη. Άλλαξε πλευρά για να δεις την κίνηση.')}</p>`
        : `<p>${tr('All muscles are near their starting length. Try changing an angle.|Alla muskler är nära sin ursprungliga längd. Prova att ändra en vinkel.|Όλοι οι μύες είναι κοντά στο αρχικό τους μήκος. Δοκίμασε να αλλάξεις μια γωνία.')}</p>`
    viewSettings()
  }
  function bringBack() {
    const stage = preset.closest('.ma-stage')!
    if (canvas.getBoundingClientRect().bottom < 100) stage.scrollIntoView({ block: 'start' })
    else if (!shortcuts.hidden && stage.getBoundingClientRect().height <= window.innerHeight)
      stage.scrollIntoView({ block: 'nearest' })
  }
  function setMotion(m: Motion, keep = false, scroll = true) {
    motion = m
    if (!keep) {
      part = m.main
      side = 1
      zoom = defaultZoom(m)
      isolate = false
    }
    angle = (keep && m.main !== part ? anatomy[part].view : m.view) * side
    progress = 0.72
    phase = Math.acos(1 - 2 * progress)
    adjustments()
    describe()
    if (scroll) bringBack()
  }
  function pick(p: Part, focus = false) {
    part = p
    if (focus) {
      side = 1
      const backExample = backMoves.find((m) => m.main === part)
      if (backExample && motion.main !== part) motion = backExample
      else if (Math.abs(effect(motion, part)) < 0.025) {
        const best =
          motions
            .filter((m) => m.region > 0 && Math.abs(effect(m, part)) >= 0.025)
            .sort((a, b) => Math.abs(effect(b, part)) - Math.abs(effect(a, part)))[0] ??
          motions.find((m) => effect(m, part) !== 0)
        if (best) motion = best
      }
      angle = motion.main === part && backParts.has(part) ? motion.view : anatomy[part].view
      zoom = 2
      isolate = true
      adjustments()
      progress = 0.74
      phase = Math.acos(1 - 2 * progress)
    }
    describe()
    bringBack()
  }
  function choose(id: string, keep = false) {
    const next = motions.find((m) => m.id === id)
    if (next) setMotion(next, keep)
  }
  preset.onchange = () => choose(preset.value)
  other.onchange = () => choose(other.value, true)
  compare.onchange = () => {
    const next = motions.find((m) => m.id === compare.value)
    if (next) setMotion(next, false, false)
    else compare.value = adjust[motion.id] ? motion.id : ''
  }
  const cycle = (dir: number) =>
    setMotion(motions[(motions.findIndex((m) => m.id === motion.id) + dir + motions.length) % motions.length])
  $('ma-prev').onclick = () => cycle(-1)
  $('ma-next').onclick = () => cycle(1)
  $('ma-side').onclick = () => {
    side = -side
    angle = -angle
    describe()
  }
  $('ma-callout').onclick = () =>
    document.querySelector('.ma-info .ma-panel')!.scrollIntoView({ block: 'nearest' })
  function playBackMove(e: MouseEvent) {
    const id = (e.target as Element).closest('button')?.dataset.demo
    const next = backMoves.find((m) => m.id === id)
    if (!next) return
    zoom = defaultZoom(next)
    setMotion(next, e.currentTarget === demo)
    progress = phase = 0
    playback(true)
  }
  shortcuts.onclick = demo.onclick = playBackMove
  $('ma-play').onclick = () => playback(!running)
  $('ma-reset').onclick = () => {
    playback(false)
    choose(motion.id)
    phase = 0
    progress = 0
    speed = 1
    $<HTMLSelectElement>('ma-rate').value = '1'
  }
  $('ma-rate').onchange = () => {
    speed = Number($<HTMLSelectElement>('ma-rate').value)
  }
  scrub.oninput = () => {
    playback(false)
    progress = Number(scrub.value) / 100
    phase = Math.acos(1 - 2 * progress)
    dirty = true
  }
  solo.onclick = () => {
    isolate = !isolate
    viewSettings()
    bringBack()
  }
  $('ma-focus').onclick = () => {
    zoom = zoom === 1 ? 2 : 1
    angle = side * anatomy[part].view
    viewSettings()
    bringBack()
  }
  $('ma-plus').onclick = () => {
    zoom = Math.min(3, zoom + 1)
    viewSettings()
  }
  $('ma-minus').onclick = () => {
    zoom = Math.max(1, zoom - 1)
    viewSettings()
  }
  app.querySelectorAll<HTMLButtonElement>('[data-angle]').forEach(
    (b) =>
      (b.onclick = () => {
        angle = side * Number(b.dataset.angle)
        viewSettings()
        if (!shortcuts.hidden) bringBack()
      }),
  )
  $('ma-groups').onclick = (e) => {
    const id = (e.target as HTMLElement).closest('button')?.dataset.part
    if (id && validPart(id)) {
      angle = side * anatomy[id].view
      pick(id)
    }
  }
  let pointer: number | undefined,
    x = 0,
    y = 0,
    startAngle = 0,
    moved = false
  canvas.onpointerdown = (e) => {
    if (pointer !== undefined || e.button !== 0) return
    pointer = e.pointerId
    x = e.clientX
    y = e.clientY
    startAngle = angle
    moved = false
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (pointer !== e.pointerId) return
    if (Math.hypot(e.clientX - x, e.clientY - y) > 5) moved = true
    if (moved) {
      angle = startAngle - (310 * (e.clientX - x)) / canvas.clientWidth
      viewSettings()
    }
  }
  canvas.onpointerup = (e) => {
    if (pointer !== e.pointerId) return
    pointer = undefined
    if (moved) return
    const target = view.hit(e.clientX, e.clientY)
    if (target) {
      side = target.side
      pick(target.part)
    }
  }
  canvas.onlostpointercapture = () => {
    pointer = undefined
  }
  canvas.onkeydown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      angle += e.key === 'ArrowLeft' ? 15 : -15
      viewSettings()
    }
  }
  function filter() {
    const phrase = normalize(find.value).trim().replace(/\s+/g, ' ')
    // Keep family names together so "lower back" doesn't match "lower
    // trapezius" simply because the latter belongs to the back region.
    const family = phrase.includes(' ') && parts.some((p) => normalize(aliases(p)).includes(phrase))
    const words = family ? [phrase] : phrase.split(' ')
    const match = parts.filter(
      (p, i) =>
        (area.value === '-1' || anatomy[p].area === Number(area.value)) &&
        words.every((w) => directory[i].includes(w) || normalize(actionsFor(p).join(' ')).includes(w)),
    )
    $('ma-results').innerHTML =
      match
        .map(
          (p) =>
            `<button data-part="${p}"><span>${nameOf(p)}<small>${tr(areas[anatomy[p].area])}${anatomy[p].deep ? ' · ' + tr('Deep|Djup|Εν τω βάθει') : ''}</small></span>${icon('open')}</button>`,
        )
        .join('') || `<p>${tr('No matches|Inga träffar|Χωρίς αποτέλεσμα')}</p>`
    $('ma-results').scrollTop = 0
  }
  const open = () => {
    find.value = ''
    area.value = '-1'
    filter()
    dialog.showModal()
    find.focus()
  }
  $('ma-find').onclick = open
  $('ma-list').onclick = open
  $('ma-close').onclick = () => dialog.close()
  area.onchange = filter
  find.oninput = filter
  $('ma-results').onclick = (e) => {
    const p = (e.target as HTMLElement).closest('button')?.dataset.part
    if (p && validPart(p)) {
      dialog.close()
      pick(p, true)
    }
  }
  $('ma-share').onclick = async () => {
    const url = location.href.split('#')[0] + '#muscles?' + state()
    try {
      await navigator.clipboard.writeText(url)
      if (alive) $('ma-notice').textContent = tr('Link copied|Länken kopierad|Ο σύνδεσμος αντιγράφηκε')
    } catch {
      if (alive) $('ma-notice').textContent = url
    }
  }
  resize()
  adjustments()
  describe()
  playButton()
  paint()
  stamp = performance.now()
  raf = requestAnimationFrame(animate)
  return () => {
    alive = false
    inView.disconnect()
    observer.disconnect()
    cancelAnimationFrame(raf)
    return state()
  }
}
