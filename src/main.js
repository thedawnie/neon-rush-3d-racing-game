import * as THREE from 'three';
import './style.css';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080b18);
scene.fog = new THREE.Fog(0x080b18, 24, 115);

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 180);
camera.position.set(0, 7.2, 13);
camera.lookAt(0, 0, -8);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
document.querySelector('#game').prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0x9dbbff, 0x151020, 1.5));
const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
keyLight.position.set(-5, 12, 7);
keyLight.castShadow = true;
scene.add(keyLight);
const cyanLight = new THREE.PointLight(0x00dfff, 18, 35);
cyanLight.position.set(-7, 4, -12);
scene.add(cyanLight);
const pinkLight = new THREE.PointLight(0xff176b, 15, 35);
pinkLight.position.set(7, 3, -22);
scene.add(pinkLight);

const road = new THREE.Mesh(
  new THREE.PlaneGeometry(12, 180),
  new THREE.MeshStandardMaterial({ color: 0x171c2d, roughness: 0.9 })
);
road.rotation.x = -Math.PI / 2;
road.position.set(0, -0.08, -48);
road.receiveShadow = true;
scene.add(road);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(180, 180),
  new THREE.MeshStandardMaterial({ color: 0x080b18, roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.set(0, -0.16, -48);
scene.add(ground);

const laneMarkers = [];
for (let z = 8; z > -110; z -= 9) {
  for (const x of [-2, 2]) {
    const marker = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.025, 3.8),
      new THREE.MeshBasicMaterial({ color: 0x30dff5 })
    );
    marker.position.set(x, 0.005, z);
    marker.userData.initialZ = z;
    scene.add(marker);
    laneMarkers.push(marker);
  }
}
const edgeLines = [];
for (const x of [-5.8, 5.8]) {
  const line = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.04, 180),
    new THREE.MeshBasicMaterial({ color: 0xff2f79 })
  );
  line.position.set(x, 0.015, -48);
  scene.add(line);
  edgeLines.push(line);
}

const roadside = [];
const postGeometry = new THREE.BoxGeometry(0.18, 1.3, 0.18);
const postMaterial = new THREE.MeshStandardMaterial({ color: 0x27e7ff, emissive: 0x087c91, emissiveIntensity: 2 });
for (let z = 10; z > -110; z -= 10) {
  for (const x of [-7.5, 7.5]) {
    const post = new THREE.Mesh(postGeometry, postMaterial);
    post.position.set(x, 0.55, z);
    post.userData.initialZ = z;
    scene.add(post);
    roadside.push(post);
  }
}

function createFinishLine() {
  const finish = new THREE.Group();
  const lightMaterial = new THREE.MeshBasicMaterial({ color: 0xf4f7ff });
  const darkMaterial = new THREE.MeshBasicMaterial({ color: 0x090b16 });
  const cyanMaterial = new THREE.MeshBasicMaterial({ color: 0x27e7ff });
  const pinkMaterial = new THREE.MeshBasicMaterial({ color: 0xff426d });

  for (let row = 0; row < 2; row++) {
    for (let column = 0; column < 24; column++) {
      const tile = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.035, 0.5),
        (row + column) % 2 === 0 ? lightMaterial : darkMaterial
      );
      tile.position.set(-5.75 + column * 0.5, 0.025, row === 0 ? -0.25 : 0.25);
      finish.add(tile);
    }
  }

  for (const x of [-6.15, 6.15]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.2, 0.18), cyanMaterial);
    post.position.set(x, 2.1, 0);
    finish.add(post);

    const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.78), pinkMaterial);
    flag.position.set(x > 0 ? x + 0.68 : x - 0.68, 3.3, 0);
    flag.rotation.y = x > 0 ? -Math.PI / 2 : Math.PI / 2;
    finish.add(flag);

    const neon = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.38), pinkMaterial);
    neon.position.set(x, 4.15, 0);
    finish.add(neon);
  }

  const banner = new THREE.Mesh(new THREE.BoxGeometry(12.7, 0.16, 0.16), cyanMaterial);
  banner.position.set(0, 4.15, 0);
  finish.add(banner);

  finish.position.set(0, 0, -80);
  finish.visible = false;
  scene.add(finish);
  return finish;
}

const finishLine = createFinishLine();

