import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CARDS } from './cards-config.js';

// ---------- DOM Elements ----------
const body = document.body;
const previewWrap = document.getElementById('preview-canvas-wrap');
const arContainer = document.getElementById('ar-container');
const statusBanner = document.getElementById('status-banner');
const cardTabsEl = document.getElementById('card-tabs');
const partChipsEl = document.getElementById('part-chips');

const hudCodeEl = document.getElementById('hud-card-code');
const hudTitleEl = document.getElementById('hud-card-title');
const hudShortEl = document.getElementById('hud-card-short');

const cameraStatePanel = document.getElementById('camera-state-panel');
const cameraStateTitle = document.getElementById('camera-state-title');
const cameraStateDesc = document.getElementById('camera-state-desc');
const btnRetryCamera = document.getElementById('btn-retry-camera');
const btnFallbackPreview = document.getElementById('btn-fallback-preview');

const tooltipCardEl = document.getElementById('tooltip-card');
const tooltipTitleEl = document.getElementById('tooltip-title');
const tooltipDescEl = document.getElementById('tooltip-desc');
const tooltipMetaEl = document.getElementById('tooltip-meta');
const tooltipCloseBtn = document.getElementById('tooltip-close');

const btnModePreview = document.getElementById('btn-mode-preview');
const btnModeAr = document.getElementById('btn-mode-ar');
const btnExplode = document.getElementById('btn-explode');
const btnExplodeLabel = document.getElementById('btn-explode-label');
const btnSpin = document.getElementById('btn-spin');
const btnReset = document.getElementById('btn-reset');
const btnArPin = document.getElementById('btn-ar-pin');
const btnArPinLabel = document.getElementById('btn-ar-pin-label');
const btnArCamera = document.getElementById('btn-ar-camera');
const btnArCameraLabel = document.getElementById('btn-ar-camera-label');
const btnArReset = document.getElementById('btn-ar-reset');
const btnArAdjust = document.getElementById('btn-ar-adjust');

const btnOpenGuide = document.getElementById('btn-open-guide');
const onboardingBackdrop = document.getElementById('onboarding-backdrop');
const btnCloseGuide = document.getElementById('btn-close-guide');
const btnOnboardAr = document.getElementById('btn-onboard-ar');
const btnOnboardPreview = document.getElementById('btn-onboard-preview');
const btnToggleHud = document.getElementById('btn-toggle-hud');
const btnShowHud = document.getElementById('btn-show-hud');
const btnToggleChips = document.getElementById('btn-toggle-chips');
const chipsCountBadge = document.getElementById('chips-count-badge');

const arAdjustDrawer = document.getElementById('ar-adjust-drawer');
const btnCloseAdjust = document.getElementById('btn-close-adjust');
const btnPresetDesk = document.getElementById('btn-preset-desk');
const btnPresetUpright = document.getElementById('btn-preset-upright');
const rangeArScale = document.getElementById('range-ar-scale');
const valArScale = document.getElementById('val-ar-scale');
const rangeArTilt = document.getElementById('range-ar-tilt');
const valArTilt = document.getElementById('val-ar-tilt');
const rangeArLift = document.getElementById('range-ar-lift');
const valArLift = document.getElementById('val-ar-lift');
const btnArAutoSpin = document.getElementById('btn-ar-autospin');
const btnArResetAdjust = document.getElementById('btn-ar-reset-adjust');

// ---------- Shared State ----------
let currentMode = 'preview'; // 'preview' | 'ar'
let activeCardIndex = 0;
let isExploded = false;
let explodeProgress = 0;
let autoRotatePreview = false;
let selectedPartKey = null;

// AR state
let MindARThreeClass = null;
let mindarThree = null;
let arStarted = false;
let arBusy = false;
let arTrackedOnce = false;
let arCurrentlyTracked = false;
let isArPinned = false;
let arPreferUserCam = false;
let availableVideoDevices = [];
let selectedVideoDeviceIdx = -1;
let requestedInitialCard = false;
let arUserScale = 1.0;
let arTiltDeg = 20; // Default Hadap Kamera (20 deg isometric front)
let arLift = 0;
let arAutoSpin = false;
let arLastTapBindCleanup = null;

// Gyroscope & Card-Stay World Lock state
const AXIS_X = new THREE.Vector3(1, 0, 0);
const AXIS_Y = new THREE.Vector3(0, 1, 0);
const AXIS_Z = new THREE.Vector3(0, 0, 1);
const DEG_TO_RAD = Math.PI / 180;
const latestImuQuat = new THREE.Quaternion();
const arLockBasePos = new THREE.Vector3(0, -0.02, -1.55);
const arLockBaseQuat = new THREE.Quaternion();
let arLockImuRef = null;
let imuReady = false;
let imuListenerAttached = false;
const arLastTrackedPos = new THREE.Vector3(0, -0.02, -1.55);
const arLastTrackedQuat = new THREE.Quaternion();
let arHasLastPose = false;

function handleDeviceOrientation(e) {
  if (typeof e.alpha !== 'number' || typeof e.beta !== 'number' || typeof e.gamma !== 'number') return;
  const orientDeg = (window.screen?.orientation?.angle ?? window.orientation ?? 0);
  const orientRad = orientDeg * DEG_TO_RAD;
  const imuEuler = new THREE.Euler(e.beta * DEG_TO_RAD, e.gamma * DEG_TO_RAD, e.alpha * DEG_TO_RAD, 'ZXY');
  const qDev = new THREE.Quaternion().setFromEuler(imuEuler);
  const qScreen = new THREE.Quaternion().setFromAxisAngle(AXIS_Z, -orientRad);
  latestImuQuat.copy(qDev).multiply(qScreen);
  imuReady = true;
}

async function ensureMotionSensor() {
  if (typeof DeviceOrientationEvent === 'undefined') return false;
  if (typeof DeviceOrientationEvent.requestPermission === 'function') {
    try {
      const state = await DeviceOrientationEvent.requestPermission();
      if (state !== 'granted') return false;
    } catch {
      return false;
    }
  }
  if (!imuListenerAttached) {
    window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });
    imuListenerAttached = true;
  }
  return true;
}

const previewRigs = new Map();
const arRigs = new Map();

const gltfLoader = new GLTFLoader();
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

let bannerTimer = null;

// ---------- UI Feedback Helpers ----------
function showBanner(html, { isSuccess = false, autoHideMs = 0 } = {}) {
  if (bannerTimer) {
    clearTimeout(bannerTimer);
    bannerTimer = null;
  }
  statusBanner.innerHTML = html;
  statusBanner.classList.toggle('is-success', isSuccess);
  statusBanner.classList.add('visible');
  if (autoHideMs > 0) {
    bannerTimer = setTimeout(() => {
      statusBanner.classList.remove('visible');
    }, autoHideMs);
  }
}

