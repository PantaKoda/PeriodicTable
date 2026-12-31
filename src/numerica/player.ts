import { $, graph, btn, icon, names, tr, clean, defaults, reduced } from './ui'
import { accents, subjects, clamp, random, fmt, type Lab, type Reading } from './core.ts'
import { catalog, atlas, related, reference, sourceFor } from './catalog'
import { biologyGroup } from './biology'
import { atlasTitle } from './muscleGuide'
import { cellTitle } from './cellData'

const tabLabels = [
  'Theory|Teori|Θεωρία',
  'Equations|Ekvationer|Εξισώσεις',
  'Code|Kod|Κώδικας',
  'Quiz|Frågor|Κουίζ',
]
const levels = [
  'Beginner|Nybörjare|Αρχάριος',
  'Intermediate|Fortsättning|Ενδιάμεσο',
  'Advanced|Avancerad|Προχωρημένο',
]
const modelNotes = [
  'Change one input at a time. Compare the output with the reference or run the same calculation at finer resolution.|Ändra en parameter i taget. Jämför med referensen eller öka upplösningen.|Άλλαζε μία παράμετρο κάθε φορά. Σύγκρινε με την αναφορά ή αύξησε την ανάλυση.',
  'Replay uses the same random draws. Shuffle the seed for an independent trial. Compare several trials before drawing conclusions.|Uppspelning använder samma slumptal. Byt frö för ett nytt försök. Jämför flera försök.|Η επανάληψη χρησιμοποιεί τους ίδιους τυχαίους αριθμούς. Άλλαξε σπόρο για νέα δοκιμή και σύγκρινε αποτελέσματα.',
  'The data are simulated unless a named dataset is shown. Compare several samples and watch how much the result changes.|Data simuleras om ingen datamängd anges. Jämför flera stickprov och se hur resultatet varierar.|Τα δεδομένα προσομοιώνονται εκτός αν αναφέρεται σύνολο δεδομένων. Σύγκρινε διαφορετικά δείγματα.',
  'The models use simplified geometry and scaled units. The playback speed controls the display clock, independently of physical time.|Modellerna har förenklad geometri och skalade enheter. Uppspelningshastighet och fysisk tid är oberoende.|Τα μοντέλα έχουν απλή γεωμετρία και κλιμακωμένες μονάδες. Η ταχύτητα προβολής είναι ανεξάρτητη του φυσικού χρόνου.',
  'Compare different step sizes at the same physical time. A stable-looking solution may still have a large error.|Jämför olika steg vid samma fysikaliska tid. En till synes stabil lösning kan ha ett stort fel.|Σύγκρινε βήματα στην ίδια φυσική χρονική στιγμή. Ακόμη και μια σταθερή λύση μπορεί να έχει μεγάλο σφάλμα.',
  'Repeat the run after a small change. Compare long-term patterns as well as individual trajectories.|Upprepa efter en liten ändring. Jämför både långsiktiga mönster och enskilda banor.|Επανάλαβε με μικρή αλλαγή. Σύγκρινε μακροχρόνια μοτίβα και μεμονωμένες τροχιές.',
  'This simplified teaching model uses illustrative values and a scaled clock. It cannot assess an individual’s health.|Den förenklade modellen använder exempelvärden och en skalad tidsaxel. Den kan inte bedöma en persons hälsa.|Το απλοποιημένο εκπαιδευτικό μοντέλο χρησιμοποιεί ενδεικτικές τιμές και κλιμακωμένο χρόνο. Δεν αξιολογεί την υγεία ενός ατόμου.',
]
const dice = 'New sample|Nytt stickprov|Νέο δείγμα'
const stepLabel = 'Step|Steg|Βήμα'
const moreLabel = 'Explore next|Utforska vidare|Συνέχισε'
const randomIds = new Set([
  'quadrature',
  'optimize',
  'galton',
  'clt',
  'lln',
  'monty',
  'birthday',
  'ruin',
  'bayes',
  'bertrand',
  'inspection',
  'petersburg',
  'outliers',
  'inference',
  'bootstrap',
  'pca',
  'clusters',
  'overfit',
  'bias',
  'simpson',
  'cherry',
  'multiple',
  'gas',
  'slits',
  'diffusion',
  'reaction',
  'boids',
  'kuramoto',
  'ising',
  'percolation',
  'walks',
  'turbulence',
  'lifetimes',
])
const draggable = new Set(['fractal', 'regression', 'gravity'])

