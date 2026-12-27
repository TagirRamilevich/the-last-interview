import { practiceSession } from './practice.js';
const practice = practiceSession();
let activeQuestion;
import { makeCard } from './result.js?v=4';
import { lang, changeLanguage, onLanguage, tr } from './language.js';
const chooseText = (en, ru) => (lang === 'ru' ? ru : en);
const localize = (value) => (typeof value === 'function' ? value() : tr(value));

const notes = [
  [
    'WHERE runs before grouping. HAVING filters groups.',
    'COUNT(column) skips NULLs. COUNT(*) counts rows.',
    'NULL means unknown. Test it with IS NULL.',
  ],
  [
    'A set stores each distinct value once.',
    'Even the string "False" is non-empty.',
    'Double slash rounds the quotient down.',
  ],
  [
    'The median depends on the middle position.',
    'Variance scales by the square of the multiplier.',
    'Correlation ranges from −1 to 1. Spread is nonnegative.',
  ],
  [
    'Only tails twice fails. Subtract ¼ from 1.',
    'Independent chances multiply. ⅙ × ⅙ = 1/36.',
    'Independent flips have no memory.',
  ],
  [
    'LEFT JOIN keeps unmatched left rows.',
    'DENSE_RANK skips no numbers after ties.',
    'UNION removes duplicates. ALL preserves them.',
  ],
  [
    'Standard error falls as 1 / √n.',
    '20 × 0.05 gives one expected false positive.',
    'Divide the 1-point increase by the original 2%.',
  ],
];
const roundParam = new URL(location.href).searchParams.get('round');
const invite =
  /^[0-9]{1,5}$/.test(roundParam) && Number(roundParam) < 46656
    ? Number(roundParam)
    : null;
// Per page load only. No persistent player ID or raw referrer.
function createCounter() {
  if (
    location.origin !== 'https://kariernik.ru' ||
    navigator.doNotTrack === '1' ||
    navigator.globalPrivacyControl ||
    !crypto.randomUUID
  )
    return () => {};
  const session = crypto.randomUUID();
  let source = 'direct';
  if (document.referrer) {
    const host = new URL(document.referrer).hostname;
    source =
      {
        'astra-games.ycombinator.com': 'yc',
        'x.com': 'x',
        'twitter.com': 'x',
        't.co': 'x',
        't.me': 'telegram',
        'web.telegram.org': 'telegram',
        'kariernik.ru': 'kariernik',
      }[host] || 'other';
  }
  return (action) => {
    fetch('/api/interview-event', {
      method: 'POST',
      credentials: 'omit',
      keepalive: true,
      referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        session,
        action,
        lang,
        source,
        challenge: invite !== null,
      }),
    }).catch(() => {});
  };
}
const count = createCounter();
let challenge,
  note,
  card,
  currentPrompt,
  notice,
  report,
  copied = false;
