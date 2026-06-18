let scene, camera, renderer, particles;
const MAX_COUNT = 15000;
let targetPositions = new Float32Array(MAX_COUNT * 3);
let velocities = new Float32Array(MAX_COUNT * 3);
let targetColors = new Float32Array(MAX_COUNT * 3);
const mouseWorld = new THREE.Vector3(-9999, -9999, 0);
let autoRotate = false;
let repelMode = false;
let currentShape = 'heart';
let currentPalette = 'pink';
let speedFactor = 1;
let isDragging = false;
let prevMouse = { x: 0, y: 0 };
let lastTime = performance.now();
let frameCount = 0;
let fpsTime = performance.now();

const palettes = {
  pink:   { h1: 0.95, h2: 0.98, s: 0.9 },
  blue:   { h1: 0.60, h2: 0.65, s: 0.95 },
  green:  { h1: 0.40, h2: 0.45, s: 0.9 },
  fire:   { h1: 0.05, h2: 0.10, s: 1.0 },
  purple: { h1: 0.75, h2: 0.80, s: 0.9 },
  white:  { h1: 0.0,  h2: 0.0,  s: 0.0 }
};

function init() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x050008);
  document.getElementById('canvas-wrap').appendChild(renderer.domElement);
  camera.position.z = 30;
  createParticles();
  setupEvents();
  morphToShape('heart');
  animate();
}

function getColor(x, y, z) {
  const p = palettes[currentPalette];
  if (p.s === 0) {
    const l = 0.6 + Math.random() * 0.3;
    return { r: l, g: l, b: l };
  }
  const depth = Math.abs(z) / 5;
  const hue = p.h1 + (Math.random() - 0.5) * 0.08 + depth * 0.05;
  const c = new THREE.Color();
  c.setHSL(hue, p.s, 0.55 + depth * 0.2 + Math.random() * 0.1);
  return { r: c.r, g: c.g, b: c.b };
}

function createParticles() {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(MAX_COUNT * 3);
  const col = new Float32Array(MAX_COUNT * 3);
  for (let i = 0; i < MAX_COUNT; i++) {
    const pt = heartPoint();
    pos[i * 3] = pt.x; pos[i * 3 + 1] = pt.y; pos[i * 3 + 2] = pt.z;
    col[i * 3] = 1; col[i * 3 + 1] = 0.4; col[i * 3 + 2] = 0.6;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    blending: THREE.AdditiveBlending,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
    depthWrite: false
  });
  particles = new THREE.Points(geo, mat);
  scene.add(particles);
}

function heartPoint() {
  const t = Math.random() * Math.PI * 2;
  const r = Math.sqrt(Math.random());
  return {
    x: r * 16 * Math.pow(Math.sin(t), 3) * 0.7,
    y: r * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.7,
    z: (Math.random() - 0.5) * 5
  };
}

function spherePoint(i, total) {
  const phi = Math.acos(-1 + (2 * i) / total);
  const theta = Math.sqrt(total * Math.PI) * phi;
  return {
    x: 12 * Math.cos(theta) * Math.sin(phi),
    y: 12 * Math.sin(theta) * Math.sin(phi),
    z: 12 * Math.cos(phi)
  };
}

function dnaPoint(i, total) {
  const t = (i / total) * Math.PI * 20;
  const strand = i % 3 === 0 ? 1 : -1;
  const x = Math.cos(t + strand * Math.PI) * 5;
  const z = Math.sin(t + strand * Math.PI) * 5;
  const y = (t / Math.PI - 10) * 2.5;
  return {
    x: x + (Math.random() - 0.5) * 0.3,
    y: y + (Math.random() - 0.5) * 0.3,
    z: z + (Math.random() - 0.5) * 0.3
  };
}

function galaxyPoint(i, total) {
  const armCount = 3;
  const arm = i % armCount;
  const t = (i / total) * Math.PI * 6;
  const r = 2 + t * 2.5;
  const angle = t + (arm * Math.PI * 2 / armCount);
  const spread = r * 0.15;
  return {
    x: Math.cos(angle) * r + (Math.random() - 0.5) * spread,
    y: (Math.random() - 0.5) * 1.5,
    z: Math.sin(angle) * r + (Math.random() - 0.5) * spread
  };
}

function wavePoint(i, total) {
  const cols = Math.ceil(Math.sqrt(total) * 2.5);
  const col = i % cols;
  const row = Math.floor(i / cols);
  const x = (col / cols) * 28 - 14;
  const z = (row / (total / cols)) * 20 - 10;
  const y = Math.sin(x * 0.5) * 2 + Math.cos(z * 0.4) * 2;
  return { x, y, z };
}

function cubePoint() {
  const face = Math.floor(Math.random() * 6);
  const u = (Math.random() - 0.5) * 16;
  const v = (Math.random() - 0.5) * 16;
  const h = 8;
  const pts = [[u, h, v], [u, -h, v], [h, u, v], [-h, u, v], [u, v, h], [u, v, -h]];
  const p = pts[face];
  return {
    x: p[0] + (Math.random() - 0.5) * 0.3,
    y: p[1] + (Math.random() - 0.5) * 0.3,
    z: p[2] + (Math.random() - 0.5) * 0.3
  };
}