function hideBanner() {
  if (bannerTimer) {
    clearTimeout(bannerTimer);
    bannerTimer = null;
  }
  statusBanner.classList.remove('visible', 'is-success');
}

function showCameraFallback(title, desc, showRetry = true) {
  cameraStateTitle.textContent = title;
  cameraStateDesc.innerHTML = desc;
  btnRetryCamera.hidden = !showRetry;
  cameraStatePanel.hidden = false;
  body.classList.remove('is-scanning');
}

function hideCameraFallback() {
  cameraStatePanel.hidden = true;
}

// ---------- Model Rigging & Highlight Engine ----------
function prepareCardRig(gltfScene, cardDef) {
  const partsMap = new Map();
  const pickableMeshes = [];
  const spinners = [];

  for (const [partKey, meta] of Object.entries(cardDef.parts)) {
    const node = gltfScene.getObjectByName(partKey);
    if (!node) continue;

    const basePos = node.position.clone();
    const explodeOffset = new THREE.Vector3(...meta.explode);
    const explodePos = basePos.clone().add(explodeOffset);
    const partMeshes = [];

    node.traverse((child) => {
      if (!child.isMesh) return;
      if (Array.isArray(child.material)) {
        child.material = child.material.map((m) => m.clone());
      } else if (child.material) {
        child.material = child.material.clone();
      }
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      mats.forEach((m) => {
        if (m && m.transparent && m.opacity < 0.6) {
          m.depthWrite = false;
        }
      });
      child.userData.partKey = partKey;
      child.userData.origEmissive = mats.map((m) => ({
        color: m.emissive ? m.emissive.clone() : new THREE.Color(0x000000),
        intensity: m.emissiveIntensity ?? 1.0
      }));
      partMeshes.push(child);
      pickableMeshes.push(child);
    });

    partsMap.set(partKey, { node, meta, basePos, explodePos, partMeshes });
  }

  if (Array.isArray(cardDef.spinParts)) {
    for (const sp of cardDef.spinParts) {
      const entry = partsMap.get(sp.meshName);
      if (entry) {
        spinners.push({ node: entry.node, axis: sp.axis, speed: sp.speed });
      }
    }
  }

  return {
    root: gltfScene,
    pivotGroup: null,
    anchor: null,
    cardDef,
    partsMap,
    pickableMeshes,
    spinners,
    userQuat: new THREE.Quaternion()
  };
}

function setPartHighlight(rig, partKey) {
  if (!rig) return;
  const glowHex = rig.cardDef.emissive || rig.cardDef.accent;
  for (const [key, entry] of rig.partsMap.entries()) {
    const isSelected = key === partKey;
    for (const mesh of entry.partMeshes) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m, idx) => {
        if (!m.emissive) return;
        const orig = mesh.userData.origEmissive[idx];
        if (isSelected) {
          m.emissive.set(glowHex);
          m.emissiveIntensity = Math.max(0.55, orig.intensity * 0.65 + 0.55);
        } else {
          m.emissive.copy(orig.color);
          m.emissiveIntensity = orig.intensity;
        }
      });
    }
  }
}

function updateRigAnimations(rig, dt, targetExplode) {
  if (!rig) return;
  for (const entry of rig.partsMap.values()) {
    entry.node.position.lerpVectors(entry.basePos, entry.explodePos, targetExplode);
  }
  for (const sp of rig.spinners) {
    sp.node.rotation[sp.axis] += sp.speed * dt;
  }
}

// ---------- UI Sync ----------
function syncCardHeader(cardDef) {
  document.documentElement.style.setProperty('--accent', cardDef.accent);
  hudCodeEl.textContent = cardDef.code;
  hudTitleEl.textContent = cardDef.title;
  if (hudShortEl) hudShortEl.textContent = cardDef.shortName;
}

function renderPartChips(cardDef) {
  partChipsEl.innerHTML = '';
  const entries = Object.entries(cardDef.parts);
  if (chipsCountBadge) chipsCountBadge.textContent = `Bagian (${entries.length})`;
  let idx = 1;
  for (const [partKey, meta] of entries) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'part-chip' + (selectedPartKey === partKey ? ' active' : '');
    chip.textContent = `${idx}. ${meta.title.split('(')[0].trim()}`;
    chip.addEventListener('click', () => {
      selectPart(selectedPartKey === partKey ? null : partKey);
      if (window.innerWidth <= 680) {
        body.classList.remove('chips-open');
        btnToggleChips?.classList.remove('is-active');
        btnToggleChips?.setAttribute('aria-expanded', 'false');
      }
    });
    partChipsEl.appendChild(chip);
    idx += 1;
  }
}

function selectPart(partKey) {
  selectedPartKey = partKey;
  const cardDef = CARDS[activeCardIndex];
  const rig = currentMode === 'preview' ? previewRigs.get(activeCardIndex) : arRigs.get(activeCardIndex);
  setPartHighlight(rig, partKey);

  const keys = Object.keys(cardDef.parts);
  [...partChipsEl.children].forEach((el, i) => {
    el.classList.toggle('active', keys[i] === partKey);
  });

  if (partKey && cardDef.parts[partKey]) {
    setAdjustDrawerOpen(false);
    const info = cardDef.parts[partKey];
    const partNum = keys.indexOf(partKey) + 1;
    tooltipTitleEl.textContent = `${partNum}. ${info.title}`;
    tooltipDescEl.textContent = info.description;
    tooltipMetaEl.textContent = `${cardDef.code} · ${cardDef.title} · ${cardDef.category}`;
    tooltipCardEl.classList.add('visible');
    body.classList.add('has-selection');
  } else {
    tooltipCardEl.classList.remove('visible');
    body.classList.remove('has-selection');
  }
}

tooltipCloseBtn.addEventListener('click', () => selectPart(null));

function syncExplodeButtons() {
  btnExplode.classList.toggle('is-active', isExploded);
  btnExplode.setAttribute('aria-pressed', String(isExploded));
  btnExplodeLabel.textContent = isExploded ? 'Susun Kembali' : 'Exploded View';
}

// ---------- Preview 3D Engine ----------
const previewRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
previewRenderer.setSize(window.innerWidth, window.innerHeight);
previewRenderer.outputEncoding = THREE.sRGBEncoding;
previewRenderer.toneMapping = THREE.ACESFilmicToneMapping;
previewRenderer.toneMappingExposure = 1.08;
previewWrap.appendChild(previewRenderer.domElement);

const previewScene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(previewRenderer);
previewScene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const previewCam = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.05, 50);
previewCam.position.set(-0.98, 1.02, 1.72);

