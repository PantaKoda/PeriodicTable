import { elements } from '../data/elements'
import { getElementName, type Language } from '../data/i18n'

export const lang = () => document.documentElement.lang as Language
export const t = (en: string, sv: string, el: string) => ({ en, sv, el })[lang()]
export const local = (labels: string[]) => t(labels[0], labels[1], labels[2])
export const nameOf = (n: number) => getElementName(elements[n - 1], lang())
export const numberText = (n: number) => n.toLocaleString(lang(), { maximumSignificantDigits: 6 })
export const source = (url: string, label: string) => `<a href="${url}" target="_blank" rel="noreferrer">${label} ↗</a>`
export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T

export const tools = {
  heat: ['Temperature', 'Temperatur', 'Θερμοκρασία'],
  abundance: ['Abundance', 'Förekomst', 'Αφθονία'],
  objects: ['Everyday objects', 'Vardagsföremål', 'Αντικείμενα'],
  roots: ['Name origins', 'Namnens ursprung', 'Προέλευση ονομάτων'],
  atom: ['3D atoms', 'Atomer i 3D', 'Άτομα σε 3D'],
  decay: ['Radioactive decay', 'Radioaktivt sönderfall', 'Ραδιενεργός διάσπαση'],
  compare: ['Compare', 'Jämför', 'Σύγκριση'],
  photos: ['Photo gallery', 'Fotogalleri', 'Φωτογραφίες'],
  quiz: ['Guess the element', 'Gissa grundämnet', 'Μάντεψε το στοιχείο'],
  records: ['Element records', 'Grundämnesrekord', 'Ρεκόρ στοιχείων'],
  today: ['Element of the day', 'Dagens grundämne', 'Στοιχείο της ημέρας'],
}
export type Tool = keyof typeof tools
export const maps = ['heat', 'abundance', 'objects', 'roots'] as const
export type MapMode = (typeof maps)[number]
export type View = 'categories' | 'cosmic' | MapMode
export const isMap = (view: View): view is MapMode => view !== 'categories' && view !== 'cosmic'
export const exploreLabel = () => t('Explore', 'Utforska', 'Εξερεύνηση')
export const closeLabel = () => t('Close', 'Stäng', 'Κλείσιμο')
export const theme = {
  heat: '#ff9468', abundance: '#65d6b8', objects: '#72ccfb', roots: '#f6abd8',
  atom: '#b59cff', decay: '#a4e980', compare: '#ffda54', photos: '#76d4ea',
  quiz: '#ffa080', records: '#ffcc51', today: '#ffda54',
}

// Line drawings share the same stroke and inset as the two main view buttons.
const drawings = {
  heat: '<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0ZM12 9v9m6-12h2m-2 4h2"/><circle cx="12" cy="18" r="1.5" fill="currentColor"/>',
  abundance: '<circle cx="12" cy="12" r="10"/><path d="m3 8 6 1 2-3-1-3m-7 9 5 2 2 6m5 1-1-4-3-4 3-4 3 1 2-4m-2 4 5 2"/>',
  objects: '<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 5h4m-3 14h2M8 9l8 6m-8-2 3 2"/>',
  roots: '<path d="M6 4c4 0 4 2 6 2s2-2 9-2v15c-5 0-5 2-9 2s-4-2-9-2V4Zm6 2v15M6 9l3 1m-3 3 3 1m6-4 3-1m-3 5 3-1"/>',
  atom: '<ellipse cx="12" cy="12" rx="4" ry="11" transform="rotate(42 12 12)"/><ellipse cx="12" cy="12" rx="4" ry="11" transform="rotate(-42 12 12)"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  decay: '<circle cx="12" cy="12" r="1.1" fill="currentColor"/><path d="M2 12a10 10 0 0 1 5-8.66l3 5.2A4 4 0 0 0 8 12Zm20 0a10 10 0 0 0-5-8.66l-3 5.2A4 4 0 0 1 16 12ZM7 20.66a10 10 0 0 0 10 0l-3-5.2a4 4 0 0 1-4 0Z" fill="currentColor"/>',
  compare: '<path d="M3 7h17m-5-5 5 5-5 5m6 5H4m5 5-5-5 5-5"/>',
  photos: '<path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4"/>',
  quiz: '<path d="M8 8a4 4 0 1 1 6 3.5q-2 1-2 3m0 4v.5"/><circle cx="12" cy="12" r="11"/>',
  records: '<path d="M6 3h12v5c0 11-12 11-12 0ZM6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 4v5m-5 0h10"/>',
  today: '<path d="m12 2 3 7 7 .3-5.7 5 2 7.3-6.3-4-6.3 4 2-7.3-5.7-5L9 9Z"/>',
}
export function icon(key: Tool) {
  return `<svg width="23" height="23" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${drawings[key]}</svg>`
}

export function picker(selected: number, id = 'tool-element', allowed = elements, label = t('Element', 'Grundämne', 'Στοιχείο')) {
  return `<select id="${id}" aria-label="${label}">${allowed.map(({ number: n, symbol }) =>
    `<option value="${n}" ${n === selected ? 'selected' : ''}>${symbol} · ${nameOf(n)}</option>`
  ).join('')}</select>`
}