function morphToShape(shape) {
  currentShape = shape;
  document.querySelectorAll('.ctrl-btn[data-shape]').forEach(b => {
    b.classList.toggle('active', b.dataset.shape === shape);
  });
  document.getElementById('status-pill').textContent = shape.toUpperCase();
  document.getElementById('morphText').value = '';
  document.getElementById('center-hint').style.opacity = '0';

  for (let i = 0; i < MAX_COUNT; i++) {
    let pt;
    if (shape === 'heart')       pt = heartPoint();
    else if (shape === 'sphere') pt = spherePoint(i, MAX_COUNT);
    else if (shape === 'dna')    pt = dnaPoint(i, MAX_COUNT);
    else if (shape === 'galaxy') pt = galaxyPoint(i, MAX_COUNT);
    else if (shape === 'wave')   pt = wavePoint(i, MAX_COUNT);
    else if (shape === 'cube')   pt = cubePoint();
    else pt = heartPoint();

    targetPositions[i * 3]     = pt.x;
    targetPositions[i * 3 + 1] = pt.y;
    targetPositions[i * 3 + 2] = pt.z;

    const c = getColor(pt.x, pt.y, pt.z);
    targetColors[i * 3]     = c.r;
    targetColors[i * 3 + 1] = c.g;
    targetColors[i * 3 + 2] = c.b;
  }
  showToast(shape.charAt(0).toUpperCase() + shape.slice(1) + ' mode');
}

function createTextPoints(text) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const fontSize = 120;
  const padding = 40;
  ctx.font = `bold ${fontSize}px system-ui, sans-serif`;
  const metrics = ctx.measureText(text);
  canvas.width = metrics.width + padding * 2;
  canvas.height = fontSize + padding * 2;
  ctx.fillStyle = 'white';
  ctx.font = `bold ${fontSize}px system-ui, sans-serif`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = imageData.data;
  const pts = [];
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] > 128) {
      const x = (i / 4) % canvas.width;
      const y = Math.floor((i / 4) / canvas.width);
      if (Math.random() < 0.28) {
        pts.push({
          x: (x - canvas.width / 2) / (fontSize / 15),
          y: -(y - canvas.height / 2) / (fontSize / 15)
        });
      }
    }
  }
  return pts;
}