function updatePreviewFraming() {
  const w = window.innerWidth;
  const h = window.innerHeight || 1;
  const aspect = w / h;
  previewCam.aspect = aspect;
  previewCam.fov = aspect < 1 ? Math.min(68, 44 / Math.max(0.62, aspect)) : 44;
  previewCam.updateProjectionMatrix();
  previewRenderer.setSize(w, h);
}
updatePreviewFraming();

const controls = new OrbitControls(previewCam, previewRenderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 0.7;
controls.maxDistance = 4.2;
controls.target.set(0, 0.16, 0);
controls.addEventListener('start', () => {
  body.classList.add('has-interacted');
});

// Cool architectural studio drafting rings for spatial scale
const gridHelper = new THREE.GridHelper(2.4, 12, 0xa8b3c2, 0xcad3df);
gridHelper.position.y = -0.002;
if (Array.isArray(gridHelper.material)) {
  gridHelper.material.forEach((m) => {
    m.transparent = true;
    m.opacity = 0.5;
  });
} else {
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.5;
}
previewScene.add(gridHelper);

const ringMat = new THREE.MeshBasicMaterial({
  color: 0x9aa6b8,
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.55
});
[0.46, 0.92].forEach((r) => {
  const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.006, 72), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -0.001;
  previewScene.add(ring);
});

const previewKey = new THREE.DirectionalLight(0xfffdf9, 1.28);
previewKey.position.set(2.5, 4.0, 2.5);
const previewFill = new THREE.DirectionalLight(0xdbeafe, 0.52);
previewFill.position.set(-2.5, 1.8, -2.0);
previewScene.add(previewKey, previewFill, new THREE.HemisphereLight(0xfcfcfd, 0xcbd5e1, 0.45));

const previewContainer = new THREE.Group();
previewScene.add(previewContainer);

function syncActiveCardUI(idx) {
  activeCardIndex = idx;
  const cardDef = CARDS[idx];
  syncCardHeader(cardDef);
  selectPart(null);
  renderPartChips(cardDef);

  [...cardTabsEl.children].forEach((tab, i) => {
    tab.classList.toggle('active', i === idx);
  });
  return cardDef;
}

async function loadPreviewCard(idx) {
  const cardDef = syncActiveCardUI(idx);

  for (const r of previewRigs.values()) {
    r.root.visible = false;
  }

  let rig = previewRigs.get(idx);
  if (!rig) {
    showBanner(`Memuat model 3D ${cardDef.title}...`);
    try {
      const gltf = await gltfLoader.loadAsync(cardDef.glb);
      gltf.scene.scale.setScalar(cardDef.previewScale);
      rig = prepareCardRig(gltf.scene, cardDef);
      previewContainer.add(rig.root);
      previewRigs.set(idx, rig);
      hideBanner();
    } catch (err) {
      console.error('Failed loading GLB:', err);
      showBanner(`Gagal memuat ${cardDef.title}. Muat ulang halaman untuk mencoba lagi.`);
      return;
    }
  }
  rig.root.visible = true;
  previewContainer.rotation.y = 0;
  setPartHighlight(rig, null);
}

CARDS.forEach((c, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'card-tab' + (idx === 0 ? ' active' : '');
  btn.innerHTML = `<span class="num">${c.code}</span><span>${c.shortName}</span>`;
  btn.addEventListener('click', () => loadPreviewCard(idx));
  cardTabsEl.appendChild(btn);
});

// Raycast Tap Detection + Multi-Touch Pinch Zoom (works in Preview & AR Mode)
function bindTapRaycast(
  domElement,
  getCamera,
  getActiveRig,
  onDragDelta = null,
  onWheelZoom = null,
  onPinchZoom = null
) {
  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let lastY = 0;
  let pointerActive = false;
  let prevPinchDist = 0;
  let wasMultiTouch = false;
  const activePointers = new Map();

  const onPointerDown = (e) => {
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 1) {
      pointerActive = true;
      wasMultiTouch = false;
      downX = e.clientX;
      downY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
    } else if (activePointers.size === 2) {
      pointerActive = false;
      wasMultiTouch = true;
      const [p1, p2] = [...activePointers.values()];
      prevPinchDist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
    }
  };

  const onPointerMove = (e) => {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 2 && onPinchZoom) {
      const [p1, p2] = [...activePointers.values()];
      const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      if (prevPinchDist > 12 && dist > 12) {
        onPinchZoom(dist / prevPinchDist);
      }
      prevPinchDist = dist;
      return;
    }

    if (!pointerActive || !onDragDelta || activePointers.size !== 1) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) {
      onDragDelta(dx, dy);
    }
  };

  const onPointerUp = (e) => {
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) {
      prevPinchDist = 0;
    }
    if (!pointerActive || wasMultiTouch) {
      if (activePointers.size === 0) pointerActive = false;
      return;
    }
    pointerActive = false;
    const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
    if (dist > 8) return;

    const rig = getActiveRig();
    if (!rig || !rig.root.visible) return;
    const cam = getCamera();
    if (!cam) return;

    const rect = domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    pointer.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(pointer, cam);
    const hits = raycaster.intersectObjects(rig.pickableMeshes, false);

    if (hits.length > 0) {
      const partKey = hits[0].object.userData.partKey;
      selectPart(selectedPartKey === partKey ? null : partKey);
    } else {
      selectPart(null);
    }
  };

  const onWheel = (e) => {
    if (onWheelZoom) {
      e.preventDefault();
      onWheelZoom(e.deltaY);
    }
  };

  domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  if (onWheelZoom) {
    domElement.addEventListener('wheel', onWheel, { passive: false });
  }

  return () => {
    domElement.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    if (onWheelZoom) {
      domElement.removeEventListener('wheel', onWheel);
    }
  };
}

bindTapRaycast(previewRenderer.domElement, () => previewCam, () => previewRigs.get(activeCardIndex));

// Preview Animation Loop
const clock = new THREE.Clock();
previewRenderer.setAnimationLoop(() => {
  if (currentMode !== 'preview') return;
  const dt = Math.min(clock.getDelta(), 0.05);
  const targetExp = isExploded ? 1 : 0;
  explodeProgress += (targetExp - explodeProgress) * Math.min(1, dt * 6.5);

  const rig = previewRigs.get(activeCardIndex);
  if (rig) {
    updateRigAnimations(rig, dt, explodeProgress);
    if (autoRotatePreview) {
      previewContainer.rotation.y += dt * 0.45;
    }
  }
  controls.update();
  previewRenderer.render(previewScene, previewCam);
});

// ---------- MindAR Camera Lifecycle & AR Interaction Engine ----------
let arPinPivot = null;

async function checkTargetsMindExists() {
  try {
    const res = await fetch('./markers/targets.mind', { method: 'HEAD' });
    return res.ok;
  } catch {
    return false;
  }
}