function createCar(color, accent = 0x27e7ff) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color, metalness: 0.65, roughness: 0.28 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x101522, metalness: 0.3, roughness: 0.35 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x142d45, metalness: 0.7, roughness: 0.18 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.48, 3.15), bodyMat);
  body.position.y = 0.62; body.castShadow = true; group.add(body);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.2, 1.0), bodyMat);
  hood.position.set(0, 0.88, -0.9); group.add(hood);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.58, 1.42), glassMat);
  cabin.position.set(0, 1.08, 0.35); cabin.castShadow = true; group.add(cabin);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.1, 1.1), darkMat);
  roof.position.set(0, 1.4, 0.35); group.add(roof);
  for (const x of [-0.84, 0.84]) {
    for (const z of [-0.95, 1.0]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 16), darkMat);
      wheel.rotation.z = Math.PI / 2; wheel.position.set(x, 0.38, z); group.add(wheel);
    }
  }
  const glowMat = new THREE.MeshBasicMaterial({ color: accent });
  for (const x of [-0.52, 0.52]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.08), glowMat);
    lamp.position.set(x, 0.72, -1.6); group.add(lamp);
  }
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff244f });
  for (const x of [-0.55, 0.55]) {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.08), tailMat);
    tail.position.set(x, 0.72, 1.6); group.add(tail);
  }
  return group;
}

const player = createCar(0x10b8d0);
player.position.set(0, 0, 5);
scene.add(player);

const traffic = [];
const trafficColors = [0xff315d, 0xffb02e, 0x8d62ff, 0xf1f4ff, 0x38db8a];
const laneX = [-4, 0, 4];
function spawnTraffic(z = -95) {
  const lane = Math.floor(Math.random() * laneX.length);
  const car = createCar(trafficColors[Math.floor(Math.random() * trafficColors.length)], 0xffffff);
  car.scale.setScalar(0.92);
  car.position.set(laneX[lane], 0, z);
  scene.add(car);
  traffic.push(car);
}

const ui = {
  score: document.querySelector('#score'),
  speed: document.querySelector('#speed'),
  distance: document.querySelector('#distance'),
  best: document.querySelector('#best-score'),
  final: document.querySelector('#final-score'),
  gameOverMode: document.querySelector('#game-over-mode'),
  gameOverDistance: document.querySelector('#game-over-distance'),
  gameOverTime: document.querySelector('#game-over-time'),
  start: document.querySelector('#start-screen'),
  over: document.querySelector('#game-over-screen'),
  pause: document.querySelector('#pause-screen'),
  pauseButton: document.querySelector('#pause-btn'),
  victory: document.querySelector('#victory-screen'),
  prize: document.querySelector('#prize-screen'),
  raceProgress: document.querySelector('#race-progress'),
  progressFill: document.querySelector('#progress-fill'),
  progressText: document.querySelector('#progress-text'),
  victoryScore: document.querySelector('#victory-score'),
  victoryDistance: document.querySelector('#victory-distance'),
  victoryTime: document.querySelector('#victory-time'),
  celebration: document.querySelector('#celebration'),
  gift: document.querySelector('#gift-box'),
  giftInstruction: document.querySelector('#gift-instruction'),
  prizeReveal: document.querySelector('#prize-reveal'),
  nextActions: document.querySelector('#next-actions'),
  message: document.querySelector('#message')
};
let state = 'ready';
let currentMode = 'endless';
let score = 0;
let distance = 0;
let speed = 28;
let targetX = 0;
let spawnTimer = 0;
let lastTime = 0;
let elapsedTime = 0;
let prizeRevealTimer = null;
const raceDistance = 5000;
let best = Number(localStorage.getItem('neonRushBest') || 0);
ui.best.textContent = best.toString();

const keys = {};
window.addEventListener('keydown', e => {
  const key = e.key.toLowerCase();
  if ((key === 'escape' || key === 'p') && !e.repeat) {
    e.preventDefault();
    if (state === 'playing') pauseGame();
    else if (state === 'paused') resumeGame();
    return;
  }
  if (state === 'playing') {
    keys[key] = true;
    if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key)) e.preventDefault();
  }
});
window.addEventListener('keyup', e => {
  keys[e.key.toLowerCase()] = false;
});

function clearDrivingKeys() {
  Object.keys(keys).forEach(key => delete keys[key]);
}

function resetTraffic() {
  traffic.forEach(car => scene.remove(car));
  traffic.length = 0;
}