function morphToText(text) {
  document.getElementById('status-pill').textContent = 'TEXT';
  document.querySelectorAll('.ctrl-btn[data-shape]').forEach(b => b.classList.remove('active'));
  document.getElementById('center-hint').style.opacity = '0';
  const pts = createTextPoints(text);
  for (let i = 0; i < MAX_COUNT; i++) {
    if (i < pts.length) {
      targetPositions[i * 3]     = pts[i].x;
      targetPositions[i * 3 + 1] = pts[i].y;
      targetPositions[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
      const c = getColor(pts[i].x, pts[i].y, 0);
      targetColors[i * 3]     = c.r;
      targetColors[i * 3 + 1] = c.g;
      targetColors[i * 3 + 2] = c.b;
    } else {
      const a = Math.random() * Math.PI * 2;
      const r = 30 + Math.random() * 20;
      targetPositions[i * 3]     = Math.cos(a) * r;
      targetPositions[i * 3 + 1] = Math.sin(a) * r;
      targetPositions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      targetColors[i * 3] = 0; targetColors[i * 3 + 1] = 0; targetColors[i * 3 + 2] = 0;
    }
  }
}

function setupEvents() {
  document.getElementById('morphText').addEventListener('input', e => {
    const t = e.target.value.trim();
    if (t === '') morphToShape('heart');
    else morphToText(t);
  });

  document.querySelectorAll('.ctrl-btn[data-shape]').forEach(btn => {
    btn.addEventListener('click', () => morphToShape(btn.dataset.shape));
  });

  document.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
      currentPalette = dot.dataset.palette;
      const t = document.getElementById('morphText').value.trim();
      if (t) morphToText(t);
      else morphToShape(currentShape);
      showToast(dot.title + ' palette');
    });
  });

  document.getElementById('speedRange').addEventListener('input', e => {
    speedFactor = e.target.value / 5;
    document.getElementById('speedVal').textContent = e.target.value;
  });

  document.getElementById('particleRange').addEventListener('input', e => {
    document.getElementById('particleVal').textContent = e.target.value;
    particles.material.size = 0.08 + (e.target.value / 10) * 0.25;
  });

  document.getElementById('autoRotateBtn').addEventListener('click', toggleAutoRotate);
  document.getElementById('repelBtn').addEventListener('click', toggleRepel);
  document.getElementById('screenshot-btn').addEventListener('click', takeScreenshot);
  document.getElementById('clear-btn').addEventListener('click', clearText);

  const el = renderer.domElement;

  el.addEventListener('mousedown', e => {
    isDragging = true;
    prevMouse = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener('mouseup', () => isDragging = false);

  window.addEventListener('mousemove', e => {
    if (isDragging) {
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      particles.rotation.y += dx * 0.008;
      particles.rotation.x += dy * 0.008;
      prevMouse = { x: e.clientX, y: e.clientY };
    }
    const mx = (e.clientX / window.innerWidth) * 2 - 1;
    const my = -(e.clientY / window.innerHeight) * 2 + 1;
    const v = new THREE.Vector3(mx, my, 0.5);
    v.unproject(camera);
    const d = v.sub(camera.position).normalize();
    const dist = -camera.position.z / d.z;
    mouseWorld.copy(camera.position).add(d.multiplyScalar(dist));
  });

  el.addEventListener('touchstart', e => {
    isDragging = true;
    prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  el.addEventListener('touchend', () => isDragging = false);
  el.addEventListener('touchmove', e => {
    const dx = e.touches[0].clientX - prevMouse.x;
    const dy = e.touches[0].clientY - prevMouse.y;
    particles.rotation.y += dx * 0.008;
    particles.rotation.x += dy * 0.008;
    prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });

  el.addEventListener('wheel', e => {
    camera.position.z = Math.max(10, Math.min(60, camera.position.z + e.deltaY * 0.05));
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'h' || e.key === 'H') morphToShape('heart');
    if (e.key === 'r' || e.key === 'R') toggleAutoRotate();
    if (e.key === 'Escape') clearText();
  });
}

function toggleAutoRotate() {
  autoRotate = !autoRotate;
  document.getElementById('autoRotateBtn').classList.toggle('active', autoRotate);
  document.getElementById('rotate-indicator').textContent = autoRotate ? 'AUTO ROTATE ON' : '';
  showToast(autoRotate ? 'Auto rotate on' : 'Auto rotate off');
}

function toggleRepel() {
  repelMode = !repelMode;
  const btn = document.getElementById('repelBtn');
  btn.textContent = repelMode ? 'Repel Mode' : 'Attract Mode';
  btn.classList.toggle('active', repelMode);
  showToast(repelMode ? 'Repel mode' : 'Attract mode');
}

function clearText() {
  document.getElementById('morphText').value = '';
  morphToShape('heart');
}

function takeScreenshot() {
  renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = 'particle-art.png';
  a.click();
  showToast('Screenshot saved!');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.opacity = '1';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.style.opacity = '0', 1800);
}

function animate() {
  requestAnimationFrame(animate);

  const now = performance.now();
  const dt = Math.min((now - lastTime) / 16.7, 3);
  lastTime = now;

  frameCount++;
  if (now - fpsTime > 1000) {
    document.getElementById('fps').textContent = 'FPS: ' + Math.round(frameCount * 1000 / (now - fpsTime));
    frameCount = 0;
    fpsTime = now;
  }

  if (autoRotate) particles.rotation.y += 0.003 * dt;

  const pos = particles.geometry.attributes.position.array;
  const col = particles.geometry.attributes.color.array;
  const sp = speedFactor * dt;
  const repelSign = repelMode ? -1 : 1;

  for (let i = 0; i < MAX_COUNT * 3; i += 3) {
    const mx = pos[i]     - mouseWorld.x;
    const my = pos[i + 1] - mouseWorld.y;
    const mz = pos[i + 2] - mouseWorld.z;
    const d2 = mx * mx + my * my + mz * mz;

    if (d2 < 36 && d2 > 0.001) {
      const dist = Math.sqrt(d2);
      const force = (6 - dist) / 6;
      velocities[i]     += (mx / dist) * force * repelSign * 1.5;
      velocities[i + 1] += (my / dist) * force * repelSign * 1.5;
      velocities[i + 2] += (mz / dist) * force * repelSign * 1.5;
    }

    velocities[i]     += (targetPositions[i]     - pos[i])     * 0.075 * sp;
    velocities[i + 1] += (targetPositions[i + 1] - pos[i + 1]) * 0.075 * sp;
    velocities[i + 2] += (targetPositions[i + 2] - pos[i + 2]) * 0.075 * sp;

    velocities[i]     *= 0.83;
    velocities[i + 1] *= 0.83;
    velocities[i + 2] *= 0.83;

    pos[i]     += velocities[i];
    pos[i + 1] += velocities[i + 1];
    pos[i + 2] += velocities[i + 2];

    col[i]     += (targetColors[i]     - col[i])     * 0.08;
    col[i + 1] += (targetColors[i + 1] - col[i + 1]) * 0.08;
    col[i + 2] += (targetColors[i + 2] - col[i + 2]) * 0.08;
  }

  particles.geometry.attributes.position.needsUpdate = true;
  particles.geometry.attributes.color.needsUpdate = true;
  renderer.render(scene, camera);
}

init();