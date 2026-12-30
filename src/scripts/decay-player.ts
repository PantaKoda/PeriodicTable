import { transitions, pathFrom } from '../data/decay'
import { elements } from '../data/elements'
import { $, t, nameOf, numberText, source } from './explorer-ui'

const elementOf = (id: string) => elements.find(el => el.symbol === id.split('-')[0])!
const mode = (id: string) => transitions[id] && elementOf(id).number > elementOf(transitions[id][2]).number ? 'α' : 'β⁻'
// Draw a lifetime for one atom from the exponential distribution, in half-lives.
const lifetime = () => -Math.log2(1 - Math.random())
const timeUnit = (unit: string) => {
  const years = t('years', 'år', 'έτη')
  if (unit === 'Gy') return t('billion', 'miljarder', 'δισ.') + ' ' + years
  if (unit === 'My') return t('million', 'miljoner', 'εκατ.') + ' ' + years
  if (unit === 'ky') return t('thousand', 'tusen', 'χιλ.') + ' ' + years
  return unit === 'y' ? years : unit
}

export function decayPlayer(body: HTMLElement, n: number) {
  const options = Object.keys(transitions)
  const first = options.find(id => elementOf(id).number === n) ?? 'U-238'
  body.innerHTML = `<select id="isotope" aria-label="${t('Starting isotope', 'Startisotop', 'Αρχικό ισότοπο')}">
      ${options.map(id => `<option ${id === first ? 'selected' : ''} value="${id}">${id} · ${nameOf(elementOf(id).number)}</option>`).join('')}</select>
    <div class="decay-stage" aria-live="polite" id="decay-stage"></div>
    <div class="decay-controls"><button id="run-decay" class="primary"></button>
      <button id="advance">${t('Step', 'Steg', 'Βήμα')} →</button>
      <select id="rate" aria-label="${t('Speed', 'Hastighet', 'Ταχύτητα')}"><option value="0.25">¼×</option><option value="1" selected>1×</option><option value="2">2×</option><option value="5">5×</option></select>
    </div>
    <div id="chain"></div>
    <small>${t('Follow one atom along a common path. Decay times are random. At 1× each half-life takes two seconds, with a brief pause between steps. Other branches are omitted.',
      'Följ en atom längs en vanlig sönderfallskedja. Tidpunkten är slumpmässig. Vid 1× tar varje halveringstid två sekunder med kort paus mellan stegen. Andra grenar visas inte.',
      'Ακολουθήστε ένα άτομο σε μια συνήθη διαδρομή. Ο χρόνος διάσπασης είναι τυχαίος. Στο 1× κάθε χρόνος ημιζωής διαρκεί δύο δευτερόλεπτα με σύντομη παύση μεταξύ βημάτων. Άλλοι κλάδοι παραλείπονται.')}</small>
    <small>α · −2p, −2n　 β⁻ · n → p　 ${source('https://doi.org/10.1088/1674-1137/abddae', 'NUBASE2020')}</small>`

  const play = $('run-decay')
  const advance = $<HTMLButtonElement>('advance')
  const rate = $<HTMLSelectElement>('rate')
  const isotope = $<HTMLSelectElement>('isotope')
  let path = pathFrom(first)
  let index = 0
  let elapsed = 0
  let delay = 0
  let until = lifetime()
  let running = false
  let timer: number | undefined
  function labels() {
    advance.disabled = index === path.length - 1
    play.textContent = advance.disabled ? t('Restart', 'Börja om', 'Ξανά') : running ? t('Pause', 'Pausa', 'Παύση') : t('Play', 'Spela', 'Έναρξη')
  }
  function draw() {
    const id = path[index]
    const el = elementOf(id)
    const next = transitions[id]
    const half = t('Half-life', 'Halveringstid', 'Ημιζωή')
    $('decay-stage').innerHTML = `<div class="nuclide" style="background:var(--${el.category})"><b>${id}</b>${nameOf(el.number)}</div>
      <div>${next ? `${half}<strong>${numberText(next[0])} ${timeUnit(next[1])}</strong>${mode(id)} → ${next[2]}` : `<strong>${t('Stable', 'Stabil', 'Σταθερό')}</strong>`}</div>
      <div class="age" ${next ? '' : 'hidden'}>${t('Time in this state', 'Tid i detta tillstånd', 'Χρόνος σε αυτή την κατάσταση')} · <span id="age">0 ${next ? timeUnit(next[1]) : ''}</span></div>`
    $('chain').innerHTML = path.map((item, i) =>
      `<button data-index="${i}" aria-pressed="${i === index}">${item}</button>${i < path.length - 1 ? `<span>${mode(item)}→</span>` : ''}`).join('')
    labels()
  }
  function jump(i: number) {
    index = i
    elapsed = 0
    until = lifetime()
    delay = 0.6
    if (index === path.length - 1) pause()
    draw()
  }
  function pause() {
    running = false
    window.clearInterval(timer)
    labels()
  }
  isotope.onchange = () => {
    pause()
    path = pathFrom(isotope.value)
    jump(0)
  }
  advance.onclick = () => { pause(); jump(index + 1) }
  $('chain').onclick = event => {
    const button = (event.target as Element).closest('button')
    if (!button) return
    pause()
    jump(Number(button.dataset.index))
    $('chain').querySelector<HTMLButtonElement>('[aria-pressed=true]')?.focus({ preventScroll: true })
  }
  play.onclick = () => {
    if (running) return pause()
    if (index === path.length - 1) jump(0)
    running = true
    labels()
    timer = window.setInterval(() => {
      if (delay > 0) { delay -= 0.05; return }
      elapsed += 0.025 * Number(rate.value)
      if (elapsed >= until) return jump(index + 1)
      const [half, unit] = transitions[path[index]]
      $('age').textContent = numberText(Number((half * elapsed).toPrecision(3))) + ' ' + timeUnit(unit)
    }, 50)
  }
  draw()
  return () => window.clearInterval(timer)
}
