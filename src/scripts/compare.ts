import { elements } from '../data/elements'
import { elementPhysicsByNumber as data } from '../data/element-physics'
import { ui, localizedCategories, localizedCrystals } from '../data/i18n'
import { $, t, lang, nameOf, numberText } from './explorer-ui'

export function compare(body: HTMLElement, n: number) {
  const strings = ui[lang()]
  const selection = [n, n === 26 ? 6 : 26]
  const label = (n: number) => t('Element ', 'Grundämne ', 'Στοιχείο ') + n
  const picker = (selected: number, i: number) => `<label><span>${nameOf(selected)} ▾</span>
    <select id="compare-${i}" aria-label="${label(i + 1)}">
      ${elements.map(({ number: n, symbol }) => `<option value="${n}" ${selected === n ? 'selected' : selection.includes(n) ? 'disabled' : ''}>${symbol} · ${nameOf(n)}</option>`).join('')}
    </select></label>`

  function row(title: string, value: (n: number) => string | number | null) {
    const values = selection.map(value)
    const max = Math.max(...values.map(v => typeof v === 'number' ? v : 0))
    return `<section><h3>${title}</h3><div class="columns">${values.map((v, i) =>
      `<div>${typeof v === 'number' ? numberText(v) : v ?? '—'}${typeof v === 'number' && max > 0
        ? `<div class="bar"><span style="width:${v * 100 / max}%;background:var(--${elements[selection[i] - 1].category})"></span></div>` : ''}</div>`
    ).join('')}</div></section>`
  }
  function draw() {
    const hasThree = selection.length === 3
    body.innerHTML = `<div class="comparison" style="--count:${selection.length}">
      <div class="comparison-head"><div class="columns">${selection.map((n, i) =>
        `<div style="--tint:var(--${elements[n - 1].category})"><b>${elements[n - 1].symbol}</b>${picker(n, i)}</div>`).join('')}</div>
        <button id="compare-count">${hasThree ? t('− Remove third', '− Ta bort tredje', '− Αφαίρεση τρίτου') : t('+ Add a third element', '+ Lägg till ett tredje ämne', '+ Προσθήκη τρίτου στοιχείου')}</button></div>
      ${row(strings.atomicNumber, n => n)}
      ${row(strings.atomicMass, n => {
        const mass = elements[n - 1].mass
        return Number.isFinite(Number(mass)) ? Number(mass) : mass
      })}
      ${row(strings.viewCategories, n => localizedCategories[lang()][elements[n - 1].category])}
      ${row(strings.at20, n => strings.phases[elements[n - 1].phase])}
      ${row(strings.density + ' · g/cm³', n => {
        const d = data[n].density
        return d ? d.value / (d.unit === 'g/L' ? 1000 : 1) : null
      })}
      ${row(t('Melting point', 'Smältpunkt', 'Σημείο τήξης') + ' · K', n => data[n].meltingK)}
      ${row(t('Boiling point', 'Kokpunkt', 'Σημείο βρασμού') + ' · K', n => data[n].meltingNote === 'sublimes' ? strings.sublimesAt + ' ' + data[n].boilingK : data[n].boilingK)}
      ${row(strings.ionizationEnergy + ' · eV', n => data[n].ionizationEv)}
      ${row(strings.electronConfig, n => data[n].electronConfig)}
      ${row(strings.crystalStructure, n => localizedCrystals[lang()][data[n].crystal])}
      <small>${t('Bars scale within each row. Brackets indicate an isotope mass number. A dash means unavailable or inapplicable.', 'Staplar jämförs radvis. Hakparentes visar en isotops masstal. Streck betyder att värdet saknas eller inte är tillämpligt.', 'Σύγκριση ανά σειρά. Οι αγκύλες δείχνουν μαζικό αριθμό ισοτόπου. Η παύλα δηλώνει μη διαθέσιμη ή μη εφαρμόσιμη τιμή.')}</small></div>`
    selection.forEach((_, i) => {
      const field = $<HTMLSelectElement>('compare-' + i)
      field.onchange = () => {
        selection[i] = Number(field.value)
        draw()
        $(field.id).focus({ preventScroll: true })
      }
    })
    $('compare-count').onclick = () => {
      if (hasThree) selection.pop()
      else selection.push([79, 8, 29].find(candidate => !selection.includes(candidate))!)
      draw()
      $(hasThree ? 'compare-count' : 'compare-2').focus({ preventScroll: true })
    }
  }
  draw()
}