import { hall } from './hall.js?v=4';
const $ = (id) => document.getElementById(id);
const draw = hall($('world'));
const rounds = [
  [
    'SQL • Screening',
    ['Which clause filters rows before grouping?', 'WHERE', 'HAVING'],
    [
      'Which expression counts every row, including rows with NULLs?',
      'COUNT(*)',
      'COUNT(salary)',
    ],
    [
      'How do you check for missing salaries?',
      'salary IS NULL',
      'salary = NULL',
    ],
  ],
  [
    'Python • Live coding',
    ['What does len(set([1, 1, 2])) return?', '2', '3'],
    ['What does bool("False") return?', 'True', 'False'],
    ['What does 7 // 2 return in Python 3?', '3', '3.5'],
  ],
  [
    'Statistics • Compensation',
    [
      'One executive gets a billion-dollar raise. Which measure of typical pay resists outliers?',
      'Median',
      'Mean',
    ],
    [
      'Every salary doubles. What happens to the variance of salaries?',
      'It quadruples',
      'It doubles',
    ],
    ['Which can be negative?', 'Correlation', 'Standard deviation'],
  ],
  [
    'Probability • Background check',
    [
      'Two fair, independent coin flips. Chance of at least one head?',
      '75%',
      '50%',
    ],
    ['Roll a fair die twice. Chance of two sixes?', '1 / 36', '1 / 12'],
    [
      'You survived 9 fair coin flips. Chance of heads on the next independent flip?',
      '50%',
      '10%',
    ],
  ],
  [
    'SQL • Missing employees',
    [
      'Keep every applicant, even those without offers. Applicants are on the left.',
      'LEFT JOIN',
      'INNER JOIN',
    ],
    [
      'Which function gives tied scores the same rank without gaps?',
      'DENSE_RANK',
      'RANK',
    ],
    [
      'Which combines two query results and keeps duplicate rows?',
      'UNION ALL',
      'UNION',
    ],
  ],
  [
    'Experiments • Final round',
    [
      'With everything else fixed, how many observations do you need to halve the standard error of an IID mean?',
      '4× as many',
      '2× as many',
    ],
    [
      'You run 20 independent tests at 5%. All nulls are true. Expected false positives?',
      '1',
      '0.05',
    ],
    ['Conversion rose from 2% to 3%. What is the relative lift?', '50%', '1%'],
  ],
];
const music = new Audio('office.mp3');
music.loop = true;
music.volume = 0.45;
let sound = true,
  ctx;
