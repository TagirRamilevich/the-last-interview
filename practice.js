import { lang, tr } from './language.js';

const lessons = [
  [
    'sql-sobesedovanie/group-by-having',
    'sql-sobesedovanie/null-i-sravneniya',
    'sql-sobesedovanie/null-i-sravneniya',
  ],
  [
    'python-sobesedovanie/tipy-dannyh-python',
    'python-sobesedovanie/tipy-dannyh-python',
    'python-sobesedovanie',
  ],
  [
    'statistika-sobesedovanie/vybrosy-i-anomalii',
    'statistika-sobesedovanie/opisatelnaya-statistika',
    'statistika-sobesedovanie/korrelyaciya-i-prichinnost',
  ],
  [
    'statistika-sobesedovanie/raspredeleniya',
    'statistika-sobesedovanie/raspredeleniya',
    'statistika-sobesedovanie/raspredeleniya',
  ],
  [
    'sql-sobesedovanie/join',
    'sql-sobesedovanie/okonnye-funkcii',
    'sql-sobesedovanie/union-i-union-all',
  ],
  [
    'ab-testirovanie-sobesedovanie/razmer-vyborki',
    'ab-testirovanie-sobesedovanie/oshibki-pervogo-vtorogo-roda',
    'ab-testirovanie-sobesedovanie/metriki-eksperimenta',
  ],
];
const $ = (id) => document.getElementById(id);
export function practiceSession() {
  const missed = [];
  let index = 0,
    answer = null;
  function render() {
    const ru = lang === 'ru';
    const { q, good, bad, note, topic, variant, timedOut, goodFirst } =
      missed[index];
    $('label').textContent =
      (ru ? 'КАРЬЕРНИК   /   РАЗБОР ' : 'KARIERNIK   /   REVIEW ') +
      (index + 1) +
      ' / ' +
      missed.length;
    $('headline').textContent = ru ? 'Без таймера.' : 'No timer.';
    $('copy').textContent = tr(q);
    const choices = $('choices');
    choices.replaceChildren();
    for (const option of goodFirst ? [good, bad] : [bad, good]) {
      const btn = document.createElement('button');
      btn.textContent = tr(option);
      btn.disabled = answer !== null;
      if (answer !== null) {
        if (option === good) btn.className = 'correct';
        else if (option === answer) btn.className = 'incorrect';
      }
      btn.onclick = () => {
        answer = option;
        render();
        $('next').focus({ preventScroll: true });
      };
      choices.append(btn);
    }
    $('explanation').textContent =
      answer === null
        ? timedOut
          ? ru
            ? 'Время вышло. Попробуй ещё раз в своём темпе.'
            : 'Time ran out. Try again at your own pace.'
          : (ru ? 'В игре ты выбрал ' : 'Your first answer was ') +
            tr(bad) +
            '.'
        : (answer === good
            ? ru
              ? 'Верно. '
              : 'Correct. '
            : (ru ? 'Правильный ответ — ' : 'Correct answer — ') +
              tr(good) +
              '. ') + tr(note);
    $('next').hidden = answer === null;
    $('next').textContent =
      index + 1 < missed.length
        ? ru
          ? 'СЛЕДУЮЩИЙ ВОПРОС →'
          : 'NEXT QUESTION →'
        : ru
          ? 'К РЕЗУЛЬТАТАМ'
          : 'BACK TO REPORT';
    $('back').hidden = answer !== null && index === missed.length - 1;
    $('back').textContent = ru ? 'К результатам' : 'Back to report';
    $('lesson').hidden = answer === null;
    $('lesson').textContent = ru
      ? 'Разобрать тему в Карьернике ↗'
      : 'Study this topic in Russian ↗';
    $('lesson').href =
      'https://kariernik.ru/' +
      lessons[topic][variant] +
      '?utm_source=last_interview&utm_medium=review';
  }
  return {
    reset() {
      missed.length = 0;
      index = 0;
      answer = null;
    },
    add(question, timedOut) {
      missed.push({ ...question, timedOut });
    },
    get count() {
      return missed.length;
    },
    start() {
      index = 0;
      answer = null;
      render();
    },
    advance() {
      if (answer === null) return false;
      if (index + 1 === missed.length) return true;
      index++;
      answer = null;
      render();
      return false;
    },
    render,
  };
}
