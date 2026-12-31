import { $, graph, btn, icon, languages, names, prefs, tr, initial, reduced } from './ui'
import { accents, subjects } from './core.ts'
import { biology, biologyGroup } from './biology'
import { labs, catalog, atlas, byId, featured } from './catalog'
import { experiment } from './player'
import { attachPromo, musclePromo, muscleAtlas } from './muscleAtlas'
import { cellsPromo, filterCells, cellAtlas } from './cellAtlas'

const app = $('app')
const language = $<HTMLSelectElement>('lang')
let section = -1,
  query = '',
  limit = 12,
  hero = 0,
  biologyHero = 0
let destroy: () => URLSearchParams | void = () => {}
let previousScroll = 0
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replaceAll('ς', 'σ')
const aliases: Record<string, string> = {
  gas: 'thermodynamics temperature Maxwell Boltzmann ideal mixing molecular',
  regression: 'Anscombe quartet linear outliers',
  pendulum: 'Lagrangian mechanics chaotic',
  gravity: 'three body problem chaos gravitational',
  stiff: 'ODE differential equations explicit implicit',
  heart: 'anatomy physiology cardiovascular cardiac output heartbeat stroke volume pulse systole diastole',
  lungs: 'respiration pulmonary alveolar ventilation',
  vessels: 'blood circulation pressure artery Poiseuille',
  oxygen: 'hemoglobin haemoglobin saturation red blood cells Hill oxygen dissociation',
  neuron: 'nerve axon myelin action potential nervous system',
  reflex: 'patellar reflex spinal cord nervous system sensory motor',
  vision: 'sight optics lens accommodation retina',
  hearing: 'sound ear pitch frequency hair cells',
  kidneys: 'renal nephron water balance urine GFR',
  muscle: 'force elbow biomechanics joint torque',
  'heat-balance': 'body temperature thermoregulation sweat',
  sleep: 'circadian rhythm sleep wake cycle',
  inference: 'hypothesis test power significance confidence',
  diffusion: 'brownian motion random walks heat equation PDE finite difference',
  ising: 'thermodynamics statistical mechanics Metropolis magnetism',
  flow: 'lattice Boltzmann Navier Stokes Reynolds fluid dynamics obstacle',
  slits: 'quantum double slit interference detection',
  states: 'quantum harmonic oscillator',
  hydrogen: 'quantum wavefunction',
  schrodinger: 'Schrodinger quantum tunneling',
  orbits: 'Euler Verlet Runge Kutta symplectic numerical integration energy',
  optimize: 'genetic algorithms simulated annealing gradient descent',
  quadrature: 'Monte Carlo Simpson trapezoid Gaussian',
  roots: 'Newton Raphson secant bisection',
  fourier: 'transform harmonics DFT',
  multiple: 'multiple testing correlations P hacking',
  clt: 'central limit theorem',
  markov: 'chains stochastic equilibrium',
  bayes: 'Bayesian inference posterior',
  clusters: 'clustering k means hierarchical DBSCAN',
  walks: 'random walks 3D simulation',
}
const heroNames = [
  'Inside a heartbeat|Ett hjärtslag inifrån|Μέσα σε έναν καρδιακό παλμό',
  'The butterfly effect|Fjärilseffekten|Το φαινόμενο της πεταλούδας',
  'One orbit, four solvers|En bana, fyra metoder|Μία τροχιά, τέσσερις μέθοδοι',
  'The Galton board|Galtonbrädet|Ο πίνακας Galton',
  'Build a wave|Bygg en våg|Σύνθεσε ένα κύμα',
  'Double pendulum|Dubbelpendel|Διπλό εκκρεμές',
  'Same line, different data|Samma linje, olika data|Ίδια ευθεία, άλλα δεδομένα',
]
const heroNotes = [
  'Follow blood through four chambers. Change the rhythm or the volume of each beat and see how much blood the heart pumps in a minute.|Följ blodet genom hjärtats fyra rum. Ändra pulsen eller slagvolymen och se hur mycket blod hjärtat pumpar på en minut.|Ακολούθησε το αίμα στις τέσσερις κοιλότητες. Άλλαξε τον ρυθμό ή τον όγκο κάθε παλμού και δες πόσο αίμα αντλεί η καρδιά σε ένα λεπτό.',
  'Two paths start almost together. Change their initial separation and see when the difference takes over.|Två banor startar nästan lika. Ändra avståndet i början och se när skillnaden tar över.|Δύο τροχιές ξεκινούν σχεδόν μαζί. Άλλαξε την αρχική απόσταση και δες πότε κυριαρχεί η διαφορά.',
  'Can a numerical method throw a planet out of orbit? Increase the time step to find out.|Kan en numerisk metod kasta en planet ur sin bana? Öka tidssteget och se.|Μπορεί μια αριθμητική μέθοδος να εκτροχιάσει έναν πλανήτη; Αύξησε το χρονικό βήμα.',
  'Drop thousands of balls and trace a distribution back to a series of left and right turns.|Släpp tusentals kulor och se en fördelning växa fram från vägval åt höger och vänster.|Ρίξε χιλιάδες μπάλες και δες πώς οι στροφές δεξιά και αριστερά δημιουργούν μια κατανομή.',
  'Add sine waves one at a time. Watch sharp edges emerge and inspect the frequencies behind them.|Lägg till sinusvågor en i taget. Se skarpa kanter växa fram och granska frekvenserna.|Πρόσθεσε ημιτονοειδή κύματα. Δες πώς προκύπτουν οι απότομες ακμές και ποιες συχνότητες τις σχηματίζουν.',
  'Try to keep two swinging pendulums in sync. Even a tenth of a degree can change the outcome.|Försök hålla två pendlar i takt. En tiondels grad kan ändra förloppet.|Κράτησε δύο εκκρεμή συγχρονισμένα. Ακόμη και ένα δέκατο της μοίρας μπορεί να αλλάξει το αποτέλεσμα.',
  'Drag the points in Anscombe’s quartet. See how the same summary statistics can hide very different shapes.|Dra i punkterna i Anscombes kvartett. Se hur samma statistik kan dölja helt olika former.|Σύρε τα σημεία στην τετράδα Anscombe. Ίδια στατιστικά μέτρα μπορούν να κρύβουν πολύ διαφορετικά σχήματα.',
]
function home() {
  document.title = 'Numerica · ' + tr(names.library)
  const atlasIndex = subjects.length
  const topics = [
    -1,
    biologyGroup,
    ...subjects.map((_, i) => i).filter((i) => i !== biologyGroup),
    atlasIndex,
  ]
  const topicName = (index: number) =>
    index === -1 ? names.all : index === atlasIndex ? names.atlas : subjects[index]
  app.innerHTML = `<section id="feature"></section>
 <div id="library">
  <div class="library-head"><h2>${tr(names.library)} <span id="total"></span></h2>
   <label class="search">${icon('search')}<input type="search" id="search" placeholder="${tr('Search experiments…|Sök experiment…|Αναζήτηση πειραμάτων…')}" aria-label="${tr(names.library)}"></label>
  </div>
  <div id="topics">${topics.map((i) => `<button data-index="${i}" style="--chip:${accents[i] ?? '#ffd456'}">${i >= 0 ? '<i></i>' : ''}${tr(topicName(i))}</button>`).join('')}</div>
  <div class="bio-guides">${cellsPromo()}${musclePromo()}</div>
  <div id="grid"></div><button id="more"></button>
 </div>`
  let frame = 0,
    stopped = reduced(),
    observer: IntersectionObserver | undefined
  function feature() {
    cancelAnimationFrame(frame)
    const showBiology = section === biologyGroup
    const index = showBiology ? biologyHero : hero
    const count = showBiology ? biology.length : featured.length
    const item = showBiology ? biology[index] : byId[featured[index]]
    const title = showBiology ? item.name : heroNames[hero]
    const note = showBiology && index > 0 ? item.note : heroNotes[showBiology ? 0 : hero]
    const box = $('feature')
    box.style.setProperty('--tone', accents[item.group])
    box.innerHTML = `<div class="hero-copy">
    <span class="eyebrow"><i></i>${tr(subjects[item.group])}</span>
    <h1>${tr(title)}</h1>
    <p>${tr(note)}</p>
    <a class="push" href="#${item.id}">${tr(names.open)}${icon('open')}</a></div>
    <div class="hero-image"><canvas id="demo" aria-label="${tr(item.name)}"></canvas><div class="demo-nav">
    ${btn('pause', 'hold')}<span>${String(index + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}</span>${btn('prev', 'previous')}${btn('next', 'next')}</div></div>`
    const g = graph($<HTMLCanvasElement>('demo'))
    let t = showBiology ? item.start : [item.start, 682, 155, 60, 8, 194, 3][hero],
      run = initial(item),
      last = 0
    function draw() {
      g.reset()
      run(g, t)
    }
    function tick(now: number) {
      if (now - last > 1000 / item.fps && box.getBoundingClientRect().bottom > 0) {
        last = now
        t++
        if (t > item.steps) {
          t = item.group === biologyGroup ? 0 : item.start
          run = initial(item)
        }
        draw()
      }
      frame = requestAnimationFrame(tick)
    }
    function toggle() {
      const key = stopped ? 'play' : 'pause'
      $('hold').innerHTML = icon(key)
      $('hold').setAttribute('aria-label', tr(names[key]))
      $('hold').title = tr(names[key])
      cancelAnimationFrame(frame)
      if (!stopped) frame = requestAnimationFrame(tick)
    }
    draw()
    toggle()
    $('hold').onclick = () => {
      stopped = !stopped
      toggle()
    }
    function jump(dir: number, id: string) {
      if (showBiology) biologyHero = (index + dir + count) % count
      else hero = (index + dir + count) % count
      feature()
      $(id).focus({ preventScroll: true })
    }
    $('previous').onclick = () => jump(-1, 'previous')
    $('next').onclick = () => jump(1, 'next')
  }
  let showingBiology: boolean | undefined
  const input = $<HTMLInputElement>('search')
  input.value = query
  const grid = $('grid')
  const promo = attachPromo()
  const buttons = Array.from($('topics').querySelectorAll('button'))
  function filter() {
    if (showingBiology !== (section === biologyGroup)) {
      showingBiology = section === biologyGroup
      feature()
    }
    const words = normalize(query).trim().split(/\s+/)
    const showPromo = promo(section === -1 || section === biologyGroup, words)
    const showCells = filterCells(section === -1 || section === biologyGroup, words)
    const results = catalog.filter((i) => {
      if (section === atlasIndex ? !atlas.has(i.id) : section !== -1 && section !== i.group) return false
      const text = normalize(
        [
          i.name,
          i.id,
          i.note,
          i.history ?? '',
          aliases[i.id] ?? '',
          subjects[i.group],
          ...i.params.flatMap((x) => [x.name, ...(x.choices ?? [])]),
        ].join(' '),
      )
      return words.every((w) => text.includes(w))
    })
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(topics[i] === section)))
    if (section === biologyGroup && location.hash !== '#biology') history.replaceState(null, '', '#biology')
    if (section !== biologyGroup && location.hash === '#biology') history.replaceState(null, '', '#home')
    $('total').textContent = String(results.length + Number(showPromo) + Number(showCells))
    const more = $('more')
    more.hidden = limit >= results.length && (results.length > 0 || showPromo || showCells)
    more.textContent = results.length
      ? tr('Show more|Visa fler|Περισσότερα') + ' ↓'
      : tr('No match · Reset search|Inga träffar · Rensa|Χωρίς αποτέλεσμα · Καθαρισμός')
    more.onclick = () => {
      if (results.length) limit += 18
      else {
        section = -1
        query = ''
        input.value = ''
        limit = 12
      }
      filter()
      grid.querySelectorAll('a')[Math.max(0, limit - 18)]?.focus({ preventScroll: true })
    }
    observer?.disconnect()
    grid.innerHTML = results
      .slice(0, limit)
      .map(
        (item) => `<a class="tile" href="#${item.id}" style="--tone:${accents[item.group]}">
     <canvas data-key="${item.id}" aria-hidden="true"></canvas>
     <div><small>${tr(subjects[item.group])}</small><h3>${tr(item.name)}</h3></div>${icon('open')}</a>`,
      )
      .join('')
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            const canvas = entry.target as HTMLCanvasElement
            observer?.unobserve(canvas)
            const item = byId[canvas.dataset.key!]
            const g = graph(canvas, 300)
            const t =
              item.id === 'flow'
                ? 45
                : Math.min(item.steps, Math.max(item.start, Math.round(item.steps * 0.24)))
            initial(item)(g, t)
          }
      },
      { rootMargin: '180px' },
    )
    grid.querySelectorAll('canvas').forEach((c) => observer!.observe(c))
  }
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        section = topics[i]
        limit = 12
        filter()
        b.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      }),
  )
  input.oninput = () => {
    limit = 12
    query = input.value
    filter()
  }
  filter()
  buttons[topics.indexOf(section)].scrollIntoView({ block: 'nearest', inline: 'nearest' })
  return () => {
    previousScroll = window.scrollY
    cancelAnimationFrame(frame)
    observer?.disconnect()
  }
}