async function detectCameras() {
  if (!navigator.mediaDevices?.enumerateDevices) return [];
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    availableVideoDevices = devices.filter((d) => d.kind === 'videoinput');
    updateCameraButtonLabel();
    return availableVideoDevices;
  } catch {
    return [];
  }
}

function getPreferredCameraIds() {
  let userDeviceId = null;
  let environmentDeviceId = null;
  const realCams = availableVideoDevices.filter(
    (d) => d.deviceId && !/(obs|virtual|snap|broadcast|ndi)/i.test(d.label || '')
  );
  const pool = realCams.length > 0 ? realCams : availableVideoDevices.filter((d) => Boolean(d.deviceId));

  for (const dev of pool) {
    const label = (dev.label || '').toLowerCase();
    if (!label) continue;
    if (!environmentDeviceId && /(back|rear|environment)/.test(label) && !/(wide|macro|depth|tele)/.test(label)) {
      environmentDeviceId = dev.deviceId;
    } else if (!userDeviceId && /(front|user|facetime|integrated|webcam|hd camera|usb)/.test(label)) {
      userDeviceId = dev.deviceId;
    }
  }

  // Only default to pool[0] when an explicit non-empty device label confirms single physical desktop cam
  if (!environmentDeviceId && pool.some((d) => (d.label || '').trim().length > 0) && pool.length === 1) {
    environmentDeviceId = pool[0].deviceId;
  }

  if (availableVideoDevices.length > 0 && selectedVideoDeviceIdx >= 0) {
    const chosenId = availableVideoDevices[selectedVideoDeviceIdx]?.deviceId;
    if (chosenId) {
      if (arPreferUserCam) {
        userDeviceId = chosenId;
      } else {
        environmentDeviceId = chosenId;
      }
    }
  }
  return { userDeviceId, environmentDeviceId };
}

function updateCameraButtonLabel(activeTrack = null) {
  const activeLabel = (activeTrack?.label || '').toLowerCase();
  if (availableVideoDevices.length <= 1) {
    btnArCameraLabel.textContent = arPreferUserCam ? 'Kamera Depan' : 'Kamera';
    return;
  }
  if (/(back|rear|environment)/.test(activeLabel)) {
    btnArCameraLabel.textContent = `Belakang (${selectedVideoDeviceIdx + 1}/${availableVideoDevices.length})`;
  } else if (/(front|user|facetime|integrated|webcam)/.test(activeLabel)) {
    btnArCameraLabel.textContent = `Depan (${selectedVideoDeviceIdx + 1}/${availableVideoDevices.length})`;
  } else {
    const idx = selectedVideoDeviceIdx >= 0 ? selectedVideoDeviceIdx + 1 : 1;
    btnArCameraLabel.textContent = `Kamera ${idx}/${availableVideoDevices.length}`;
  }
}

function syncPinButtonState() {
  const canPin = arTrackedOnce || isArPinned;
  btnArPin.disabled = !canPin;
  btnArPin.classList.toggle('is-active', isArPinned);
  btnArPin.setAttribute('aria-pressed', String(isArPinned));
  if (isArPinned) {
    btnArPinLabel.textContent = 'Terkunci';
    btnArPin.title = 'Lepas kunci untuk scan kartu lain atau kembalikan ke pelacakan normal';
  } else {
    btnArPinLabel.textContent = 'Kunci';
    btnArPin.title = arTrackedOnce
      ? 'Kunci 3D di tempat kartu agar HP/kamera dapat memutar untuk melihat sisi lain'
      : 'Scan kartu terlebih dahulu untuk mengunci 3D di kartu';
  }
}

function rotateRigByScreenDelta(rig, dx, dy) {
  if (!rig) return;
  if (!rig.userQuat) rig.userQuat = new THREE.Quaternion();
  const qYaw = new THREE.Quaternion().setFromAxisAngle(AXIS_Y, dx * 0.0085);
  const qPitch = new THREE.Quaternion().setFromAxisAngle(AXIS_X, dy * 0.0085);
  rig.userQuat.premultiply(qYaw).premultiply(qPitch).normalize();
  applyArTransformToRig(rig);
}

function applyArTransformToRig(rig) {
  if (!rig || !rig.pivotGroup) return;
  if (!rig.userQuat) rig.userQuat = new THREE.Quaternion();
  const tiltQuat = new THREE.Quaternion().setFromAxisAngle(AXIS_X, arTiltDeg * DEG_TO_RAD);
  rig.pivotGroup.quaternion.copy(rig.userQuat).multiply(tiltQuat);
  rig.root.scale.setScalar(rig.cardDef.arScale * arUserScale * (isArPinned ? 0.94 : 1.0));
  rig.pivotGroup.position.set(0, 0, isArPinned ? 0 : arLift);
}

function applyArTransformAll() {
  if (isArPinned) {
    applyArTransformToRig(arRigs.get(activeCardIndex));
  } else {
    for (const rig of arRigs.values()) {
      applyArTransformToRig(rig);
    }
  }
}

function syncAdjustUI() {
  rangeArScale.value = arUserScale.toFixed(2);
  valArScale.textContent = `${arUserScale.toFixed(2)}×`;
  rangeArTilt.value = String(Math.round(arTiltDeg));
  valArTilt.textContent = `${arTiltDeg >= 0 ? '+' : ''}${Math.round(arTiltDeg)}°`;
  rangeArLift.value = arLift.toFixed(2);
  valArLift.textContent = arLift >= 0 ? `+${arLift.toFixed(2)}` : arLift.toFixed(2);

  btnPresetDesk.classList.toggle('active', Math.abs(arTiltDeg - 20) <= 18);
  btnPresetUpright.classList.toggle('active', arTiltDeg >= 65);
  btnArAutoSpin.classList.toggle('is-active', arAutoSpin);
  btnArAutoSpin.setAttribute('aria-pressed', String(arAutoSpin));
}

function setAdjustDrawerOpen(open) {
  const shouldOpen = open && currentMode === 'ar';
  arAdjustDrawer.hidden = !shouldOpen;
  btnArAdjust.classList.toggle('is-active', shouldOpen);
  btnArAdjust.setAttribute('aria-expanded', String(shouldOpen));
  if (shouldOpen) {
    selectPart(null);
    body.classList.remove('chips-open');
    btnToggleChips?.classList.remove('is-active');
    syncAdjustUI();
  }
}

function setGuideOpen(open) {
  onboardingBackdrop.hidden = !open;
  if (!open) {
    try { sessionStorage.setItem('fajar_onboarded', '1'); } catch { /* ignore */ }
  }
}

