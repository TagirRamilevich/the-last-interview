import { lang, tr } from './language.js';
export function makeCard(
  { pay, title, flags, sanity, tech, incident, challenge },
  mascot
) {
  const ru = lang === 'ru';
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const c = canvas.getContext('2d');
  c.fillStyle = '#0b1616';
  c.fillRect(0, 0, 1080, 1080);
  c.translate(540, 540);
  c.rotate(-0.032);
  c.translate(-540, -540);
  c.fillStyle = '#eee9d8';
  c.fillRect(58, 58, 964, 964);
  const ink = '#121a19',
    red = '#de3529';
  function label(s, x, y, size, color = ink, font = 'Anton', width = 850) {
    c.fillStyle = color;
    if (ru) font = 'Manrope';
    c.font = (font === 'Manrope' ? '800 ' : '') + size + 'px ' + font;
    c.fillText(s, x, y, width);
  }
  label(
    ru
      ? 'КАРЬЕРНИК   /   ОТЧЁТ О ВЫЖИВАНИИ'
      : 'KARIERNIK   /   CORPORATE SURVIVAL REPORT',
    110,
    148,
    32,
    ink,
    'Manrope'
  );
  c.fillRect(110, 184, 860, 5);
  label(
    ru ? 'ПОСЛЕДНЕЕ СОБЕСЕДОВАНИЕ' : 'THE LAST INTERVIEW',
    110,
    313,
    ru ? 66 : 108
  );
  label(tr(title).toUpperCase(), 110, 445, ru ? 73 : 96, red);
  if (mascot.naturalWidth) {
    c.globalCompositeOperation = 'multiply';
    c.drawImage(mascot, 688, 432, 267, 400);
    c.globalCompositeOperation = 'source-over';
  }
  [
    (ru ? 'Запрос    ' : 'Salary ask    ') + pay,
    (ru ? 'Рассудок   ' : 'Sanity left   ') + sanity + '%',
    (ru ? 'Красные флаги    ' : 'Red flags     ') + flags,
    (ru ? 'Техэтап    ' : 'Technical     ') + tech + ' / 2',
  ].forEach((v, i) => label(v, 110, 543 + 64 * i, 40, ink, 'Manrope', 567));
  label(tr(incident || 'No concessions to HR.'), 110, 809, 34, red, 'Manrope');
  c.fillStyle = ink;
  c.fillRect(110, 841, 860, 5);
  label(
    'kariernik.ru/interview?round=' + challenge + '&lang=' + lang,
    110,
    938,
    34,
    ink,
    'Manrope'
  );
  return canvas;
}
