import { lang, tr, onLanguage } from './language.js';
import * as T from './three.js';

// Each set is constructed once. The hallway stays in place behind the props.
export function props({ scene, box, enemy, lit, renderer }) {
  function group(parent = scene) {
    const g = new T.Group();
    parent.add(g);
    return g;
  }
  function board(parent, x, y, z, w, h, paint) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = Math.round((1024 * h) / w);

    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    onLanguage(() => {
      paint(canvas.getContext('2d'), canvas.width, canvas.height);
      map.needsUpdate = true;
    });
    const plane = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map })
    );
    plane.position.set(x, y, z);
    parent.add(plane);
    return plane;
  }
  const placard =
    (title, bg = '#d8d5bd', fg = '#211f19') =>
    (c, w, h) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, w, h);
      c.fillStyle = fg;
      c.textAlign = 'center';
      c.font = 'bold ' + h * 0.6 + 'px monospace';
      c.fillText(tr(title), w / 2, h * 0.71, w * 0.9);
    };
  const desk = group();
  box(0, 0.96, -2.45, 3.8, 0.11, 2.5, 0x774c35, desk);
  box(0, 0.4, -1.3, 3.7, 1, 0.12, 0x39312a, desk);
  for (let i = 0; i < 8; i++)
    box(
      -0.58,
      1.02 + i * 0.004,
      -2.21,
      0.44,
      0.003,
      0.6,
      0xeae3d2,
      desk,
      i * 0.035
    );
  for (const [r, y, h, col] of [
    [0.112, 1.18, 0.31, 0xeae3d2],
    [0.12, 1.22, 0.12, 0x753d26],
    [0.13, 1.348, 0.055, 0x1a1717],
  ]) {
    const cup = new T.Mesh(
      new T.CylinderGeometry(r * 1.08, r * 0.9, h, 28),
      new T.MeshBasicMaterial({ color: col })
    );
    cup.position.set(0.56, y, -2.44);
    desk.add(cup);
  }
  board(
    desk,
    0,
    1.15,
    -2.57,
    0.82,
    0.245,
    placard('HUMAN RESOURCES', '#222622', '#e2ce94')
  );
  const tech = group();
  box(0, 0.91, -2.35, 2.6, 0.09, 2.1, 0x51463b, tech);
  box(0, 0.98, -1.94, 1.25, 0.06, 0.59, 0x303332, tech);
  box(0, 1.32, -2.2, 1.25, 0.74, 0.065, 0x101012, tech);
  board(tech, 0, 1.33, -2.16, 1.15, 0.615, (c, w, h) => {
    c.fillStyle = '#081713';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#78eab8';
    c.font = 'bold 54px monospace';
    [
      '> analytics_test.sql',
      '> connecting to production…',
      '> 1 observer connected',
      '> camera: ON',
      '> _',
    ].forEach((s, i) => c.fillText(tr(s), 50, 90 + i * 91, w - 100));
  });
  const chair = group();
  box(0, 1.36, -0.26, 0.91, 1.18, 0.2, 0x292321, chair);
  for (const a of [-1, 1])
    box(a * 0.46, 1.11, 0, 0.081, 0.08, 0.72, 0x675e4b, chair);
  box(0, 0.87, 0, 0.91, 0.16, 0.72, 0x181c1e, chair);
  const panel = group();
  const staff = [-3, -2, -1, 1, 2, 3].map((i) => {
    const model = enemy.clone();
    panel.add(model);
    return {
      model,
      i,
      head: model.getObjectByName('head'),
      smile: model.getObjectByName('smile'),
    };
  });
  const table = group();
  box(0, 0.97, -4.35, 4.7, 0.21, 1.1, 0x68432f, table);
  box(0, 0.44, -3.84, 4.7, 0.93, 0.1, 0x241e1e, table);
  board(
    table,
    0,
    1.25,
    -4.22,
    1.85,
    0.34,
    placard('FINAL ROUND', '#131718', '#f35b45')
  );
  // Photograph the actual interviewers into a second-camera render target.
  const photo = group();
  box(0, 0, -0.09, 3.6, 2.41, 0.15, 0x875328, photo);
  box(0, 0, 0, 3.48, 2.28, 0.04, 0xe3d3ab, photo);
  const portrait = new T.WebGLRenderTarget(896, 448);
  const snap = new T.PerspectiveCamera(25, 2, 0.1, 25);
  const print = new T.Mesh(
    new T.PlaneGeometry(3.25, 1.64),
    new T.MeshBasicMaterial({ map: portrait.texture })
  );
  photo.add(print);
  print.position.set(0, 0.18, 0.03);
  const badgePlate = board(
    photo,
    0,
    -0.92,
    0.04,
    3.13,
    0.254,
    placard('OUR FAMILY    /    NEW HIRE #047')
  );
  board(
    photo,
    0.04,
    -0.45,
    0.05,
    0.84,
    0.28,
    placard('↑ YOU', '#a32519', '#ffe5c7')
  );
  const printer = group();
  box(0, 1.05, -3.13, 1.5, 0.92, 0.9, 0xbdbeb4, printer);
  box(0, 1.54, -3.13, 1.55, 0.12, 0.96, 0x262525, printer);
  box(0, 1.64, -3.16, 1.4, 0.09, 0.83, 0xa8a596, printer);
  box(0, 1.38, -2.65, 1, 0.148, 0.05, 0x0a0c0c, printer);
  box(0.59, 1.38, -2.65, 0.11, 0.05, 0.025, 0, printer, 0, lit(0xff3214));
  board(
    printer,
    0,
    1.09,
    -2.64,
    0.93,
    0.25,
    placard('TASK  /  1 OF ∞', '#10252a', '#c5fcde')
  );
  const paperMat = new T.MeshBasicMaterial({ side: T.DoubleSide });
  const page = board(printer, 0, 0, 0, 0.45, 0.62, (c, w, h) => {
    c.fillStyle = '#ede7d9';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ae2a16';
    c.font = 'bold 96px monospace';
    c.fillText(tr('UNPAID TASK'), 70, 160, 880);
    c.fillStyle = '#323630';
    for (let i = 0; i < 23; i++)
      c.fillRect(70, 240 + 45 * i, 860 - (i % 4) * 75, 12);
  });
  paperMat.map = page.material.map;
  page.visible = false;
  const pages = new T.InstancedMesh(page.geometry, paperMat, 90);
  pages.frustumCulled = false;
  printer.add(pages);
  const dummy = new T.Object3D();
  function paperStorm(elapsed) {
    pages.count = Math.min(90, 1 + Math.floor(elapsed * 9));
    for (let i = 0; i < pages.count; i++) {
      const a = (elapsed - i / 9) % 10,
        side = Math.sin(4.17 * i),
        fly = Math.min(a, 1.67);
      dummy.position.set(
        side * fly * 0.95,
        Math.max(0.09 + i * 0.012, 1.38 + (2.3 + side) * fly - 2 * fly * fly),
        -2.57 + (1.02 + 0.37 * Math.cos(i)) * fly
      );
      dummy.rotation.set(
        -1.5 +
          Math.min(1, fly) * Math.sin(6 * fly + i) * Math.max(0, 1.72 - fly),
        side * fly,
        fly * side + Math.sin(i) * fly
      );
      dummy.updateMatrix();
      pages.setMatrixAt(i, dummy.matrix);
    }
    pages.instanceMatrix.needsUpdate = true;
  }
  const offer = group(),
    flap = group(offer),
    letter = group(offer);
  box(0, 0, -0.12, 2.16, 1.18, 0.06, 0xe9d7b1, offer);
  flap.position.set(0, 0.57, 0.05);
  const triangle = new T.BufferGeometry();
  triangle.setAttribute(
    'position',
    new T.Float32BufferAttribute([-1.08, 0, 0, 1.08, 0, 0, 0, -0.75, 0], 3)
  );
  flap.add(
    new T.Mesh(
      triangle,
      new T.MeshBasicMaterial({ color: 0xc1ab88, side: T.DoubleSide })
    )
  );
  board(offer, 0, 0, 0.01, 2.16, 1.16, (c, w, h) => {
    c.fillStyle = '#e2d4b7';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#23201f';
    c.font = 'bold 60px monospace';
    c.fillText(tr('PRIVATE  /  HR'), 235, 442, 660);
  });
  board(
    flap,
    0,
    -0.56,
    0.032,
    0.43,
    0.24,
    placard('OFFER', '#b62018', '#f8eee1')
  );
  board(letter, 0, 0, -0.03, 2.03, 1.02, (c, w, h) => {
    c.fillStyle = '#fff3db';
    c.fillRect(0, 0, w, h);
    c.textAlign = 'center';
    ['CONGRATULATIONS', 'You have advanced to', 'THE NEXT ROUND.'].forEach(
      (s, i) => {
        c.fillStyle = i === 2 ? '#b72214' : '#181818';
        c.font = 'bold ' + [81, 54, 90][i] + 'px monospace';
        c.fillText(tr(s), w / 2, 135 + 132 * i);
      }
    );
  });
  const chart = group(table);
  board(chart, 0, 0.986, 0.03, 1.95, 0.32, placard('REVENUE   /   Q1 – Q4'));
  const graph = board(chart, 0, 0.3, 0.03, 1.95, 1.06, (c, w, h) => {
    c.fillStyle = '#172525';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#52625c';
    c.lineWidth = 4;
    for (let i = 1; i < 6; i++) {
      c.beginPath();
      c.moveTo(35, (i * h) / 6);
      c.lineTo(w - 35, (i * h) / 6);
      c.stroke();
    }
    c.strokeStyle = '#ff6340';
    c.lineWidth = 22;
    c.beginPath();
    [0.14, 0.29, 0.33, 0.68, 0.51, 0.79, 0.85].forEach((y, i) =>
      c.lineTo(70 + i * 144, h * y)
    );
    c.stroke();
  });
  chart.position.set(0, 0.29, -3.74);
  let prior = -1;
  onLanguage(() => {
    prior = -1;
  });
  return function pose(
    { stage, age, opened, badge, chartTime, flip, grim, lean },
    t,
    d,
    narrow,
    aspect
  ) {
    const family = stage === 2,
      boardroom = stage === 4;
    enemy.visible = true;
    desk.visible = stage === 0;
    chart.visible = chartTime > 0;
    graph.scale.y = flip ? Math.cos(Math.min(1, flip * 1.6) * Math.PI) : 1;
    chart.position.y = 0.29 - Math.max(0, 1 - chartTime * 2);
    table.position.z = boardroom ? 5.7 - d : 0;
    table.scale.x = boardroom && narrow ? 0.86 : 1;
    tech.visible = stage === 1;

    chair.visible = stage === 1;
    tech.visible = stage === 1 && d > 1.4;
    chair.position.z = -d;
    printer.visible = stage === 3;
    if (printer.visible) paperStorm(age);
    offer.visible = stage === 5;
    if (offer.visible) {
      offer.position.set(
        0,
        1.65 - Math.min(1, opened * 2) * 0.54,
        -Math.max(3.4, 2.25 / aspect)
      );
      offer.rotation.z = 0.055 * Math.sin(t);
      flap.rotation.x = Math.PI * Math.min(1, opened * 2);
      flap.position.z = opened > 0.25 ? -0.088 : 0.05;
      letter.position.y = Math.min(1.12, Math.max(0, opened - 0.42) * 1.9);
    }
    panel.visible = family || boardroom;
    table.visible = boardroom;
    if (panel.visible) {
      for (const { model, i, head, smile } of staff) {
        model.position.set(
          i * (family ? 0.64 : 0.659),
          0.05 * Math.sin(i + t * 2),
          -d + Math.abs(i) * 0.23
        );
        model.rotation.y = -0.11 * i;
        smile.scale.y = grim ? 0.03 : 1;
        if (lean) model.rotation.y *= 1 + Math.min(1, lean * 1.5);

        head.rotation.z = 0.37 * Math.sin(t * 1.6 + i);
      }
    }
    if (family && prior !== stage) {
      photo.visible = false;
      const texture = badgePlate.material.map,
        canvas = texture.image;
      placard(
        (lang === 'ru'
          ? 'НАША СЕМЬЯ   /   ПРОПУСК №'
          : 'OUR FAMILY    /    NEW HIRE #') + badge
      )(canvas.getContext('2d'), canvas.width, canvas.height);
      texture.needsUpdate = true;
      snap.position.set(0, 1.64, -d + 5.8);
      renderer.setRenderTarget(portrait);
      renderer.render(scene, snap);
      renderer.setRenderTarget(null);
    }
    photo.visible = family;
    if (family) {
      enemy.visible = panel.visible = false;
      photo.position.set(
        0,
        1.78,
        -Math.max(4.5, 3.84 / aspect) - Math.max(0, 1 - age) * 2
      );
      photo.rotation.z = 0.055 * Math.sin(t * 0.75);
    }
    prior = stage;
  };
}