async function pinActiveARModel() {
  const rig = arRigs.get(activeCardIndex);
  if (!rig || !rig.pivotGroup || !mindarThree) return;
  await ensureMotionSensor();

  if (!arPinPivot) {
    arPinPivot = new THREE.Group();
    mindarThree.scene.add(arPinPivot);
  }

  const anchorGroup = rig.anchor?.group;
  if (anchorGroup?.visible) {
    anchorGroup.updateWorldMatrix(true, false);
    anchorGroup.matrixWorld.decompose(arLockBasePos, arLockBaseQuat, new THREE.Vector3());
    arLastTrackedPos.copy(arLockBasePos);
    arLastTrackedQuat.copy(arLockBaseQuat);
    arHasLastPose = true;
  } else if (arHasLastPose) {
    arLockBasePos.copy(arLastTrackedPos);
    arLockBaseQuat.copy(arLastTrackedQuat);
  } else {
    arLockBasePos.set(0, -0.02, -1.55);
    arLockBaseQuat.identity();
  }
  arLockImuRef = imuReady ? latestImuQuat.clone() : null;

  arPinPivot.position.copy(arLockBasePos);
  arPinPivot.quaternion.copy(arLockBaseQuat);
  arPinPivot.visible = true;

  arPinPivot.add(rig.pivotGroup);
  isArPinned = true;
  applyArTransformToRig(rig);
  body.classList.remove('is-scanning');
  syncPinButtonState();
  showBanner(
    imuReady
      ? `${rig.cardDef.title} terkunci di kartu — putar kamera/HP untuk melihat sisi lain atau seret 360°.`
      : `${rig.cardDef.title} terkunci di posisi kartu — seret 360° atau cubit untuk ubah ukuran.`,
    { isSuccess: true, autoHideMs: 3200 }
  );
}

function unpinARModel() {
  if (!isArPinned) return;
  const rig = arRigs.get(activeCardIndex);
  if (rig && rig.pivotGroup && rig.anchor?.group) {
    rig.anchor.group.add(rig.pivotGroup);
    applyArTransformToRig(rig);
  }
  if (arPinPivot) {
    arPinPivot.visible = false;
  }
  isArPinned = false;
  arLockImuRef = null;
  syncPinButtonState();
  if (!arCurrentlyTracked && currentMode === 'ar') {
    body.classList.add('is-scanning');
  }
  hideBanner();
}

function safeStopAR() {
  unpinARModel();
  if (mindarThree) {
    try {
      mindarThree.renderer.setAnimationLoop(null);
    } catch {
      // ignore
    }
    try {
      if (mindarThree.controller) {
        mindarThree.controller.stopProcessVideo();
      }
    } catch {
      // ignore
    }
    const vid = mindarThree.video || arContainer.querySelector('video');
    if (vid?.srcObject) {
      vid.srcObject.getTracks().forEach((t) => {
        try { t.stop(); } catch { /* ignore */ }
      });
    }
    arContainer.querySelectorAll('video').forEach((v) => v.remove());
  }
  arStarted = false;
  arCurrentlyTracked = false;
  body.classList.remove('is-scanning');
}

function destroyMindARInstance() {
  safeStopAR();
  if (arLastTapBindCleanup) {
    arLastTapBindCleanup();
    arLastTapBindCleanup = null;
  }
  if (mindarThree) {
    try {
      mindarThree.renderer.dispose();
    } catch {
      // ignore
    }
    mindarThree = null;
  }
  arPinPivot = null;
  arRigs.clear();
  arContainer.innerHTML = '';
}

async function resolveRealCameraError(err) {
  if (err && err.name) return err;
  if (!navigator.mediaDevices?.getUserMedia) return err;
  const { userDeviceId, environmentDeviceId } = getPreferredCameraIds();
  const deviceId = arPreferUserCam ? userDeviceId : environmentDeviceId;
  const videoConstraint = deviceId
    ? { deviceId: { exact: deviceId } }
    : { facingMode: arPreferUserCam ? 'user' : 'environment' };
  try {
    const testStream = await navigator.mediaDevices.getUserMedia({ audio: false, video: videoConstraint });
    testStream.getTracks().forEach((t) => t.stop());
    return new Error('MindAR video stream gagal diinisialisasi');
  } catch (realErr) {
    return realErr;
  }
}

function formatCameraError(err) {
  const name = err?.name || '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
    return {
      title: 'Izin Kamera Ditolak',
      desc: 'Klik ikon gembok atau kamera di bilah alamat browser, izinkan akses kamera untuk <strong>faj.ar</strong>, lalu tekan Coba Kamera Lagi.'
    };
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return {
      title: 'Kamera Tidak Terdeteksi',
      desc: 'Perangkat ini tidak memiliki kamera aktif. Sambungkan webcam atau lanjutkan eksplorasi 6 kartu melalui <strong>Preview 3D</strong>.'
    };
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return {
      title: 'Kamera Sedang Digunakan',
      desc: 'Tutup aplikasi lain yang sedang mengakses webcam (seperti Zoom, Meet, atau OBS) lalu tekan Coba Kamera Lagi.'
    };
  }
  if (name === 'OverconstrainedError') {
    return {
      title: 'Kamera Tidak Mendukung Mode Ini',
      desc: 'Kamera perangkat menolak resolusi/arah yang diminta. Tekan Coba Kamera Lagi atau pindah ke Preview 3D.'
    };
  }
  return {
    title: 'Kamera Tidak Dapat Diakses',
    desc: `Browser gagal membuka feed kamera (${err?.message || 'akses dibatasi'}). Pastikan halaman dibuka via <strong>HTTPS</strong> atau <strong>localhost</strong>.`
  };
}