function updateBestScore() {
  best = Math.max(best, score);
  localStorage.setItem('neonRushBest', String(best));
  ui.best.textContent = best.toString();
}

function resetRaceState() {
  if (prizeRevealTimer !== null) {
    window.clearTimeout(prizeRevealTimer);
    prizeRevealTimer = null;
  }
  resetTraffic();
  score = 0; distance = 0; speed = 28; targetX = 0; spawnTimer = 0;
  elapsedTime = 0;
  clearDrivingKeys();
  player.position.set(0, 0, 5);
  player.rotation.z = 0;
  finishLine.visible = false;
  finishLine.position.z = -80;
  laneMarkers.forEach(marker => {
    marker.position.z = marker.userData.initialZ;
  });
  roadside.forEach(post => {
    post.position.z = post.userData.initialZ;
  });
  ui.over.classList.add('hidden');
  ui.pause.classList.add('hidden');
  ui.pauseButton.classList.add('hidden');
  ui.victory.classList.add('hidden');
  ui.prize.classList.add('hidden');
  ui.message.classList.remove('show');
  ui.gift.classList.remove('open');
  ui.prizeReveal.classList.remove('show');
  ui.nextActions.classList.add('hidden');
  ui.giftInstruction.style.display = '';
  ui.giftInstruction.textContent = 'CLICK THE GIFT TO OPEN IT!';
  ui.celebration.replaceChildren();
}

function startGame(mode = currentMode) {
  resetRaceState();
  currentMode = mode;
  state = 'playing';
  ui.start.classList.add('hidden');
  ui.pauseButton.classList.remove('hidden');
  ui.raceProgress.classList.toggle('hidden', mode !== 'career');
  updateHud();
  lastTime = performance.now();
}

function showMainMenu() {
  resetRaceState();
  currentMode = 'endless';
  state = 'ready';
  ui.start.classList.remove('hidden');
  ui.raceProgress.classList.add('hidden');
  updateHud();
}

function pauseGame() {
  if (state !== 'playing') return;
  state = 'paused';
  clearDrivingKeys();
  ui.pause.classList.remove('hidden');
  ui.pauseButton.classList.add('hidden');
}

function resumeGame() {
  if (state !== 'paused') return;
  state = 'playing';
  clearDrivingKeys();
  ui.pause.classList.add('hidden');
  ui.pauseButton.classList.remove('hidden');
  lastTime = performance.now();
}

function endGame() {
  state = 'over';
  clearDrivingKeys();
  updateBestScore();
  ui.final.textContent = score.toString().padStart(6, '0');
  ui.gameOverMode.textContent = currentMode === 'career' ? 'CAREER MODE' : 'ENDLESS MODE';
  ui.gameOverDistance.textContent = currentMode === 'career'
    ? `${(distance / 1000).toFixed(2)} / 5.00 KM`
    : `${Math.floor(distance)} M`;
  ui.gameOverTime.textContent = formatTime(elapsedTime);
  ui.pauseButton.classList.add('hidden');
  ui.pause.classList.add('hidden');
  ui.over.classList.remove('hidden');
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
}

function completeCareerRace() {
  state = 'victory';
  distance = raceDistance;
  updateBestScore();
  ui.victoryScore.textContent = score.toString().padStart(6, '0');
  ui.victoryDistance.textContent = '5.00 KM';
  ui.victoryTime.textContent = formatTime(elapsedTime);
  ui.pauseButton.classList.add('hidden');
  ui.pause.classList.add('hidden');
  ui.victory.classList.remove('hidden');
  launchCelebration();
}

function launchCelebration() {
  ui.celebration.replaceChildren();
  const colors = ['#27e7ff', '#8d62ff', '#ff426d', '#f7e36d', '#ffffff'];
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty('--color', colors[i % colors.length]);
    piece.style.setProperty('--duration', `${3 + Math.random() * 3}s`);
    piece.style.setProperty('--delay', `${-Math.random() * 5}s`);
    piece.style.setProperty('--rotation', `${Math.random() * 360}deg`);
    ui.celebration.append(piece);
  }
}

function openGift() {
  if (ui.gift.classList.contains('open')) return;
  ui.gift.classList.add('open');
  ui.giftInstruction.style.display = 'none';
  prizeRevealTimer = window.setTimeout(() => {
    ui.prizeReveal.classList.add('show');
    ui.nextActions.classList.remove('hidden');
    prizeRevealTimer = null;
  }, 420);
}