function audio() {
  if (!sound || state === 'paused') {
    music.pause();
    return;
  }
  if (!ctx && window.AudioContext) ctx = new AudioContext();
  ctx?.resume();
  music.play().catch(() => {});
}
// Synthesized impacts follow the recruiter's position, even when the player backs him up.
function hit(hz, duration, volume, pan = 0, metal = false) {
  if (!ctx || !sound) return;
  const s = ctx.createOscillator(),
    g = ctx.createGain(),
    p = ctx.createStereoPanner(),
    t = ctx.currentTime;
  p.pan.value = pan;
  s.type = metal ? 'sawtooth' : 'sine';
  s.frequency.setValueAtTime(hz, t);
  s.frequency.exponentialRampToValueAtTime(hz * 0.24, t + duration);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(volume, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  s.connect(g).connect(p).connect(ctx.destination);
  s.start();
  s.stop(t + duration);
}
let state = 'menu',
  stage = -1,
  age = 0,
  time = 0,
  previous,
  opened = 0,
  d = 6,
  kick = 0,
  holding = false,
  flash = 0,
  battery = 5;
let bonus = 0,
  badge,
  chartTime = 0,
  flip = 0,
  grim = false,
  lean = 0;
const badges = ['047', '074', '407'];
let pay = 95,
  sanity = 100,
  flags = 0,
  tech = 0,
  code = false,
  stamps = 0,
  tries = 0,
  chapter = 0,
  incident = '',
  callback,
  delay = 0,
  step = 0;
const show = (id, on) => ($(id).hidden = !on);
const dollars = (n) =>
  '$' + (n * 1000).toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US');
const brand = () => chooseText('KARIERNIK', 'КАРЬЕРНИК');
function renderLanguage() {
  document.documentElement.lang = lang;
  document.title = chooseText(
    'The Last Interview • Kariernik',
    'Последнее собеседование • Карьерник'
  );
  for (const id of ['en', 'ru'])
    $(id).setAttribute('aria-pressed', String(id === lang));
  document.querySelector('.brand').lastChild.textContent = chooseText(
    ' Kariernik',
    ' Карьерник'
  );
  document.querySelector('#menu .tag').textContent =
    invite !== null
      ? chooseText('FRIEND CHALLENGE  /  #', 'ВЫЗОВ ДРУГА  /  №') + invite
      : chooseText(
          'DATA ANALYST   /   NIGHT SHIFT',
          'АНАЛИТИК ДАННЫХ   /   НОЧНАЯ СМЕНА'
        );
  const title = document.querySelector('h1');
  title.firstChild.textContent = chooseText('THE LAST', 'ПОСЛЕДНЕЕ');
  title.querySelector('em').textContent = chooseText(
    'INTERVIEW',
    'СОБЕСЕДОВАНИЕ'
  );
  const tagline = document.querySelector('#menu p');
  tagline.firstChild.textContent = chooseText(
    'Six rounds. One offer.',
    'Шесть этапов. Один оффер.'
  );
  tagline.lastChild.textContent = chooseText(
    'How much of yourself will you give up?',
    'Чем ты готов за него заплатить?'
  );
  $('start').firstChild.textContent =
    invite !== null
      ? chooseText('ACCEPT CHALLENGE ', 'ПРИНЯТЬ ВЫЗОВ ')
      : chooseText('BEGIN INTERVIEW ', 'НАЧАТЬ СОБЕСЕДОВАНИЕ ');
  document.querySelector('small').textContent = chooseText(
    'Headphones recommended · Horror / flashing lights',
    'Лучше в наушниках · Хоррор со вспышками света'
  );
  $('pause').textContent = chooseText('Ⅱ PAUSE', 'Ⅱ ПАУЗА');
  $('salary').setAttribute(
    'aria-label',
    chooseText(
      'Annual salary in thousands of dollars',
      'Годовая зарплата в тысячах долларов'
    )
  );
  $('money').textContent = dollars(pay);
  $('hold').textContent = chooseText('HOLD ', 'УДЕРЖИВАЙ ');
  $('key').textContent = chooseText('SPACE ', 'ПРОБЕЛ ');
  $('push').textContent = chooseText('TO PUSH BACK', 'ДЛЯ ВСПЫШКИ');
  document.querySelector('#phone strong').textContent =
    brand() + chooseText('  •  PRIVATE', '  •  ЛИЧНОЕ');
  $('save').textContent = chooseText('SAVE SCORECARD ↓', 'СКАЧАТЬ КАРТОЧКУ ↓');
  $('link').textContent = chooseText(
    'Practice at Kariernik (RU) ↗',
    'Тренироваться в Карьернике ↗'
  );
  renderSound();
  if (currentPrompt) renderPrompt();
  if (state === 'paused') renderPause();
  if (state === 'end') renderReport();
  if (state === 'review') practice.render();
  if (state === 'beat') $('notice').textContent = localize(notice);
}
for (const id of ['en', 'ru']) $(id).onclick = () => changeLanguage(id);
function renderPrompt() {
  const { topic, q, advice, actions } = currentPrompt;
  $('round').textContent =
    '0' +
    (stage + 1) +
    ' / 06   ·   ' +
    tr(['HR', 'TECH', 'CULTURE', 'TASK', 'PANEL', 'OFFER'][stage]);
  $('topic').textContent = localize(topic);
  $('question').textContent = tr(q);
  $('advice').textContent = localize(advice);
  actions.forEach(
    ([label], i) => ($('answers').children[i].textContent = localize(label))
  );
}

const salaryRisk = () => (pay - 50) / 200;
const widePanel = () =>
  innerWidth / innerHeight < 0.9
    ? Math.max(6, (4.7 * innerHeight) / innerWidth)
    : 5.7;
function mode(next) {
  state = next;
  holding = false;
  const controls = $('languages');
  if (['paused', 'end', 'review'].includes(state))
    $('overlay').querySelector('article').prepend(controls);
  else document.querySelector('header div').prepend(controls);
  for (const [id, active] of Object.entries({
    menu: state === 'menu',
    play: state === 'play',
    pause: state === 'play',
    notice: state === 'beat',
    overlay: ['paused', 'end', 'review'].includes(state),
    review: state === 'end' && practice.count > 0,
    practice: state === 'review',
    back: state === 'review',
    next: true,
    report: state === 'end',
    incident: state === 'end',
    share: state === 'end',
    save: state === 'end',
    link: state === 'end',
  }))
    show(id, active);
}
function damage(amount, why) {
  flags++;
  sanity = Math.max(1, sanity - amount);
  incident = why;
  kick = 0.83;
  hit(150, 0.46, 0.13, 0.2, true);
}
function beat(text, next, seconds = 2) {
  mode('beat');
  notice = text;
  $('notice').textContent = localize(text);
  callback = next;
  delay = seconds;
}
function promptPlayer(topic, q, advice, actions) {
  mode('play');
  currentPrompt = { topic, q, advice, actions };
  if (stage !== 3 || !tries) {
    hit(980, 0.16, 0.036, -0.6);
    $('phone').animate(
      [
        { transform: 'translateY(6px)', opacity: 0.2 },
        { transform: 'translateY(0)', opacity: 1 },
      ],
      { duration: 230, composite: 'add' }
    );
  }
  show('pay', stage === 0);
  show('meter', stage === 3);
  show('torch', stage === 1);
  $('paper').style.visibility = 'visible';
  $('phone').style.visibility = 'visible';
  $('answers').replaceChildren(
    ...actions.map(([label, fn], i) => {
      const b = document.createElement('button');

      b.dataset.key = i + 1;
      b.onclick = () => {
        if (state === 'play' && !holding) {
          hit(570, 0.1, 0.07);
          fn();
        }
      };
      return b;
    })
  );
  renderPrompt();
}
function enter(n) {
  count('stage_' + (n + 1));
  stage = n;
  age = 0;
  step = 0;
  $('world').animate(
    [
      { opacity: 0.1, filter: 'blur(6px)' },
      { opacity: 1, filter: 'blur(0)' },
    ],
    { duration: 360 }
  );

  d = [3.77, 7.2 - salaryRisk() * 1.8, 8, 9, widePanel(), 9][n];
  hit(92, 0.56, 0.17);
  if (n === 0)
    promptPlayer(
      '01   /   Salary expectations',
      '“What would it take to get you here?”',
      'Drag the salary up. Watch her smile.',
      [
        [
          'SUBMIT EXPECTATIONS   →',
          () => {
            if (pay > 165) damage(12, 'Asked for a market salary.');
            beat(
              pay > 165
                ? '“We love ambitious people.”\nThe technical round just got shorter.'
                : '“Great. That’s within our range.”\nThe range is confidential.',
              () => enter(1)
            );
          },
        ],
      ]
    );
  if (n === 1) technical();
  if (n === 2)
    promptPlayer(
      '03   /   Culture fit',
      '“We’re like a family here.”',
      'That’s you in the photo. Remember your badge number.',
      [
        [
          'Join the family',
          () => {
            damage(22, 'Let HR adopt me.');
            beat('Your weekends have been added to the family calendar.', () =>
              enter(3)
            );
          },
        ],
        [
          'Take the photo',
          () => {
            code = true;
            beat(
              'KARIERNIK   /   I saved the photo.\nYour badge number might open the service lift.',
              () => enter(3)
            );
          },
        ],
      ]
    );
  if (n === 3) printer();
  if (n === 4) panel();
  if (n === 5)
    promptPlayer(
      '06   /   Private & confidential',
      '“We’ve made our decision.”',
      'I’ve seen this envelope before. Don’t sign anything yet.',
      [
        [
          'OPEN THE OFFER',
          () => {
            opened = 0.001;
            hit(230, 0.35, 0.09, 0, true);
            beat('HR   /   Please read the fine print.', decision, 2.4);
          },
        ],
      ]
    );
}
function start() {
  count('start');
  practice.reset();
  challenge = invite ?? Math.floor(Math.random() * 46656);
  pay = 95;
  badge = badges[Math.floor(challenge / 180) % 3];
  bonus = flip = chartTime = lean = 0;
  grim = false;
  $('salary').value = pay;
  $('money').textContent = dollars(pay);
  sanity = 100;
  flags = tech = chapter = tries = stamps = opened = kick = 0;
  code = false;
  battery = 5;
  incident = '';
  enter(0);
}
$('salary').oninput = (e) => {
  const n = Number(e.target.value);
  if (n % 20 === 0) hit(180 - n * 0.43, 0.15, 0.12);
  pay = n;
  $('money').textContent = dollars(pay);
  currentPrompt.advice =
    pay >= 200
      ? 'She stopped blinking. Expect less time to answer.'
      : pay >= 150
        ? 'Higher offers mean less time in the next round.'
        : 'Drag the salary up. Watch her smile.';
  $('advice').textContent = tr(currentPrompt.advice);
};
function technical() {
  const topic = chapter === 0 ? 0 : 1 + (Math.floor(challenge / 36) % 5);
  const digit = Math.floor(challenge / 6 ** chapter) % 6;
  const [q, good, bad] = rounds[topic][1 + (digit % 3)];
  note = notes[topic][digit % 3];
  activeQuestion = {
    topic,
    variant: digit % 3,
    q,
    good,
    bad,
    note,
    goodFirst: digit >= 3,
  };
  const actions = [
    [
      good,
      () => {
        tech++;
        d = Math.min(8, d + 1.4);
        beat(() => '✓   ' + tr(good) + '\n' + tr(note), advanceTech, 1.8);
      },
    ],
    [
      bad,
      () => {
        practice.add(activeQuestion, false);
        damage(15, 'Moved the CTO three meters closer.');
        d = Math.max(0.74, d - 3);
        if (d <= 1) return caught();
        beat(
          () => brand() + '   /   ' + tr(good) + '\n' + tr(note),
          advanceTech,
          2.8
        );
      },
    ],
  ];
  if (digit >= 3) actions.reverse();
  promptPlayer(
    () =>
      tr(rounds[topic][0]) +
      '   /   ' +
      (chapter + 1) +
      chooseText(' of 2', ' из 2'),
    q,
    chapter === 0
      ? 'He moves while you read. Hold the light bar to push him back.'
      : 'One more. The light hides the question, so remember it.',
    actions
  );
}
function advanceTech() {
  if (chapter === 0) {
    chapter++;
    technical();
  } else enter(2);
}
function caught() {
  damage(30, 'The CTO caught me reading the docs.');
  d = 0.83;
  beat(
    '“We’ll keep your résumé on file.”',
    () =>
      finish(
        'On file forever.',
        'The CTO has added you to the candidate database. Literally.'
      ),
    1.45
  );
}
function printer() {
  const center = [0.28, 0.71, 0.47][stamps],
    width = 0.32 - stamps * 0.04;
  $('target').style.left = (center - width / 2) * 100 + '%';
  $('target').style.width = width * 100 + '%';
  promptPlayer(
    '04   /   Take-home assignment',
    '“It should only take 30 minutes.”',
    tries === 0
      ? 'Stop the print job. Hit the green zone three times.'
      : () =>
          chooseText('Print queue: ', 'В очереди ') +
          (832 + tries * 73) +
          chooseText(' pages. ', ' стр. Отменено ') +
          stamps +
          chooseText(' / 3 overrides accepted.', ' из 3.'),
    [
      [
        () =>
          chooseText('CANCEL PRINT   ·   ', 'ОТМЕНИТЬ ПЕЧАТЬ   ·   ') +
          stamps +
          ' / 3',
        () => {
          tries++;
          if (Math.abs(needle() - center) <= width / 2) {
            stamps++;
            hit(830, 0.2, 0.12);
          } else damage(6, 'Agreed to unpaid overtime.');
          if (stamps === 3) {
            beat('PRINT CANCELLED\nYour invoice for toner is on its way.', () =>
              enter(4)
            );
            return;
          }
          if (tries === 7) {
            beat(
              'KARIERNIK   /   I pulled the plug.\nThey’re billing you for the printer.',
              () => enter(4)
            );
            return;
          }
          printer();
        },
      ],
    ]
  );
}
function needle() {
  return 0.5 + 0.49 * Math.sin(age * (2.1 + 0.35 * stamps));
}
function panel() {
  promptPlayer(
    '05   /   Final round',
    '“Where do you see yourself in five years?”',
    'All seven of them asked at once. I count seven interviewers. One job.',
    [
      [
        'In your chair',
        () => {
          lean = 0.001;
          damage(21, 'Applied to replace my interviewer.');
          beat('“Excellent.”\nThe panel leans in.', forecast);
        },
      ],
      [
        'Somewhere with windows',
        () => {
          sanity = Math.min(100, sanity + 8);
          beat('“We have Windows. Version 95.”', forecast);
        },
      ],
    ]
  );
}
function forecast() {
  chartTime = 0.001;
  promptPlayer(
    '05   /   Final round, continued',
    '“One last thing. Revenue fell. Can you make the chart go up?”',
    'Your future self sent me a message. It just says “check the axes”.',
    [
      [
        'Flip the axis',
        () => {
          flip = 0.001;
          damage(20, 'Manipulated the quarterly results.');
          beat(
            '“Management material.”\nYour salary now includes a $10,000 bonus.',
            () => {
              bonus = 10;
              enter(5);
            }
          );
        },
      ],
      [
        'Show the decline',
        () => {
          grim = true;
          beat('“We respect honesty.”\nSix of them stop smiling.', () =>
            enter(5)
          );
        },
      ],
    ]
  );
}
function decision() {
  promptPlayer(
    '06   /   Final round, again',
    '“Congratulations. You’re through to the next round.”',
    code
      ? 'RUN. I’ve got the photo. Use the service lift.'
      : 'RUN. The service lift needs your three-digit badge number.',
    [
      [
        'Accept another round',
        () => {
          damage(25, 'Accepted another final round.');
          stage = 0;
          d = 3.77;
          opened = 0;
          beat(
            'ROUND 01   /   SALARY EXPECTATIONS\n“Have we met before?”',
            () =>
              finish(
                'Employee of the month.',
                'The elevator opened on the same floor. Your picture is already on the wall.'
              ),
            2.6
          );
        },
      ],
      ['Service lift →', lift],
    ]
  );
}
function lift() {
  const go = () => {
    stage = -1;
    d = 13;
    opened = 0;
    hit(925, 0.44, 0.15);
    beat('KARIERNIK   /   Doors closing.\nYou made it out.', () =>
      finish(
        'You got out.',
        tech === 2
          ? 'You solved both questions and escaped before onboarding.'
          : 'You escaped with your weekends intact. Let’s work on that technical round.'
      )
    );
  };
  const fail = () => {
    damage(20, 'Used the wrong badge.');
    d = 1.3;
    opened = 0;
    stage = 1;
    beat('ACCESS DENIED\n“Welcome back.”', () =>
      finish(
        'Back on payroll.',
        () =>
          chooseText('The lift needs badge ', 'Код лифта — ') +
          badge +
          chooseText(
            '. HR has enrolled you in mandatory team building.',
            '. HR записал тебя на обязательный тимбилдинг.'
          )
      )
    );
  };
  promptPlayer(
    'SERVICE LIFT   /   Access code',
    'Enter your employee number.',
    code
      ? () =>
          chooseText(
            'I zoomed in on the family photo. Badge ',
            'Увеличил фото. Твой пропуск — '
          ) +
          badge +
          '.'
      : 'The number was on the family photo.',
    ['074', '047', '407'].map((n) => [n, n === badge ? go : fail])
  );
}
function finish(title, body) {
  count(
    'finish_' +
      {
        'You got out.': 'escape',
        'Back on payroll.': 'payroll',
        'Employee of the month.': 'employee',
        'On file forever.': 'file',
      }[title]
  );
  mode('end');
  report = { title, body };
  copied = false;
  renderReport();
}
function renderReport() {
  const { title, body } = report;
  $('label').textContent = chooseText(
    'KARIERNIK   /   HR REPORT',
    'КАРЬЕРНИК   /   ОТЧЁТ HR'
  );
  $('headline').textContent = tr(title);
  $('copy').textContent = localize(body);
  $('report').replaceChildren();
  for (const [name, value] of [
    ['Salary requested', dollars(pay)],
    ['Sanity left', sanity + '%'],
    ['Red flags', flags],
    ['Technical round', tech + ' / 2'],
  ]) {
    const cell = document.createElement('div'),
      dt = document.createElement('dt'),
      dd = document.createElement('dd');
    dt.textContent = tr(name);
    dd.textContent = value;
    cell.append(dt, dd);
    $('report').append(cell);
  }
  $('incident').textContent =
    (bonus ? chooseText('+$10k bonus · ', 'Премия $10 000 · ') : '') +
    tr(incident || 'No concessions to HR.');
  $('next').textContent = chooseText('TRY AGAIN   ↻', 'ЕЩЁ РАЗ   ↻');
  $('review').textContent =
    chooseText('RETRY WITHOUT A TIMER', 'РАЗОБРАТЬ БЕЗ ТАЙМЕРА') +
    ' · ' +
    practice.count;
  renderShare();
  card = makeCard(
    {
      pay: dollars(pay) + (bonus ? ' + $10k' : ''),
      title,
      flags,
      sanity,
      tech,
      incident,
      challenge,
    },
    $('mascot')
  );
}
$('start').onclick = () => {
  audio();
  start();
};
function returnToReport() {
  mode('end');
  renderReport();
  $('review').focus({ preventScroll: true });
}
$('review').onclick = () => {
  mode('review');
  practice.start();
  count('review');
  $('overlay').scrollTop = 0;
};
$('back').onclick = returnToReport;
$('next').onclick = () => {
  if (state === 'review') {
    if (practice.advance()) returnToReport();
    return;
  }
  if (state === 'paused') mode('play');
  else start();
  audio();
};
function renderSound() {
  $('sound').textContent = sound
    ? chooseText('SOUND ON', 'ЗВУК ВКЛ')
    : chooseText('MUTED', 'БЕЗ ЗВУКА');
}
function renderShare() {
  $('share').textContent = copied
    ? chooseText('CHALLENGE LINK COPIED ✓', 'ССЫЛКА СКОПИРОВАНА ✓')
    : chooseText('CHALLENGE A FRIEND', 'БРОСИТЬ ВЫЗОВ ДРУГУ');
}
$('sound').onclick = () => {
  sound = !sound;
  renderSound();
  audio();
};
$('save').onclick = () => {
  const a = document.createElement('a');
  a.download = 'kariernik-' + challenge + '.png';
  a.href = card.toDataURL();
  a.click();
  count('save');
};
$('share').onclick = async () => {
  const link = new URL(location.pathname, location.origin);
  link.searchParams.set('round', challenge);

  link.searchParams.set('lang', lang);
  try {
    await navigator.clipboard.writeText(link.href);
    count('copy');
    copied = true;
    renderShare();
  } catch {
    window.prompt(
      chooseText('Copy this challenge link', 'Скопируй ссылку для друга'),
      link.href
    );
  }
};
function pause() {
  if (state !== 'play') return;
  mode('paused');
  audio();
  renderPause();
}
function renderPause() {
  $('headline').textContent = tr('Coffee break.');
  $('copy').textContent = tr('HR can wait.');
  $('label').textContent = chooseText(
    'KARIERNIK   /   ON HOLD',
    'КАРЬЕРНИК   /   ПАУЗА'
  );
  $('next').textContent = chooseText('RESUME   →', 'ПРОДОЛЖИТЬ   →');
}
$('pause').onclick = pause;
window.addEventListener('blur', pause);
document.addEventListener('visibilitychange', () => {
  previous = undefined;
  if (document.hidden) {
    pause();
    music.pause();
  } else if (state !== 'menu') audio();
});
function light(on) {
  if (on && (!battery || state !== 'play' || stage !== 1)) return;
  holding = on;
  if (on) hit(810, 0.06, 0.06, 0, true);
}
$('torch').onpointerdown = (e) => {
  e.preventDefault();
  $('torch').setPointerCapture(e.pointerId);
  light(true);
};
$('torch').onlostpointercapture =
  $('torch').onpointercancel =
  $('torch').onpointerup =
    () => light(false);
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && state === 'play') e.preventDefault();
  if (e.repeat) return;
  if (e.key === 'Escape') {
    if (state === 'review') returnToReport();
    else if (state === 'paused') $('next').click();
    else pause();
  }
  if (state !== 'play') return;
  if (e.code === 'Space') {
    if (stage === 3) $('answers').firstChild.click();
    else light(true);
  }
  if (['1', '2', '3'].includes(e.key))
    $('answers').children[Number(e.key) - 1]?.click();
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'Space') light(false);
});
function frame(ms) {
  const dt = Math.min(0.25, (ms - (previous ?? ms)) / 1000);
  previous = ms;
  if (state !== 'paused' && !document.hidden) {
    time += dt;
    age += dt;
    kick = Math.max(0, kick - dt * 1.6);
    if (opened) opened += dt;
    if (stage === 4) {
      if (chartTime) chartTime += dt;
      if (flip) flip += dt;
      if (lean) lean += dt;
      d = widePanel() - 0.65 * Math.min(lean, 1);
    }
    if (state === 'play') {
      const techRound = stage === 1;
      if (techRound) {
        if (holding) {
          battery = Math.max(0, battery - dt);
          d = Math.min(9, d + dt * 2.4);
          if (!battery) light(false);
        } else {
          d -= dt * (0.31 + salaryRisk() * 0.11);
          step -= dt;
          if (step <= 0) {
            step = 0.72;
            hit(121, 0.28, 0.09 + 0.24 / d, Math.sin(time * 4) * 0.5);
          }
        }
        $('battery').style.width = battery * 20 + '%';
        $('paper').style.visibility = $('phone').style.visibility = holding
          ? 'hidden'
          : 'visible';
        if (d <= 1) {
          practice.add(activeQuestion, true);
          caught();
        }
      }
      if (stage === 3) {
        $('needle').style.left = needle() * 100 + '%';
        step -= dt;
        if (step <= 0) {
          step = 0.19;
          hit(380, 0.12, 0.023, Math.sin(time), true);
        }
      }
      $('distance').textContent = techRound
        ? 'CTO ' +
          d.toFixed(1) +
          chooseText(' m  /  LIGHT ', ' м  /  СВЕТ ') +
          battery.toFixed(1) +
          chooseText(' s', ' с')
        : chooseText('SANITY ', 'РАССУДОК ') + sanity + '%';
    } else if (state === 'beat') {
      delay -= dt;
      if (delay <= 0) callback();
    }
    flash += ((holding ? 1 : 0) - flash) * Math.min(1, dt * 14);
    const stress =
      stage === 0
        ? salaryRisk()
        : Math.max(kick, stage === 1 ? 1 - d / 6 : flags * 0.07);
    draw(time, d, state === 'menu', flash, stress, kick, flash, {
      stage,
      age,
      opened,
      badge,
      chartTime,
      flip,
      grim,
      lean,
    });
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

onLanguage(renderLanguage);

$('link').addEventListener('click', () => count('site'));
$('lesson').addEventListener('click', () => count('lesson'));
count('view');