async function buildAndStartMindAR() {
  if (!MindARThreeClass) {
    const mod = await import('mindar-image-three');
    MindARThreeClass = mod.MindARThree;
  }

  // Wait one animation frame so #ar-container has non-zero layout bounds before MindAR sizing
  await new Promise((resolve) => requestAnimationFrame(resolve));

  if (!mindarThree) {
    await detectCameras();
    const { userDeviceId, environmentDeviceId } = getPreferredCameraIds();

    // Intercept MindAR's internal unguarded window.resize listener so destroyed/unready controllers never throw
    let mindarInternalResize = null;
    const origWinAdd = window.addEventListener.bind(window);
    window.addEventListener = function(type, listener, options) {
      if (type === 'resize') {
        mindarInternalResize = listener;
        return;
      }
      return origWinAdd(type, listener, options);
    };
    try {
      mindarThree = new MindARThreeClass({
        container: arContainer,
        imageTargetSrc: './markers/targets.mind',
        maxTrack: 1,
        filterMinCF: 0.0005,
        filterBeta: 150,
        warmupTolerance: 2,
        missTolerance: 10,
        uiLoading: 'no',
        uiScanning: 'no',
        uiError: 'no',
        userDeviceId: userDeviceId || undefined,
        environmentDeviceId: environmentDeviceId || undefined
      });
    } finally {
      delete window.addEventListener;
    }
    mindarThree._internalResizeFn = mindarInternalResize;
    mindarThree.shouldFaceUser = arPreferUserCam;

    // Prevent MindAR's CSS3DRenderer overlay div from intercepting canvas tap/drag events
    mindarThree.cssRenderer.domElement.style.pointerEvents = 'none';

    const { renderer, scene, camera } = mindarThree;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const arPmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = arPmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const arKey = new THREE.DirectionalLight(0xfffdf8, 1.3);
    arKey.position.set(1.5, 3, 3);
    scene.add(arKey, new THREE.HemisphereLight(0xfaf7f0, 0x8a8275, 0.55));

    await Promise.all(CARDS.map(async (cardDef, idx) => {
      const anchor = mindarThree.addAnchor(cardDef.targetIndex);
      const gltf = await gltfLoader.loadAsync(cardDef.glb);
      gltf.scene.scale.setScalar(cardDef.arScale);
      gltf.scene.rotation.x = cardDef.arRotX;

      const pivotGroup = new THREE.Group();
      pivotGroup.add(gltf.scene);
      anchor.group.add(pivotGroup);

      const rig = prepareCardRig(gltf.scene, cardDef);
      rig.pivotGroup = pivotGroup;
      rig.anchor = anchor;
      applyArTransformToRig(rig);
      arRigs.set(idx, rig);

      anchor.onTargetFound = () => {
        arTrackedOnce = true;
        arCurrentlyTracked = true;
        syncPinButtonState();

        if (isArPinned) return;

        activeCardIndex = idx;
        body.classList.remove('is-scanning');
        hideBanner();
        syncCardHeader(cardDef);
        selectPart(null);
        renderPartChips(cardDef);
        applyArTransformToRig(rig);
      };

      anchor.onTargetLost = () => {
        if (activeCardIndex === idx) {
          arCurrentlyTracked = false;
          if (!isArPinned) {
            body.classList.add('is-scanning');
            selectPart(null);
          }
        }
      };
    }));

    arLastTapBindCleanup = bindTapRaycast(
      renderer.domElement,
      () => camera,
      () => arRigs.get(activeCardIndex),
      (dx, dy) => {
        if (currentMode !== 'ar') return;
        const rig = arRigs.get(activeCardIndex);
        if (!rig) return;
        if (isArPinned || arCurrentlyTracked) {
          rotateRigByScreenDelta(rig, dx, dy);
        }
      },
      (deltaY) => {
        if (currentMode !== 'ar') return;
        arUserScale = Math.max(0.45, Math.min(2.4, arUserScale * Math.exp(-deltaY * 0.0012)));
        applyArTransformAll();
        syncAdjustUI();
      },
      (ratio) => {
        if (currentMode !== 'ar') return;
        arUserScale = Math.max(0.45, Math.min(2.4, arUserScale * ratio));
        applyArTransformAll();
        syncAdjustUI();
      }
    );
  }

  try {
    await mindarThree.start();
  } catch (camErr) {
    if (mindarThree.userDeviceId || mindarThree.environmentDeviceId) {
      mindarThree.userDeviceId = undefined;
      mindarThree.environmentDeviceId = undefined;
      await mindarThree.start();
    } else {
      throw camErr;
    }
  }

  // Ensure autoplay/inline attributes work smoothly on iOS Safari & mobile Chrome
  const vid = mindarThree.video || arContainer.querySelector('video');
  if (vid) {
    vid.muted = true;
    vid.playsInline = true;
    vid.play().catch(() => {});
  }

  // Re-enumerate camera labels & lock onto the actual active MediaStreamTrack deviceId
  await detectCameras();
  const activeTrack = vid?.srcObject?.getVideoTracks?.()?.[0] || null;
  const activeId = activeTrack?.getSettings?.()?.deviceId;
  if (activeId && availableVideoDevices.length > 0) {
    const foundIdx = availableVideoDevices.findIndex((d) => d.deviceId === activeId);
    if (foundIdx >= 0) selectedVideoDeviceIdx = foundIdx;
  }
  updateCameraButtonLabel(activeTrack);
  try {
    mindarThree.resize();
  } catch {
    // ignore
  }

  arStarted = true;
  if (!isArPinned && !arCurrentlyTracked) {
    body.classList.add('is-scanning');
  }
  hideCameraFallback();
  if (requestedInitialCard && !arCurrentlyTracked) {
    const targetCard = CARDS[activeCardIndex];
    showBanner(`Kamera AR aktif (${targetCard.code} · ${targetCard.shortName}) — arahkan ke sisi depan kartu.`, {
      autoHideMs: 4000
    });
  } else {
    hideBanner();
  }

  const arClock = new THREE.Clock();
  const tmpScale = new THREE.Vector3();
  const tmpPos = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  const targetPinPos = new THREE.Vector3();
  const targetPinQuat = new THREE.Quaternion();
  const deltaImuQuat = new THREE.Quaternion();
  const spinQuat = new THREE.Quaternion();

  mindarThree.renderer.setAnimationLoop(() => {
    if (currentMode !== 'ar') return;
    const dt = Math.min(arClock.getDelta(), 0.05);
    const targetExp = isExploded ? 1 : 0;
    explodeProgress += (targetExp - explodeProgress) * Math.min(1, dt * 6.5);

    const activeRig = arRigs.get(activeCardIndex);
    if (activeRig?.anchor?.group?.visible) {
      activeRig.anchor.group.updateWorldMatrix(true, false);
      activeRig.anchor.group.matrixWorld.decompose(tmpPos, tmpQuat, tmpScale);
      arLastTrackedPos.copy(tmpPos);
      arLastTrackedQuat.copy(tmpQuat);
      arHasLastPose = true;

      if (isArPinned && arPinPivot) {
        arPinPivot.position.lerp(tmpPos, 0.35);
        arPinPivot.quaternion.slerp(tmpQuat, 0.35);
        arLockBasePos.copy(tmpPos);
        arLockBaseQuat.copy(tmpQuat);
        if (imuReady) {
          if (!arLockImuRef) arLockImuRef = latestImuQuat.clone();
          else arLockImuRef.copy(latestImuQuat);
        }
      }
    } else if (isArPinned && arPinPivot) {
      if (imuReady) {
        if (!arLockImuRef) arLockImuRef = latestImuQuat.clone();
        deltaImuQuat.copy(arLockImuRef).invert().multiply(latestImuQuat);
        targetPinQuat.copy(deltaImuQuat).invert().multiply(arLockBaseQuat);
        arPinPivot.quaternion.slerp(targetPinQuat, 0.36);
      }
      targetPinPos.set(
        THREE.MathUtils.clamp(arLockBasePos.x, -0.22, 0.22) * 0.45,
        THREE.MathUtils.clamp(arLockBasePos.y, -0.18, 0.18) * 0.45,
        THREE.MathUtils.clamp(arLockBasePos.z, -2.15, -1.2) + arLift * 0.35
      );
      arPinPivot.position.lerp(targetPinPos, 0.06);
    }

    for (const rig of arRigs.values()) {
      updateRigAnimations(rig, dt, explodeProgress);
    }
    if (arAutoSpin && activeRig?.pivotGroup && (isArPinned || arCurrentlyTracked)) {
      if (!activeRig.userQuat) activeRig.userQuat = new THREE.Quaternion();
      spinQuat.setFromAxisAngle(AXIS_Y, dt * 0.55);
      activeRig.userQuat.premultiply(spinQuat).normalize();
      applyArTransformToRig(activeRig);
    }
    mindarThree.renderer.render(mindarThree.scene, mindarThree.camera);
  });
}