document.querySelector('#career-btn').addEventListener('click', () => startGame('career'));
document.querySelector('#endless-btn').addEventListener('click', () => startGame('endless'));
document.querySelector('#restart-btn').addEventListener('click', () => startGame(currentMode));
document.querySelector('#game-over-menu-btn').addEventListener('click', showMainMenu);
document.querySelector('#pause-btn').addEventListener('click', pauseGame);
document.querySelector('#pause-resume-btn').addEventListener('click', resumeGame);
document.querySelector('#pause-restart-btn').addEventListener('click', () => startGame(currentMode));
document.querySelector('#pause-menu-btn').addEventListener('click', showMainMenu);
document.querySelector('#play-again-btn').addEventListener('click', () => startGame('career'));
document.querySelector('#main-menu-btn').addEventListener('click', showMainMenu);
document.querySelector('#claim-btn').addEventListener('click', () => {
  state = 'prize';
  ui.victory.classList.add('hidden');
  ui.prize.classList.remove('hidden');
});
ui.gift.addEventListener('click', openGift);
ui.gift.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openGift();
  }
});

function updateHud() {
  ui.score.textContent = score.toString().padStart(6, '0');
  ui.speed.innerHTML = `${Math.round(speed * 4)} <i>KM/H</i>`;
  if (currentMode === 'career') {
    const km = distance / 1000;
    ui.distance.innerHTML = `${km.toFixed(2)} / 5.00 <i>KM</i>`;
    ui.progressText.textContent = `${km.toFixed(2)} / 5.00 KM`;
    ui.progressFill.style.width = `${Math.min(100, distance / raceDistance * 100)}%`;
  } else {
    ui.distance.innerHTML = `${Math.floor(distance)} <i>M</i>`;
  }
}

function update(dt) {
  if (state !== 'playing') return;
  elapsedTime += dt;
  if (keys.arrowleft || keys.a) targetX = Math.max(-4, targetX - 7 * dt);
  if (keys.arrowright || keys.d) targetX = Math.min(4, targetX + 7 * dt);
  if (keys.arrowup || keys.w) speed = Math.min(54, speed + 22 * dt);
  else speed = Math.max(28, speed - 8 * dt);
  if (keys.arrowdown || keys.s) speed = Math.max(12, speed - 35 * dt);

  player.position.x += (targetX - player.position.x) * Math.min(1, dt * 9);
  player.rotation.z = (targetX - player.position.x) * -0.045;
  distance += speed * dt * 0.7;
  if (currentMode === 'career') distance = Math.min(raceDistance, distance);
  score = Math.floor(distance * 10);

  if (currentMode === 'career') {
    const remaining = raceDistance - distance;
    if (remaining <= 120) {
      finishLine.visible = true;
      finishLine.position.z = 5 - remaining * 0.7;
    }
    if (distance >= raceDistance) {
      completeCareerRace();
      updateHud();
      return;
    }
  }

  const worldSpeed = speed * dt;
  laneMarkers.forEach(m => { m.position.z += worldSpeed; if (m.position.z > 12) m.position.z -= 117; });
  roadside.forEach(p => { p.position.z += worldSpeed; if (p.position.z > 12) p.position.z -= 120; });

  spawnTimer += dt;
  const spawnEvery = Math.max(0.58, 1.45 - distance / 900);
  if (spawnTimer >= spawnEvery) { spawnTraffic(); spawnTimer = 0; }

  for (let i = traffic.length - 1; i >= 0; i--) {
    const car = traffic[i];
    car.position.z += worldSpeed * 0.82;
    if (car.position.z > 13) {
      scene.remove(car); traffic.splice(i, 1);
      score += 100;
      continue;
    }
    const closeZ = Math.abs(car.position.z - player.position.z) < 2.35;
    const closeX = Math.abs(car.position.x - player.position.x) < 1.35;
    if (closeZ && closeX) { endGame(); break; }
  }

  updateHud();
}

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - (lastTime || now)) / 1000, 0.04);
  lastTime = now;
  update(dt);
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

document.querySelectorAll('.touch-controls button').forEach(button => {
  const key = button.dataset.key;
  const press = event => {
    event.preventDefault();
    if (state !== 'playing') return;
    keys[key] = true;
  };
  const release = event => {
    event.preventDefault();
    keys[key] = false;
  };
  button.addEventListener('pointerdown', press);
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
});