export function experiment(app: HTMLElement, item: Lab, query: URLSearchParams) {
  const { id, group, params, steps } = item
  const selected = catalog.indexOf(item)
  const target = (d: number) => catalog[(selected + d + catalog.length) % catalog.length].id
  const values = defaults(item)
  const fromUrl = query.get('v')?.split(',') ?? []
  params.forEach((v, i) => {
    const x = Number(fromUrl[i])
    if (Number.isFinite(x) && x >= v.min && x <= v.max)
      values[i] = +(v.min + v.step * Math.round((x - v.min) / v.step)).toFixed(8)
  })
  let seed = query.has('seed') ? Number(query.get('seed')) >>> 0 : 928
  const hasDice = randomIds.has(id) || atlas.has(id)
  let t = query.has('t') ? clamp(Number(query.get('t')) | 0, 0, steps) : item.start
  let playing = !reduced() && !query.has('t') && id !== 'monty' && id !== 'regression' && id !== 'fractal'
  let rate = 1,
    raf = 0,
    stamp = 0,
    tab = 0,
    activeMetric = atlas.has(id) ? 1 : 0,
    reader: Reading[] = [],
    alive = true
  const [ref, link] = reference(item)
  app.style.setProperty('--tone', accents[group])
  app.innerHTML = `<div class="crumb"><a href="#home">${icon('prev')}${tr(names.all)}</a>
   <div><a href="#${target(-1)}" aria-label="${tr(names.prev)}">${icon('prev')}</a>
   <a href="#${target(1)}" aria-label="${tr(names.next)}">${icon('next')}</a></div></div>
   <div class="intro">${group === biologyGroup ? `<a class="eyebrow" href="#biology"><i></i>${tr(subjects[group])} ↗</a>` : `<span class="eyebrow"><i></i>${tr(subjects[group])}</span>`}
   <h1>${tr(item.name)}</h1><p>${tr(item.note)}</p></div>
   <div class="work">
    <section class="display">
      <div class="scope"><canvas id="screen" class="${draggable.has(id) ? 'drag' : ''}" aria-label="${tr(item.name)}"></canvas><output id="seeking" hidden></output></div>
      <div class="transport">
       ${btn('play', 'play')}${btn('step', 'step')}
       <input id="seek" type="range" min="0" max="${steps}" value="${t}" aria-label="${tr(stepLabel)}">
       <output id="frame" for="seek"></output>
       <select id="speed" aria-label="${tr(names.speed)}">${[0.25, 0.5, 1, 2, 4].map((v) => `<option value="${v}" ${v === 1 ? 'selected' : ''}>${v}×</option>`).join('')}</select>
      </div>
      <div id="readings"></div>
    </section>
    <aside><div class="control-head"><h2>${tr(names.controls)}</h2>${btn('reset', 'reset')}</div>
     <div class="sliders">${params
       .map(
         ({ name, min, max, step, choices }, i) => `<label class="control">
      <span>${tr(name)}</span>${
        choices
          ? `<select id="p${i}">${choices.map((s, k) => `<option value="${k}" ${k === values[i] ? 'selected' : ''}>${tr(s)}</option>`).join('')}</select>`
          : `<output for="p${i}" id="v${i}">${values[i]}</output><input type="range" min="${min}" max="${max}" step="${step}" value="${values[i]}" id="p${i}">`
      }
     </label>`,
       )
       .join('')}</div>
     <div class="actions">${hasDice ? `<button id="reroll">${icon('random')}${tr(dice)}</button>` : ''}
      <button id="share">${tr('Copy link|Kopiera länk|Αντιγραφή')}${icon('open')}</button></div>
     <small id="notice" role="status"></small>
    </aside>
    <section id="chart"><div><h2>${tr('Measurements|Mätningar|Μετρήσεις')}</h2><select id="metric" aria-label="${tr('Quantity|Storhet|Μέγεθος')}"></select></div>
     <canvas id="history"></canvas><div class="limits"><small id="limits"></small><small>${tr(stepLabel)} →</small></div></section>
   </div>
   <section class="notebook"><nav>${tabLabels.map((s, i) => `<button data-tab="${i}">${tr(s)}</button>`).join('')}</nav>
    <div id="lesson"></div>
   </section>
   <section class="related"><h2>${tr(moreLabel)}</h2>${group === biologyGroup ? `<a href="#cells"><i style="background:#6fdfc5"></i>${tr(cellTitle)} ${icon('open')}</a><a href="#muscles"><i style="background:${accents[biologyGroup]}"></i>${tr(atlasTitle)} ${icon('open')}</a>` : ''}${related(
     item,
   )
     .map(
       (next) =>
         `<a href="#${next.id}"><i style="background:${accents[next.group]}"></i>${tr(next.name)} ${icon('open')}</a>`,
     )
     .join('')}</section>`
  const canvas = $<HTMLCanvasElement>('screen'),
    g = graph(canvas)
  const seek = $<HTMLInputElement>('seek'),
    metric = $<HTMLSelectElement>('metric')
  const trace = $<HTMLCanvasElement>('history')
  trace.width = 960
  trace.height = 124
  const tc = trace.getContext('2d')!
  let model = item.model(values, random(seed)),
    history: Reading[][] = []
  // Evolving fields cannot jump straight to the requested frame. Replay them in
  // bounded chunks, yielding for paint, user input and cancellation between chunks.
  const chunk: Record<string, number> = { flow: 2, reaction: 10, sand: 8, ising: 28, boids: 24, gas: 35 }
  const budget = chunk[id] ?? steps
  let seekFrame = 0
  function stopSeek() {
    cancelAnimationFrame(seekFrame)
    seekFrame = 0
    $('seeking').hidden = true
  }
  function drawHistory() {
    const data = history.map((row) => Number(row[activeMetric]?.[1]))
    const finite = data.filter(Number.isFinite)
    $('chart').hidden = !finite.length
    if (finite.length < 2) {
      $('chart').hidden = true
      return
    }
    const lo = Math.min(...finite),
      hi = Math.max(...finite)
    tc.clearRect(0, 0, 960, 124)
    tc.beginPath()
    tc.lineWidth = 4
    tc.lineJoin = 'round'
    tc.strokeStyle = '#252337'
    data.forEach((v, i) => {
      if (Number.isFinite(v))
        tc.lineTo(
          (i * 952) / Math.max(1, data.length - 1) + 4,
          hi === lo ? 62 : 116 - ((v - lo) * 108) / (hi - lo),
        )
    })
    tc.stroke()
    $('limits').textContent = fmt(lo) + ' … ' + fmt(hi)
  }
  function updateMetrics() {
    if (!history.length || history.at(-1)?.some((row, i) => typeof row[1] !== typeof reader[i][1])) {
      const choices = reader
        .map(([label, val], i) => ({ label, i, val }))
        .filter((v) => typeof v.val === 'number')
      if (!choices.some((v) => v.i === activeMetric)) activeMetric = choices[0]?.i ?? 0
      metric.innerHTML = choices
        .map(
          ({ label, i }) =>
            `<option value="${i}" ${i === activeMetric ? 'selected' : ''}>${clean(tr(label))}</option>`,
        )
        .join('')
      $('readings').innerHTML = reader
        .map(
          ([label, , c]) =>
            `<div><span>${c ? `<i style="background:${c}"></i>` : ''}${clean(tr(label))}</span><b></b></div>`,
        )
        .join('')
    }
    $('readings')
      .querySelectorAll('b')
      .forEach((el, i) => {
        const value = reader[i][1]
        el.textContent = typeof value === 'number' ? fmt(value) : tr(value)
      })
  }
  function draw(record = true) {
    g.reset()
    reader = model(g, t)
    updateMetrics()
    if (record) history.push(reader)
    if (history.length > 450) history.shift()
    drawHistory()
    seek.value = String(t)
    $('frame').textContent = String(t) + '/' + steps
    $<HTMLButtonElement>('step').disabled = t === steps
  }
  function playButton() {
    const key = playing ? 'pause' : t === steps ? 'replay' : 'play'
    $('play').innerHTML = icon(key)
    $('play').setAttribute('aria-label', tr(names[key]))
    $('play').title = tr(names[key])
  }
  function pause() {
    stopSeek()
    playing = false
    cancelAnimationFrame(raf)
    playButton()
  }
  function animate(now: number) {
    if (!playing) return
    if (now - stamp >= 1000 / (item.fps * rate) - 1) {
      t = Math.min(t + 1, steps)
      draw()
      stamp = now
      if (t === steps) {
        pause()
        return
      }
    }
    raf = requestAnimationFrame(animate)
  }
  function rebuild() {
    stopSeek()
    model = item.model(values, random(seed))
    history = []
    const end = t
    const resume = playing
    if (end > budget) {
      pause()
      t = 0
      $('seeking').hidden = false
      function advance() {
        t = Math.min(t + budget, end)
        draw()
        $('seeking').textContent = tr(stepLabel) + ' ' + t + ' / ' + end
        if (t < end) seekFrame = requestAnimationFrame(advance)
        else {
          stopSeek()
          if (resume && t < steps) start()
          else playButton()
        }
      }
      advance()
    } else draw()
    playButton()
  }
  function start() {
    stopSeek()
    if (t === steps) {
      t = 0
      rebuild()
    }
    playing = true
    stamp = performance.now()
    playButton()
    raf = requestAnimationFrame(animate)
  }
  let redraw = 0
  function queue() {
    cancelAnimationFrame(redraw)
    redraw = requestAnimationFrame(() => {
      redraw = 0
      rebuild()
    })
  }
  function setValues() {
    params.forEach((v, i) => {
      const el = $<HTMLInputElement>('p' + i)
      if (v.visible) el.closest('label')!.hidden = !v.visible(values)
      el.value = String(values[i])
      if (!v.choices) $('v' + i).textContent = String(values[i])
    })
  }
  setValues()
  params.forEach((_, i) => {
    const control = $<HTMLInputElement>('p' + i)
    control.oninput = () => {
      values[i] = Number(control.value)
      if (!params[i].choices) $('v' + i).textContent = control.value
      if (params[i].choices) setValues()
      if (budget < steps && t > item.start) t = item.start
      if (tab === 3) lesson(0)
      queue()
    }
  })
  metric.onchange = () => {
    activeMetric = Number(metric.value)
    drawHistory()
  }
  $('play').onclick = () => (playing ? pause() : start())
  $('step').onclick = () => {
    pause()
    if (t < steps) t++
    draw()
    playButton()
  }
  $('speed').onchange = () => {
    rate = Number($<HTMLSelectElement>('speed').value)
  }
  $('reset').onclick = () => {
    pause()
    seed = 928
    t = 0
    values.splice(0, values.length, ...defaults(item))
    setValues()
    if (tab === 3) lesson(0)
    rate = 1
    $<HTMLSelectElement>('speed').value = '1'
    rebuild()
  }
  if (hasDice)
    $('reroll').onclick = () => {
      seed = (Math.random() * 4294967296) >>> 0
      if (tab === 3) lesson(0)
      rebuild()
    }
  seek.oninput = () => {
    t = Number(seek.value)
    pause()
    queue()
  }
  let dragging = false
  function drag(event: PointerEvent, first: boolean) {
    if (!g.drag) return
    const box = canvas.getBoundingClientRect()
    g.drag(
      ((event.clientX - box.left) * 600) / box.width,
      ((event.clientY - box.top) * 400) / box.height,
      first,
    )
    draw()
  }
  canvas.onpointerdown = (e) => {
    if (!g.drag) return
    pause()
    dragging = true
    canvas.setPointerCapture(e.pointerId)
    drag(e, true)
  }
  canvas.onlostpointercapture = () => {
    dragging = false
  }
  canvas.onpointermove = (e) => {
    if (dragging) drag(e, false)
  }
  const state = () => new URLSearchParams({ v: values.join(','), seed: String(seed), t: String(t) })
  $('share').onclick = async () => {
    const url = location.href.split('#')[0] + '#' + id + '?' + state()
    try {
      await navigator.clipboard.writeText(url)
      if (alive)
        $('notice').textContent = tr(
          'Link copied · parameters and step|Länk kopierad · parametrar och steg|Αντιγράφηκαν οι παράμετροι και το βήμα',
        )
    } catch {
      if (alive) $('notice').textContent = url
    }
  }
  function lesson(which: number) {
    tab = which
    const panel = $('lesson')
    app
      .querySelectorAll<HTMLButtonElement>('[data-tab]')
      .forEach((b, i) => b.setAttribute('aria-pressed', String(i === tab)))
    const extra = atlas.has(id)
      ? tr(
          'Blue bars are samples. Gold is the theoretical distribution, with continuous cumulative probabilities approximated numerically. For paired data, the graph and moments outside X × Y describe X. Tails may extend past the plot.|Blå staplar är stickprov. Gult är teori. Kontinuerlig fördelningsfunktion beräknas numeriskt. För par avser kurvor och moment utanför X × Y första variabeln. Svansar kan gå utanför bilden.|Μπλε οι παρατηρήσεις, χρυσή η θεωρία. Η συνεχής αθροιστική πιθανότητα υπολογίζεται αριθμητικά. Για ζεύγη οι καμπύλες και οι ροπές εκτός X × Y αφορούν το X. Οι ουρές ενδέχεται να εκτείνονται εκτός γραφήματος.',
        )
      : ''
    if (tab < 2) {
      panel.innerHTML = `<span class="kicker">${tr(levels[tab])}</span>
     ${tab ? `<pre class="equation">${clean(item.formula)}</pre><p>${tr(item.derivation ?? modelNotes[group])}</p>` : `<p>${tr(item.theory ?? item.note)}</p><p>${extra || tr(modelNotes[group])}</p>`}
     ${item.history ? `<p>${tr(item.history)}</p>` : ''}
     <a target="_blank" rel="noreferrer" href="${link}">${ref} ↗</a>`
    } else if (tab === 2) {
      panel.innerHTML = `<span class="kicker">${tr(levels[2])} · TypeScript</span><pre tabindex="0"></pre>`
      sourceFor(item).then(({ file, index }) => {
        if (!alive || tab !== 2) return
        const pre = panel.querySelector('pre')!
        const mark = document.createElement('mark')
        mark.textContent = file.slice(index, index + id.length + 2)
        pre.append(file.slice(0, index), mark, file.slice(index + id.length + 2))
        pre.scrollTop = mark.offsetTop - 25
      })
    } else prediction()
  }
  function prediction() {
    pause()
    const panel = $('lesson')
    const target = Math.min(
      budget * 5,
      t === steps ? Math.floor(steps / 2) : Math.min(steps, t + Math.max(1, Math.floor(steps / 5))),
    )
    const preview = graph(document.createElement('canvas'), 180)
    const result = item.model(values, random(seed))(preview, target)
    if (id === 'orbits' && values[1] === 3) {
      panel.textContent = tr(
        'Choose a physical measurement to take the quiz. Timings depend on the device.|Välj ett fysikaliskt mått för frågan. Tider beror på enheten.|Επίλεξε φυσικό μέγεθος για το κουίζ. Οι χρόνοι εξαρτώνται από τη συσκευή.',
      )
      return
    }
    const eligible = result
      .map(([, v], i) => (typeof v === 'number' && Number.isFinite(v) && v !== 0 ? i : -1))
      .filter((i) => i >= 0 && result[i][0] !== 'ms' && (!atlas.has(id) || i === 1 || i === 2))
    const chosen = eligible[Math.floor(Math.random() * eligible.length)] ?? 0
    const [label, value] = result[chosen]
    const actual = Number(value)
    const correct = Number.isFinite(actual) ? fmt(actual) : tr(String(value))
    const choices = [
      correct,
      fmt(Number.isFinite(actual) && actual ? actual * 0.5 : 1),
      fmt(Number.isFinite(actual) && actual ? actual * 1.5 : 2),
    ]
    const move = Math.floor(3 * Math.random())
    choices.push(...choices.splice(0, move))
    panel.innerHTML = `<b>${tr('Predict the reading at step|Förutsäg värdet vid steg|Πρόβλεψε την τιμή στο βήμα')} ${target}</b>
    <p>${clean(tr(label))} · ${tr('From the current parameter settings, before manual edits.|Från aktuella inställningar, före manuella ändringar.|Με τις τρέχουσες παραμέτρους, πριν από χειροκίνητες αλλαγές.')}</p>
    <div class="choices">${choices.map((c) => `<button>${clean(c)}</button>`).join('')}</div><p role="status"></p>`
    panel.querySelectorAll('button').forEach(
      (b) =>
        (b.onclick = () => {
          panel.querySelectorAll('button').forEach((btn) => {
            btn.disabled = true
            if (btn.textContent === correct) btn.style.background = '#75dfbb'
          })
          panel.querySelector('[role=status]')!.textContent =
            (b.textContent === correct ? tr('Correct|Rätt|Σωστά') : tr('Answer|Svar|Απάντηση')) +
            ' · ' +
            correct
          pause()
          t = target
          rebuild()
        }),
    )
  }
  app.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((b, i) => (b.onclick = () => lesson(i)))
  lesson(0)
  if (t > budget) rebuild()
  else {
    draw()
    playButton()
    if (playing) start()
  }
  return () => {
    alive = false
    cancelAnimationFrame(raf)
    cancelAnimationFrame(redraw)
    cancelAnimationFrame(seekFrame)
    return state()
  }
}