async function startARMode() {
  if (arBusy) return;
  arBusy = true;
  hideCameraFallback();
  syncPinButtonState();

  try {
    const hasTargets = await checkTargetsMindExists();
    if (!hasTargets) {
      showCameraFallback(
        'Target AR Belum Dikompilasi',
        'Berkas <code>markers/targets.mind</code> tidak ditemukan. Jalankan halaman <a href="./compiler.html">Target Compiler</a> untuk membuatnya terlebih dahulu.',
        false
      );
      return;
    }

    if (!window.isSecureContext && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) {
      showCameraFallback(
        'Butuh Koneksi HTTPS untuk Kamera HP',
        'Browser seluler memblokir kamera pada alamat HTTP biasa. Deploy folder <code>webar/</code> ke Vercel, Netlify, atau GitHub Pages untuk scan via kamera HP.',
        false
      );
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      showCameraFallback(
        'Browser Tidak Mendukung Kamera WebAR',
        'Peramban ini tidak menyediakan API kamera <code>getUserMedia</code>. Gunakan Chrome/Safari versi terbaru atau lanjutkan di <strong>Preview 3D</strong>.',
        false
      );
      return;
    }

    showBanner('Menyiapkan kamera & memuat 6 model 3D AR...');
    await buildAndStartMindAR();
  } catch (err) {
    destroyMindARInstance();
    hideBanner();
    const realErr = await resolveRealCameraError(err);
    console.warn(`AR standby (${realErr?.name || realErr?.message || 'CameraUnavailable'}) — showing fallback panel.`);
    const { title, desc } = formatCameraError(realErr);
    showCameraFallback(title, desc, true);
  } finally {
    arBusy = false;
  }
}

async function switchARCamera() {
  if (arBusy || currentMode !== 'ar') return;
  arBusy = true;
  hideCameraFallback();
  showBanner('Mengganti kamera...');

  const prevVideoIdx = selectedVideoDeviceIdx;
  const prevPreferUser = arPreferUserCam;

  try {
    await detectCameras();
    if (availableVideoDevices.length > 1) {
      if (selectedVideoDeviceIdx < 0) {
        selectedVideoDeviceIdx = 1;
      } else {
        selectedVideoDeviceIdx = (selectedVideoDeviceIdx + 1) % availableVideoDevices.length;
      }
      arPreferUserCam = !arPreferUserCam;
    } else {
      arPreferUserCam = !arPreferUserCam;
    }

    // Preserve tracked card index while cleanly cycling hardware camera
    destroyMindARInstance();
    await new Promise((r) => setTimeout(r, 150));
    await buildAndStartMindAR();
  } catch (err) {
    destroyMindARInstance();
    hideBanner();
    const realErr = await resolveRealCameraError(err);
    console.warn(`Switch camera standby (${realErr?.name || realErr?.message || 'CameraUnavailable'}) — reverting camera.`);
    // Revert selection to previous working camera so "Coba Kamera Lagi" recovers smoothly
    selectedVideoDeviceIdx = prevVideoIdx;
    arPreferUserCam = prevPreferUser;
    updateCameraButtonLabel();
    const { title, desc } = formatCameraError(realErr);
    showCameraFallback(title, `${desc}<br>Klik <strong>Coba Kamera Lagi</strong> untuk kembali ke kamera sebelumnya.`, true);
  } finally {
    arBusy = false;
  }
}

function switchMode(mode) {
  if (currentMode === mode && mode === 'preview') return;
  currentMode = mode;

  const isPreview = mode === 'preview';
  btnModePreview.classList.toggle('active', isPreview);
  btnModeAr.classList.toggle('active', !isPreview);
  btnModePreview.setAttribute('aria-selected', String(isPreview));
  btnModeAr.setAttribute('aria-selected', String(!isPreview));

  body.classList.toggle('mode-preview', isPreview);
  body.classList.toggle('mode-ar', !isPreview);
  selectPart(null);
  hideBanner();

  if (mode === 'ar') {
    startARMode();
  } else {
    setAdjustDrawerOpen(false);
    hideCameraFallback();
    safeStopAR();
    loadPreviewCard(activeCardIndex);
  }
}

// ---------- HUD Button & Keyboard Listeners ----------
btnModePreview.addEventListener('click', () => switchMode('preview'));
btnModeAr.addEventListener('click', () => switchMode('ar'));

btnRetryCamera.addEventListener('click', () => {
  destroyMindARInstance();
  startARMode();
});

btnFallbackPreview.addEventListener('click', () => switchMode('preview'));

btnExplode.addEventListener('click', () => {
  isExploded = !isExploded;
  syncExplodeButtons();
});

btnSpin.addEventListener('click', () => {
  autoRotatePreview = !autoRotatePreview;
  btnSpin.classList.toggle('is-active', autoRotatePreview);
  btnSpin.setAttribute('aria-pressed', String(autoRotatePreview));
});

btnReset.addEventListener('click', () => {
  previewCam.position.set(1.35, 0.92, 1.55);
  controls.target.set(0, 0.16, 0);
  controls.update();
  previewContainer.rotation.y = 0;
  autoRotatePreview = false;
  btnSpin.classList.remove('is-active');
  btnSpin.setAttribute('aria-pressed', 'false');
  isExploded = false;
  syncExplodeButtons();
  selectPart(null);
});

btnArPin.addEventListener('click', () => {
  if (currentMode !== 'ar') return;
  if (isArPinned) {
    unpinARModel();
  } else {
    pinActiveARModel();
  }
});

btnArCamera.addEventListener('click', () => switchARCamera());