function render(keepState = false) {
  const current = destroy()
  const code = language.value
  document.documentElement.lang = code
  $('locale-label').textContent = code.toUpperCase()
  language.setAttribute('aria-label', tr('Language|Språk|Γλώσσα'))
  $('chemistry').textContent = $('chemistry-link').textContent =
    tr('Periodic Table|Periodiska systemet|Περιοδικός πίνακας') + ' ↗'
  const [id, search] = location.hash.slice(1).split('?')
  const item = labs.find((i) => i.id === id)
  if (id === 'muscles' || id === 'cells') {
    const atlasView = id === 'cells' ? cellAtlas : muscleAtlas
    destroy = atlasView(app, keepState && current ? current : new URLSearchParams(search))
    window.scrollTo(0, 0)
  } else if (item) {
    document.title = tr(item.name) + ' · Numerica'
    destroy = experiment(app, item, keepState && current ? current : new URLSearchParams(search))
    window.scrollTo(0, 0)
  } else {
    if (id === 'biology' && section !== biologyGroup) {
      section = biologyGroup
      biologyHero = 0
      limit = 12
      query = ''
      previousScroll = 0
    }
    if (id === 'home' && section === biologyGroup) section = -1
    destroy = home()
    window.scrollTo(0, previousScroll)
  }
}
language.onchange = () => {
  try {
    localStorage.setItem(prefs, language.value)
  } catch {}
  render(true)
}
try {
  const s = localStorage.getItem(prefs)
  if (s && languages.includes(s)) language.value = s
} catch {}
history.scrollRestoration = 'manual'
window.addEventListener('hashchange', () => render())
render()
