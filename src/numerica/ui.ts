import { local, Graph, type Lab, random } from './core.ts'
export const languages = ['en', 'sv', 'el']
export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
export const lang = () => languages.indexOf(document.documentElement.lang)
export const tr = (s: string) => local(s, lang())
export const clean = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
export const names = {
  all: 'All labs|Alla labb|Όλα τα εργαστήρια',
  open: 'Open experiment|Starta experiment|Άνοιγμα πειράματος',
  library: 'Experiments|Experiment|Πειράματα',
  controls: 'Parameters|Parametrar|Παράμετροι',
  reset: 'Reset|Återställ|Επαναφορά',
  play: 'Play|Spela|Έναρξη',
  pause: 'Pause|Pausa|Παύση',
  replay: 'Replay|Spela igen|Επανάληψη',
  step: 'Step forward|Stega framåt|Βήμα μπροστά',
  speed: 'Playback speed|Uppspelningshastighet|Ταχύτητα αναπαραγωγής',
  next: 'Next experiment|Nästa experiment|Επόμενο πείραμα',
  prev: 'Previous experiment|Föregående experiment|Προηγούμενο πείραμα',
  chart: 'Simulation|Simulering|Προσομοίωση',
  atlas: 'Distribution atlas|Fördelningsatlas|Άτλας κατανομών',
}
const paths = {
  play: 'M7 4L20 12 7 20Z',
  pause: 'M6 4H9V20H6ZM15 4H18V20H15Z',
  replay: 'M3 11a9 9 0 1 1 3 8M3 4v7h7',
  reset: 'M3 11a9 9 0 1 1 3 8M3 4v7h7',
  step: 'M5 5 15 12 5 19ZM19 5v14',
  next: 'M4 12h16m-7-7 7 7-7 7',
  prev: 'M20 12H4m7-7-7 7 7 7',
  open: 'M5 19 19 5M6 5h13v13',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6',
  random: 'M3 6h2c6 0 8 12 14 12h3m-4-4 4 4-4 4M3 18h2q2 0 4-3m6-7q2-2 4-2h3m-4-4 4 4-4 4',
}
export function icon(name: keyof typeof paths) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="${name === 'pause' || name === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
}
export function btn(key: keyof typeof paths & keyof typeof names, id: string) {
  return `<button type="button" class="icon" id="${id}" aria-label="${tr(names[key])}" title="${tr(names[key])}">${icon(key)}</button>`
}
export function graph(canvas: HTMLCanvasElement, width = 1200) {
  canvas.width = width
  canvas.height = (width * 2) / 3
  const ctx = canvas.getContext('2d')!
  ctx.setTransform(width / 600, 0, 0, width / 600, 0, 0)
  const g = new Graph(ctx, lang())
  g.reset()
  return g
}
export const defaults = (item: Lab) => item.params.map((x) => x.value)
export const initial = (item: Lab) => item.model(defaults(item), random(928))
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const prefs = 'periodic-table-language'
export const escapeCode = (s: string) => clean(s).replaceAll('\n', '<br>')
