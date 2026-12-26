import { tr, onLanguage } from './language.js';
import { props } from './props.js?v=4';
import * as T from './three.js';
import { mergeGeometries } from './merge.js';
export function hall(root) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(61, 1, 0.03, 42);
  const renderer = new T.WebGLRenderer({ antialias: false });
  root.append(renderer.domElement);
  function resize() {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        1.4,
        1300 / innerWidth,
        Math.sqrt(1050000 / (innerHeight * innerWidth))
      )
    );
    renderer.setSize(innerWidth, innerHeight);
  }
  resize();
  window.addEventListener('resize', resize);
  const uniforms = {
    time: { value: 0 },
    light: { value: 0 },
    alarm: { value: 0 },
    hr: { value: -9 },
    pulse: { value: 1 },
    dim: { value: 1 },
  };
  const surface = new T.ShaderMaterial({
    uniforms,
    vertexColors: true,
    vertexShader: `
varying vec3 p,n,c;
void main(){p=(modelMatrix*vec4(position,1.)).xyz;n=normalize(mat3(modelMatrix)*normal);c=color;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `
varying vec3 p,n,c;
uniform float time,light,alarm,hr,pulse,dim;
float hash(vec2 v){return fract(52.982*fract(dot(v,vec2(.06711,.005837))));}
void main(){
vec3 ray=p-cameraPosition;float d=length(ray);vec3 v=ray/d;
float z=mod(p.z+2.,4.)-2.;
float rough=hash(floor((p.xz+p.y*vec2(1.,.4))*240.));
float grit=hash(gl_FragCoord.xy+floor(time*18.));
vec3 rgb=vec3(.0);
for(int i=0;i<6;i++){
vec3 q=vec3(0,3.14,-4.*float(i))-p;
float dist=dot(q,q);
float li=.09+max(0.,dot(normalize(q),n));
float refl=max(0.,dot(reflect(v,n),normalize(q)));
float power=i==1?pulse:(i==4?.32:1.);
vec3 tint=i==3?vec3(1.6,.022,.006):vec3(.42,.84,.78);
rgb+=tint*power*(c*li*5./(1.+dist)+pow(refl,42.+rough*160.)*.44/(1.+dist*.025));
}
rgb*=dim;float red=exp(-abs(p.z+13.)*.56)+alarm;
rgb+=vec3(1.,.015,.003)*red*(c*1.6+.035);
float shadow=length(vec2(p.x*1.65,p.z-hr-.48));
if(p.y<.08)rgb*=.09+.91*smoothstep(.1,1.45,shadow);
float beam=smoothstep(.82,.994,-v.z);
rgb+=light*beam*(c*4.+.06)/(1.+d*d*.065);
rgb+=c*.042;
rgb*=.78+rough*.42;
rgb=mix(rgb,vec3(.028,.084,.079),1.-exp(-.011*d));
rgb+=vec3(.41,.012,.002)*exp(-abs(hr+13.)*.2)*smoothstep(9.,17.,-p.z)*.24;
gl_FragColor=vec4(pow(max(rgb,vec3(0.)),vec3(.68))+(grit-.5)*.048,1.);}`,
  });
  const pieces = [];
  function build(g, col, x, y, z, group = scene, rot = 0, mat = surface) {
    const m = new T.Mesh(g, mat);
    m.position.set(x, y, z);
    m.rotation.y = rot;
    if (mat === surface) {
      const color = new T.Color(col),
        a = [];
      for (let i = 0; i < g.attributes.position.count; i++)
        a.push(color.r, color.g, color.b);
      g.setAttribute('color', new T.Float32BufferAttribute(a, 3));
      if (group === scene) {
        m.updateMatrix();
        g.applyMatrix4(m.matrix);
        pieces.push(g);
        return m;
      }
    }
    group.add(m);
    return m;
  }
  function box(x, y, z, w, h, l, col, ...args) {
    return build(new T.BoxGeometry(w, h, l), col, x, y, z, ...args);
  }
  function lit(color) {
    return new T.MeshBasicMaterial({ color });
  }
  function sign(txt, x, y, z, w, h, bg, fg, rot = 0) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const map = new T.CanvasTexture(canvas);
    onLanguage(() => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 128);
      ctx.fillStyle = fg;
      ctx.font = 'bold 86px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(tr(txt), 256, 96, 470);
      map.needsUpdate = true;
    });
    map.colorSpace = T.SRGBColorSpace;
    build(
      new T.PlaneGeometry(w, h),
      0,
      x,
      y,
      z,
      scene,
      rot,
      new T.MeshBasicMaterial({ map })
    );
  }
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = glowCanvas.height = 128;
  let ctx = glowCanvas.getContext('2d'),
    grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  [1, 0.54, 0.22, 0.065, 0].forEach((v, i) =>
    grad.addColorStop(i / 4, 'rgba(255,255,255,' + v + ')')
  );
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const glowMap = new T.CanvasTexture(glowCanvas);
  function glow(x, y, z, w, h, color, opacity) {
    const s = new T.Sprite(
      new T.SpriteMaterial({
        map: glowMap,
        color,
        transparent: true,
        opacity,
        blending: T.AdditiveBlending,
        depthWrite: false,
      })
    );
    s.position.set(x, y, z);
    s.scale.set(w, h, 1);
    scene.add(s);
    return s;
  }
  box(0, -0.05, -10, 5, 0.1, 28, 0x727772);
  box(0, 3.28, -10, 5, 0.1, 28, 0x9daba3);
  for (let i = -2; i <= 23; i++) {
    box(0, 0.001, -i, 5, 0.002, 0.012, 0x282e2a);
    box(0, 3.225, -i, 5, 0.018, 0.024, 0x3e4640);
  }
  for (let i = -2; i <= 2; i++) {
    box(i, 0.001, -10, 0.012, 0.002, 27, 0x262d2b);
    box(i + 0.5, 3.225, -10, 0.025, 0.02, 27, 0x414943);
  }
  let faulty, halo;
  for (let i = 0; i < 6; i++) {
    const z = -4 * i;
    box(0, 3.18, z, 1.5, 0.085, 0.51, 0x222627);
    const lamp = lit(i === 3 ? 0xff3823 : 0xd6fff6);
    for (const a of [-1, 1])
      box(0, 3.129, z + a * 0.115, 1.38, 0.033, 0.121, 0, scene, 0, lamp);
    const s = glow(0, 3.06, z + 0.1, 4.5, 1.5, lamp.color, 0.34);
    if (i === 1) {
      faulty = lamp;
      halo = s;
    }
    for (const a of [-1, 1]) {
      const side = (x, y, d, w, h, l, c) => box(x * a, y, z + d, w, h, l, c);
      side(2.5, 1.6, 0, 0.12, 3.25, 4, 0xa3a489);
      side(2.41, 0.55, 0, 0.08, 1.1, 4, 0x354a46);
      for (const y of [0.08, 1.1, 3.12])
        side(2.36, y, 0, 0.12, 0.12, 4, 0x151c1c);
      side(2.36, 1.83, 0.76, 0.12, 1.42, 2.22, 0x17292c);
      for (let j = 0; j < 15; j++)
        side(2.28, 1.19 + j * 0.092, 0.76, 0.065, 0.047, 2.22, 0x637978);
      for (const k of [-0.36, 0.65, 1.87])
        side(2.24, 1.84, k, 0.12, 1.56, 0.065, 0x151d20);
      side(2.33, 1.31, -1.12, 0.2, 2.62, 1.3, 0x101617);
      side(2.21, 1.26, -1.12, 0.045, 2.5, 1.12, 0x635243);
      side(2.16, 1.07, -0.74, 0.14, 0.055, 0.23, 0xa59977);
      side(2.18, 1.77, -1.12, 0.03, 0.32, 0.55, 0x11191c);
      sign(
        '0' + (12 + i * 2 + (a + 1) / 2),
        a * 2.15,
        1.77,
        z - 1.12,
        0.46,
        0.18,
        '#172526',
        '#b3b7a4',
        (-a * Math.PI) / 2
      );
    }
  }
  box(0, 1.6, -16, 5, 3.2, 0.1, 0x59534b);
  box(0, 1.25, -15.89, 2.1, 2.5, 0.1, 0x141719);
  box(0, 1.23, -15.8, 0.065, 2.46, 0.02, 0, scene, 0, lit(0xff3711));
  sign('EXIT', 0, 2.8, -15.8, 1.05, 0.37, '#ec2107', '#fffad5');
  glow(0, 2.65, -15, 4, 2.7, 0xff1904, 0.65);
  for (let i = 0; i < 42; i++) {
    const x = Math.sin(i * 17.12) * 1.93,
      z = -0.23 - i * 0.34;
    box(
      x,
      0.006 + i * 0.00015,
      z,
      0.24,
      0.004,
      0.33,
      0xb2b09d,
      scene,
      i * 0.64
    );
  }
  for (const [x, z] of [
    [-1.64, -3],
    [1.58, -5.7],
    [-1.5, -9.7],
    [1.71, -11],
  ]) {
    for (let k = 0; k < 3; k++) {
      box(x, 0.19 + k * 0.36, z, 0.82, 0.355, 0.69, 0x353a34);
      box(x, 0.19 + k * 0.36, z + 0.35, 0.76, 0.32, 0.04, 0x777765);
      box(x, 0.22 + k * 0.36, z + 0.4, 0.25, 0.052, 0.06, 0x151818);
    }
    for (let k = 0; k < 7; k++)
      box(
        x,
        1.1 + k * 0.033,
        z,
        0.51,
        0.03,
        0.4,
        0xbeb899,
        scene,
        0.2 * Math.sin(k)
      );
  }
  scene.add(new T.Mesh(mergeGeometries(pieces), surface));
  pieces.forEach((g) => g.dispose());
  const enemy = new T.Group(),
    face = new T.Group();
  scene.add(enemy);
  enemy.add(face);
  face.position.y = 2.09;
  function oval(parent, x, y, z, w, h, d, c, mat) {
    const m = build(
      new T.SphereGeometry(1, 24, 18),
      c,
      x,
      y,
      z,
      parent,
      0,
      mat
    );
    m.scale.set(w, h, d);
    return m;
  }
  const black = 0x100f12,
    bone = 0xb9a893;
  oval(enemy, 0, 1.46, 0, 0.324, 0.585, 0.194, black);
  oval(enemy, 0, 1.76, 0, 0.43, 0.146, 0.182, black);
  oval(enemy, 0, 1.94, 0, 0.098, 0.23, 0.1, bone);
  oval(enemy, 0, 1.65, 0.149, 0.13, 0.23, 0.041, 0xe7e2ca);
  oval(enemy, 0, 1.49, 0.19, 0.047, 0.33, 0.025, 0xa20e0a);
  box(0.209, 1.56, 0.154, 0.115, 0.076, 0.015, 0xe9e8d7, enemy);
  oval(face, 0, 0.036, 0, 0.163, 0.276, 0.173, bone);
  oval(face, 0, 0.135, -0.035, 0.177, 0.202, 0.169, black);
  const limbs = [];
  for (const a of [-1, 1]) {
    const arm = new T.Group(),
      leg = new T.Group();
    enemy.add(arm, leg);
    arm.position.set(a * 0.36, 1.76, 0);
    leg.position.set(a * 0.133, 1.09, 0);
    oval(leg, 0, -0.54, 0, 0.108, 0.621, 0.118, black);
    oval(leg, 0, -1.02, 0.05, 0.113, 0.078, 0.204, black);
    oval(arm, 0, -0.47, 0, 0.084, 0.55, 0.093, black);
    oval(arm, 0, -1, 0, 0.061, 0.156, 0.057, bone);
    for (let j = -2; j < 3; j++)
      oval(
        arm,
        j * 0.023,
        -1.15,
        0,
        0.012,
        0.135 - Math.abs(j) * 0.019,
        0.014,
        bone
      );
    limbs.push({ a, arm, leg });
    oval(face, a * 0.074, 0.046, 0.151, 0.054, 0.032, 0.033, 0x030203);
    oval(face, a * 0.074, 0.046, 0.183, 0.008, 0.009, 0.007, 0, lit(0xfff3cc));
  }
  const smile = new T.Group();
  face.name = 'head';
  smile.name = 'smile';
  face.add(smile);
  smile.position.y = -0.116;
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.014,
      y = x * x * 4,
      z = 0.16 - x * x * 2;
    oval(smile, x, y, z, 0.017, 0.038, 0.018, 0x0a0202);
    oval(smile, x, y + 0.008, z + 0.02, 0.006, 0.014, 0.006, 0, lit(0xd8c7a4));
  }
  // Batch rigid parts before cloning the panel. Each joint still moves independently.
  for (const joint of [
    enemy,
    face,
    smile,
    ...limbs.flatMap(({ arm, leg }) => [arm, leg]),
  ]) {
    const groups = new Map();
    for (const mesh of joint.children) {
      if (!mesh.isMesh) continue;
      const key =
        mesh.material === surface ? 'surface' : mesh.material.color.getHex();
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(mesh);
    }
    for (const meshes of groups.values()) {
      if (meshes.length < 2) continue;
      const parts = meshes.map((m) => {
        m.updateMatrix();
        return m.geometry.applyMatrix4(m.matrix);
      });
      joint.add(new T.Mesh(mergeGeometries(parts), meshes[0].material));
      for (const mesh of meshes) {
        joint.remove(mesh);
        mesh.geometry.dispose();
      }
    }
  }
  const pose = props({ scene, box, enemy, lit, renderer });
  let step = 0,
    last = 0;
  return function draw(
    t,
    d,
    menu,
    flash,
    stress,
    shake,
    look,
    shot = { stage: -1 }
  ) {
    const { stage } = shot;
    const salary = stage === 0 ? stress : 0;
    smile.scale.set(1 + salary * 0.32, 1 + salary * 0.92, 1);
    uniforms.dim.value = stage === 0 ? 1.58 - salary * 1.46 : 1;
    step += Math.abs(last - d) * 1.9;
    last = d;
    enemy.position.set(0.07 * Math.sin(step), 0.027 * Math.cos(step * 2), -d);
    face.rotation.z = 0.21 * Math.sin(t * 0.8) + stress * 0.46;
    face.rotation.x = 0.13 + 0.14 * Math.cos(t);
    for (const { a, arm, leg } of limbs) {
      leg.rotation.x = a * Math.sin(step) * 0.31;
      arm.rotation.x = -a * Math.sin(step) * 0.25 - flash * 0.75;
      arm.rotation.z = a * (0.095 + 0.04 * Math.cos(t * 2));
    }
    const flicker = Math.sin(t * 11) > 0.93 && Math.sin(t * 3) > 0.4 ? 0.19 : 1;
    faulty.color.setRGB(0.62 * flicker, flicker, 0.88 * flicker);
    halo.material.opacity = flicker * 0.35;
    Object.entries({
      time: t,
      hr: -d,
      light: flash,
      pulse: flicker,
      alarm: stress * 0.6,
    }).forEach(([k, v]) => (uniforms[k].value = v));
    const narrow = camera.aspect < 0.9;
    camera.position.set(
      0.046 * Math.sin(t) + shake * 0.09 * Math.sin(72 * t),
      1.54 + 0.026 * Math.cos(t * 1.5) + look * 0.15,
      0
    );
    camera.rotation.order = 'YXZ';
    camera.rotation.y =
      menu && !narrow
        ? Math.atan(0.24 * camera.aspect)
        : 0.012 * Math.sin(t * 0.53);
    camera.rotation.x = menu
      ? narrow
        ? -0.32
        : -0.045
      : -0.165 * (1 - look) +
        Math.max(0, 1 - d / 3) * 0.82 +
        shake * 0.06 * Math.cos(57 * t);
    camera.rotation.z = 0.009 * Math.cos(t * 0.52) + shake * 0.04;
    if (stage >= 0) {
      const narrow = camera.aspect < 0.86;
      const framing = [0.125, 0.148, 0.126, 0.205, 0.122, 0.115][stage];
      camera.rotation.x =
        -framing -
        (narrow ? 0.042 : 0) +
        0.08 * look +
        0.026 * shake * Math.sin(t * 38);
      camera.position.y = 1.54 + 0.013 * Math.cos(t * 1.5);
      if (stage === 1 && d < 2.5) camera.rotation.x += (2.5 - d) * 0.44;
      if (stage === 4 && narrow) {
        camera.position.z = 0;
        camera.rotation.y = Math.sin(t * 0.77) * 0.012;
      }
    }
    if (innerHeight <= 570 && innerWidth > innerHeight && stage >= 0)
      camera.rotation.y = -Math.atan(0.238 * camera.aspect);
    pose(shot, t, d, narrow, camera.aspect);
    renderer.render(scene, camera);
  };
}
