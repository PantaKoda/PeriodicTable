import { elements } from '../data/elements'
import { elementPhysicsByNumber } from '../data/element-physics'
import { getElementFact, localizedCategories, ui } from '../data/i18n'
import { $, lang, t, nameOf } from './explorer-ui'

function shuffle<T>(values: T[]) {
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[values[i], values[j]] = [values[j], values[i]]
  }
  return values
}

export function quiz(body: HTMLElement) {
  const strings = ui[lang()]
  const rounds = 5
  const scoreLabel = t('Score', 'Poäng', 'Σκορ')
  let deck = shuffle([...elements])
  let round = 0
  let score = 0

  function play() {
    const target = deck[round]
    const answers = shuffle([target, ...shuffle(elements.filter(el => el !== target)).slice(0, 3)])
    const clues = [
      localizedCategories[lang()][target.category],
      strings.period + ' ' + target.period + (target.group ? ' · ' + strings.group + ' ' + target.group : ''),
      elementPhysicsByNumber[target.number].electronConfig,
      strings.atomicNumber + ' ' + target.number,
      target.symbol,
    ]
    let revealed = 1
    body.innerHTML = `<div class="game">
      <div class="game-status"><span>${t('Round', 'Runda', 'Γύρος')} ${round + 1} / ${rounds}</span><b>${scoreLabel} · ${score}</b></div>
      <div class="mystery"><strong>?</strong><ol id="clues" aria-live="polite"><li>${clues[0]}</li></ol></div>
      <div id="answers">${answers.map(a => `<button>${nameOf(a.number)}</button>`).join('')}</div>
      <p id="outcome" role="status"></p><button class="primary" id="hint"></button></div>`
    const hint = $<HTMLButtonElement>('hint')
    const update = () => {
      const points = clues.length - revealed + 1
      hint.textContent = t('Another clue', 'En ledtråd till', 'Άλλο στοιχείο') + ' · ' +
        t('worth ', 'värde ', 'αξία ') + points + ' → ' + (points - 1)
      hint.hidden = revealed === clues.length
    }
    update()
    hint.onclick = () => {
      const li = document.createElement('li')
      li.textContent = clues[revealed++]
      $('clues').append(li)
      update()
      if (hint.hidden) buttons[0].focus()
    }
    const buttons = Array.from(body.querySelectorAll<HTMLButtonElement>('#answers button'))
    buttons.forEach((button, i) => {
      button.onclick = () => {
        const points = answers[i] === target ? clues.length - revealed + 1 : 0
        score += points
        buttons.forEach((b, j) => {
          b.disabled = true
          if (answers[j] === target) b.classList.add('right')
          else if (i === j) b.classList.add('wrong')
        })
        body.querySelector('.mystery strong')!.textContent = target.symbol
        body.querySelector('.game-status b')!.textContent = scoreLabel + ' · ' + score
        $('outcome').textContent = (points ? t('Correct!', 'Rätt!', 'Σωστά!') : t('Answer', 'Svar', 'Απάντηση')) +
          ' ' + nameOf(target.number) + ' (+' + points + '). ' + getElementFact(target, lang())
        round++
        hint.hidden = false
        hint.textContent = round === rounds ? score + ' / 25 · ' + t('Play again', 'Spela igen', 'Παίξε ξανά') : t('Next round →', 'Nästa runda →', 'Επόμενος γύρος →')
        hint.onclick = () => {
          if (round === rounds) {
            deck = shuffle([...elements])
            round = score = 0
          }
          play()
          $('tool-heading').focus()
        }
        hint.focus()
      }
    })
  }
  play()
}