function resetArTransformState() {
  arUserScale = 1.0;
  arTiltDeg = 20;
  arLift = 0;
  arAutoSpin = false;
  for (const rig of arRigs.values()) {
    rig.userQuat = new THREE.Quaternion();
    applyArTransformToRig(rig);
  }
  syncAdjustUI();
}

btnArAdjust.addEventListener('click', () => {
  setAdjustDrawerOpen(arAdjustDrawer.hidden);
});

btnCloseAdjust.addEventListener('click', () => setAdjustDrawerOpen(false));

btnToggleHud?.addEventListener('click', () => {
  body.classList.add('hud-hidden');
  body.classList.remove('chips-open');
  btnToggleHud.setAttribute('aria-pressed', 'true');
  btnToggleChips?.classList.remove('is-active');
  btnToggleChips?.setAttribute('aria-expanded', 'false');
});

btnShowHud?.addEventListener('click', () => {
  body.classList.remove('hud-hidden');
  btnToggleHud?.setAttribute('aria-pressed', 'false');
});

btnToggleChips?.addEventListener('click', () => {
  const next = !body.classList.contains('chips-open');
  body.classList.toggle('chips-open', next);
  btnToggleChips.classList.toggle('is-active', next);
  btnToggleChips.setAttribute('aria-expanded', String(next));
  if (next) setAdjustDrawerOpen(false);
});

btnPresetDesk.addEventListener('click', () => {
  arTiltDeg = 20;
  applyArTransformAll();
  syncAdjustUI();
});

btnPresetUpright.addEventListener('click', () => {
  arTiltDeg = 90;
  applyArTransformAll();
  syncAdjustUI();
});

rangeArScale.addEventListener('input', (e) => {
  arUserScale = parseFloat(e.target.value);
  applyArTransformAll();
  syncAdjustUI();
});

rangeArTilt.addEventListener('input', (e) => {
  arTiltDeg = parseFloat(e.target.value);
  applyArTransformAll();
  syncAdjustUI();
});

rangeArLift.addEventListener('input', (e) => {
  arLift = parseFloat(e.target.value);
  applyArTransformAll();
  syncAdjustUI();
});

btnArAutoSpin.addEventListener('click', () => {
  arAutoSpin = !arAutoSpin;
  syncAdjustUI();
});

btnArResetAdjust.addEventListener('click', () => resetArTransformState());

btnOpenGuide.addEventListener('click', () => setGuideOpen(true));
btnCloseGuide.addEventListener('click', () => setGuideOpen(false));
btnOnboardPreview.addEventListener('click', () => {
  setGuideOpen(false);
  if (currentMode !== 'preview') switchMode('preview');
});
btnOnboardAr.addEventListener('click', () => {
  setGuideOpen(false);
  switchMode('ar');
});
onboardingBackdrop.addEventListener('click', (e) => {
  if (e.target === onboardingBackdrop) setGuideOpen(false);
});

btnArReset.addEventListener('click', () => {
  resetArTransformState();
  isExploded = false;
  syncExplodeButtons();
  selectPart(null);
});

window.addEventListener('resize', () => {
  updatePreviewFraming();

  if (currentMode === 'ar' && mindarThree?.controller && arStarted) {
    try {
      mindarThree.resize();
    } catch {
      // ignore
    }
  }
});

window.addEventListener('orientationchange', () => {
  if (currentMode === 'ar' && mindarThree?.controller && arStarted) {
    setTimeout(() => {
      try {
        mindarThree.resize();
      } catch {
        // ignore
      }
    }, 220);
  }
});

window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === 'Escape') {
    if (!onboardingBackdrop.hidden) {
      setGuideOpen(false);
    } else if (!arAdjustDrawer.hidden) {
      setAdjustDrawerOpen(false);
    } else if (selectedPartKey) {
      selectPart(null);
    } else if (isArPinned) {
      unpinARModel();
    }
    return;
  }
  if (e.key === 'e' || e.key === 'E') {
    isExploded = !isExploded;
    syncExplodeButtons();
    return;
  }
  if (currentMode === 'preview' && e.key >= '1' && e.key <= '6') {
    const idx = Number(e.key) - 1;
    if (CARDS[idx]) loadPreviewCard(idx);
  }
});

const CARD_ROUTE_SLUGS = {
  pcfullsetup: 0,
  fullpc: 0,
  '01': 0,
  motherboard: 1,
  mobo: 1,
  '02': 1,
  cpu: 2,
  processor: 2,
  '03': 2,
  ram: 3,
  memory: 3,
  '04': 3,
  gpu: 4,
  vga: 4,
  '05': 4,
  storage: 5,
  ssdhdd: 5,
  '06': 5
};

function resolveCardIndexFromParam(param) {
  if (!param) return null;
  const clean = param.trim().toUpperCase();
  const slugKey = clean.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (slugKey in CARD_ROUTE_SLUGS) return CARD_ROUTE_SLUGS[slugKey];
  const code = clean.replace(/^CARD-?/, '').padStart(2, '0');
  const byCode = CARDS.findIndex((c) => c.code === code || c.id.toUpperCase() === clean);
  if (byCode >= 0) return byCode;
  const num = Number(clean);
  if (Number.isInteger(num) && num >= 1 && num <= CARDS.length) return num - 1;
  return null;
}

// Boot from clean vanity slug (/pcfullsetup, /motherboard, /cpu, /ram, /gpu, /storage, /ar) or query (?mode=ar&card=01..06)
const routeSegment = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/').pop().toLowerCase();
const routeHasCardSlug = routeSegment in CARD_ROUTE_SLUGS;
const routeIsDirectAR = routeHasCardSlug || routeSegment === 'ar';

const urlParams = new URLSearchParams(window.location.search);
const urlModeParam = (urlParams.get('mode') || '').trim().toLowerCase();
const urlCardParam = (urlParams.get('card') || '').trim();

const initialCardIndex =
  resolveCardIndexFromParam(urlCardParam) ??
  (routeHasCardSlug ? CARD_ROUTE_SLUGS[routeSegment] : 0);
requestedInitialCard = urlCardParam.length > 0 || routeHasCardSlug;

const effectiveMode = urlModeParam || (routeIsDirectAR ? 'ar' : '');

syncExplodeButtons();
syncPinButtonState();
syncAdjustUI();

let alreadyOnboarded = false;
try {
  alreadyOnboarded = sessionStorage.getItem('fajar_onboarded') === '1';
} catch {
  alreadyOnboarded = false;
}

if (effectiveMode === 'ar') {
  syncActiveCardUI(initialCardIndex);
  setGuideOpen(false);
  switchMode('ar');
} else {
  loadPreviewCard(initialCardIndex);
  if (effectiveMode === 'preview') {
    setGuideOpen(false);
  } else if (!alreadyOnboarded) {
    setGuideOpen(true);
  }
}
