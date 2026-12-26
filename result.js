export function makeCard(
  { pay, title, flags, sanity, tech, incident, challenge },
  mascot
) {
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
    c.font = (font === 'Manrope' ? '800 ' : '') + size + 'px ' + font;
    c.fillText(s, x, y, width);
  }
  label(
    'KARIERNIK   /   CORPORATE SURVIVAL REPORT',
    110,
    148,
    32,
    ink,
    'Manrope'
  );
  c.fillRect(110, 184, 860, 5);
  label('THE LAST INTERVIEW', 110, 313, 108);
  label(title.toUpperCase(), 110, 445, 96, red);
  if (mascot.naturalWidth) {
    c.globalCompositeOperation = 'multiply';
    c.drawImage(mascot, 688, 432, 267, 400);
    c.globalCompositeOperation = 'source-over';
  }
  [
    'Salary ask    ' + pay,
    'Sanity left   ' + sanity + '%',
    'Red flags     ' + flags,
    'Technical     ' + tech + ' / 2',
  ].forEach((v, i) => label(v, 110, 543 + 64 * i, 40, ink, 'Manrope', 567));
  label(incident || 'No concessions to HR.', 110, 809, 34, red, 'Manrope');
  c.fillStyle = ink;
  c.fillRect(110, 841, 860, 5);
  label(
    'kariernik.ru/interview?round=' + challenge,
    110,
    938,
    34,
    ink,
    'Manrope'
  );
  return canvas;
}
