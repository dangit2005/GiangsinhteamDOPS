/* =========================================================================
   CẤU HÌNH NHANH (BẠN CHỈ CẦN SỬA Ở ĐÂY)
   ========================================================================= */
const CONFIG = {
  // Mật khẩu 4 số để mở khóa
  correctPass: '2512',

  // Thời gian hiển thị cây thông (ms) trước khi tự bung thành trời sao & phong bì
  treeDurationMs: 5200,

  // Chữ xuất hiện ở giữa ngôi nhà ấm cúng
  houseText: 'Team DOPS',

  // Nội dung thiệp Giáng sinh (chạy chữ typewriter)
  letter: {
    heading: 'Giáng sinh an lành gửi Team DOPS !',
    body: 'Một năm nữa lại sắp khép lại với thật nhiều thử thách, những buổi họp căng thẳng và cả những lần cả team cùng nhau "cháy" hết mình. Cảm ơn mọi người đã luôn đồng hành, hỗ trợ và tin tưởng nhau trong từng chặng đường vừa qua. Nhân dịp Giáng sinh, chúc từng thành viên của Team DOPS một mùa lễ thật ấm áp, an yên bên gia đình và những người thương yêu. Chúc cho chúng ta năm mới luôn giữ vững sức khỏe, nhiệt huyết và cùng nhau bứt phá thêm thật nhiều cột mốc rực rỡ hơn nữa!',
    sign: 'Merry Christmas',
  },

  // Ảnh bìa ở màn hình nhập mật khẩu (có thể thay bằng 'images/cover.jpg' hoặc URL ảnh)
  coverPhoto: 'imgs/anhcard.jpg',

  // Danh sách 18 ảnh Polaroid quay 3D đa tầng quanh cây thông (phong bì cố định ở giữa!)
  // Để dùng ảnh thật, thay `src` bằng đường dẫn ảnh của bạn, ví dụ: 'images/1.jpg'
  polaroids: [
    // Tầng dưới (7 ảnh)
    { caption: 'Mr An Đặng', rot: -6, size: 144, src: 'imgs/anh1.png', theme: 0 },
    { caption: 'Mr Thanh Đặng', rot: 5, size: 142, src: 'imgs/anh2.png', theme: 1 },
    // Tầng giữa (6 ảnh)
    { caption: 'Mr Sơn đào', rot: 5, size: 138, src: 'imgs/anh4.png', theme: 7 },
    { caption: 'Mr Nam Nghiêm', rot: -5, size: 140, src: 'imgs/anh5.png', theme: 8 },
    // Tầng trên (5 ảnh)
    { caption: 'Mr Hiếu Bùi', rot: 5, size: 128, src: 'imgs/anh6.png', theme: 2 },
    { caption: 'Ms Thái Nguyễn', rot: -5, size: 130, src: 'imgs/anh8.png', theme: 4 },
    { caption: 'Mr Phụng Huỳnh', rot: 4, size: 128, src: 'imgs/anh9.png', theme: 5 },
    { caption: 'Ms Hương Ngô', rot: -4, size: 130, src: 'imgs/anh10.png', theme: 1 },
  ],
};

/* =========================================================================
   ẢNH MINH HỌA MẶC ĐỊNH (SVG Data URI - đẹp ngay cả khi chưa thêm ảnh thật)
   ========================================================================= */
function makeArtPhoto(themeIdx, label) {
  const palettes = [
    ['#f7e2d4', '#d9a48f', '#8a343b', 'Giáng Sinh Ấm'],
    ['#dde9f5', '#9ab8d9', '#31547d', 'Tuyết Rơi Nhẹ'],
    ['#f3e3c6', '#c9a66b', '#6c3f28', 'Bên Ánh Đèn'],
    ['#e4e9dc', '#88a883', '#2d5738', 'Rừng Thông Xanh'],
    ['#f5dce0', '#d18899', '#7d283d', 'Ngọt Ngào'],
    ['#e6e0f3', '#9d8ec9', '#493c73', 'Mơ Màng'],
    ['#d7ebf0', '#79a8b8', '#245263', 'Đêm Lạnh'],
    ['#fae6cf', '#dfaa74', '#85461f', 'Ấm Áp'],
    ['#e2eff0', '#8bbab9', '#255e5c', 'Bình Yên'],
    ['#f6e1eb', '#ce89ab', '#7a2d53', 'Yêu Thương'],
    ['#e8edf7', '#9aaed6', '#2f4575', 'Sao Băng'],
    ['#f0ebd8', '#bfb084', '#5c4c26', 'Kỷ Niệm'],
  ];
  const [bg1, bg2, accent, title] = palettes[themeIdx % palettes.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 340">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="32%" r="48%">
        <stop offset="0%" stop-color="rgba(255,255,255,0.75)"/>
        <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
      </radialGradient>
    </defs>
    <rect width="320" height="340" fill="url(#g)"/>
    <rect width="320" height="340" fill="url(#glow)"/>
    <!-- Soft snow flakes -->
    <g fill="#ffffff" opacity="0.8">
      <circle cx="54" cy="48" r="3"/><circle cx="112" cy="30" r="2.2"/>
      <circle cx="235" cy="52" r="3.4"/><circle cx="272" cy="96" r="2.5"/>
      <circle cx="42" cy="148" r="2"/><circle cx="268" cy="186" r="3"/>
      <circle cx="88" cy="92" r="2"/><circle cx="195" cy="34" r="2.4"/>
    </g>
    <!-- Soft hills -->
    <path d="M0,255 Q90,222 180,248 T320,236 L320,340 L0,340 Z" fill="rgba(255,255,255,0.55)"/>
    <path d="M0,278 Q120,250 220,276 T320,265 L320,340 L0,340 Z" fill="rgba(255,255,255,0.72)"/>
    <!-- Stylized Christmas tree -->
    <g transform="translate(160, 170)">
      <polygon points="0,-78 -36,-22 36,-22" fill="${accent}" opacity="0.88"/>
      <polygon points="0,-46 -50,18 50,18" fill="${accent}" opacity="0.93"/>
      <polygon points="0,-10 -62,62 62,62" fill="${accent}"/>
      <rect x="-11" y="62" width="22" height="22" rx="3" fill="#5e3c28"/>
      <!-- Star -->
      <path d="M0,-94 L4,-82 L16,-82 L6,-74 L10,-62 L0,-70 L-10,-62 L-6,-74 L-16,-82 L-4,-82 Z" fill="#ffd966"/>
      <!-- Ornaments -->
      <circle cx="-18" cy="-4" r="5" fill="#ffd966"/>
      <circle cx="22" cy="10" r="5" fill="#ff949b"/>
      <circle cx="-26" cy="40" r="5.5" fill="#ffffff"/>
      <circle cx="12" cy="34" r="5" fill="#ffd966"/>
      <circle cx="32" cy="48" r="4.8" fill="#ff949b"/>
      <circle cx="0" cy="4" r="4.5" fill="#ffffff"/>
    </g>
    <!-- Cute heart badge -->
    <text x="160" y="314" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" fill="${accent}" opacity="0.88">${label || title}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* =========================================================================
   STATE & DOM ELEMENTS
   ========================================================================= */
const canvas = document.getElementById('skyCanvas');
const ctx = canvas.getContext('2d');
const treeCanvas = document.getElementById('treeCanvas');
const tctx = treeCanvas.getContext('2d');

const snowHills = document.getElementById('snowHills');
const butterflyLayer = document.getElementById('butterflyLayer');
const musicBtn = document.getElementById('musicBtn');
const replayBtn = document.getElementById('replayBtn');

const scenePasscode = document.getElementById('scenePasscode');
const passcodeCard = document.getElementById('passcodeCard');
const passcodeDots = document.querySelectorAll('#passcodeDots .snow-dot');
const passcodeHint = document.getElementById('passcodeHint');
const coverPhoto = document.getElementById('coverPhoto');
const keypad = document.getElementById('keypad');

const sceneTree = document.getElementById('sceneTree');
const treeHint = document.getElementById('treeHint');

const sceneGallery = document.getElementById('sceneGallery');
const polaroidLayer = document.getElementById('polaroidLayer');
const envelopeBtn = document.getElementById('envelopeBtn');
const floatingHouseBtn = document.getElementById('floatingHouseBtn');

const sceneHouse = document.getElementById('sceneHouse');
const houseHint = document.getElementById('houseHint');

const photoModal = document.getElementById('photoModal');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

const cardModal = document.getElementById('cardModal');
const cardCloseBtn = document.getElementById('cardCloseBtn');
const letterHeading = document.getElementById('letterHeading');
const letterBody = document.getElementById('letterBody');
const letterSign = document.getElementById('letterSign');

let W = window.innerWidth;
let H = window.innerHeight;
let DPR = Math.min(window.devicePixelRatio || 1, 2);

// Phase: 'passcode' | 'tree' | 'burst' | 'gallery' | 'house' | 'house-burst'
let phase = 'passcode';
let enteredCode = '';
let treeTimer = null;
let treeStartTime = 0;
let burstStartTime = 0;
let houseStartTime = 0;
let houseBurstStartTime = 0;
let orbitStartTime = 0;
let typeTimer = null;

// 3D Orbit state
let orbitAngle = 0;
let orbitSpeed = 0.2; // rad/s — êm ái, dễ ngắm và bấm chọn
let isDraggingOrbit = false;
let dragStartX = 0;
let dragLastX = 0;
let dragVelocity = 0;
let didDragMove = false;
let anyOrbitHovered = false;
let burstRingParticles = [];

/* =========================================================================
   WEB AUDIO MUSIC BOX (Chạy mượt offline, không cần file MP3 ngoài)
   ========================================================================= */
const audioEl = document.getElementById('bgAudio');
let audioCtx = null;
let musicPlaying = false;
let musicInterval = null;
let noteIndex = 0;

// Giai điệu hộp nhạc "We Wish You a Merry Christmas" (tần số Hz, độ dài)
const MELODY = [
  [392, 0.42], [523.25, 0.42], [523.25, 0.22], [587.33, 0.22], [523.25, 0.22], [493.88, 0.22],
  [440, 0.42], [440, 0.42], [440, 0.42], [587.33, 0.42], [587.33, 0.22], [659.25, 0.22],
  [587.33, 0.22], [523.25, 0.22], [493.88, 0.42], [392, 0.42], [392, 0.42], [659.25, 0.42],
  [659.25, 0.22], [698.46, 0.22], [659.25, 0.22], [587.33, 0.22], [523.25, 0.42], [440, 0.42],
  [392, 0.22], [392, 0.22], [440, 0.42], [587.33, 0.42], [493.88, 0.42], [523.25, 0.88],
];

function playMusicBoxNote(freq, dur) {
  if (!audioCtx || audioCtx.state !== 'running') return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const overtone = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  overtone.type = 'triangle';
  overtone.frequency.setValueAtTime(freq * 2, now);

  const overGain = audioCtx.createGain();
  overGain.gain.setValueAtTime(0.03, now);
  overGain.gain.exponentialRampToValueAtTime(0.0005, now + dur * 1.4);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.09, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.9);

  osc.connect(gain);
  overtone.connect(overGain);
  overGain.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  overtone.start(now);
  osc.stop(now + dur * 2);
  overtone.stop(now + dur * 2);
}

function scheduleNextNote() {
  if (!musicPlaying) return;
  const [freq, dur] = MELODY[noteIndex % MELODY.length];
  playMusicBoxNote(freq, dur);
  noteIndex++;
  musicInterval = setTimeout(scheduleNextNote, dur * 1000 * 1.05);
}

function startMusic() {
  if (musicPlaying) return;
  musicPlaying = true;
  musicBtn.classList.add('playing');
  musicBtn.classList.remove('muted');

  if (audioEl) {
    audioEl.play().catch(() => {});
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  scheduleNextNote();
}

function stopMusic() {
  musicPlaying = false;
  musicBtn.classList.remove('playing');
  musicBtn.classList.add('muted');
  clearTimeout(musicInterval);
  if (audioEl) audioEl.pause();
}

musicBtn.addEventListener('click', () => {
  if (musicPlaying) stopMusic();
  else startMusic();
});

/* =========================================================================
   CANVAS: TUYẾT RƠI LONG LANH, CÂY THÔNG TO RÕ NÉT & HIỆU ỨNG BUNG SAO
   ========================================================================= */
let snowFlakes = [];
let sparkleDust = [];
let treeParticles = [];
let houseParticles = [];
let chimneySmoke = [];
let starField = [];

function getTreeMetrics() {
  const treeHeight = Math.min(H * 0.87, 760);
  const treeTopY = Math.max(48, (H - treeHeight) * 0.56);
  const maxRadius = Math.min(treeHeight * 0.47, W * 0.44);
  return { treeHeight, treeTopY, maxRadius };
}

function syncCardSvgAspect() {
  const svg = document.querySelector('.card-holly-decor svg');
  if (!svg) return;
  const isMobilePortrait = window.innerWidth <= 680 && window.innerHeight > 520;
  svg.setAttribute('preserveAspectRatio', isMobilePortrait ? 'xMidYMid meet' : 'xMidYMid slice');
}

function resizeCanvas() {
  W = window.innerWidth;
  H = window.innerHeight;
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  syncCardSvgAspect();

  canvas.width = Math.floor(W * DPR);
  canvas.height = Math.floor(H * DPR);
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  treeCanvas.width = Math.floor(W * DPR);
  treeCanvas.height = Math.floor(H * DPR);
  treeCanvas.style.width = W + 'px';
  treeCanvas.style.height = H + 'px';
  tctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  initSnow();
  initSparkleDust();
  if (phase === 'tree') buildTreeParticles();
  if (phase === 'house') buildHouseParticles(false);
  if (phase === 'gallery') buildStarField();
}

function initSnow() {
  const count = Math.min(390, Math.floor((W * H) / 3300));
  snowFlakes = Array.from({ length: count }, () => {
    // 3 lớp độ sâu: xa (nhỏ), vừa, gần (bokeh mềm lung linh)
    const depthRoll = Math.random();
    const layer = depthRoll < 0.52 ? 0 : depthRoll < 0.86 ? 1 : 2;
    const r = layer === 0
      ? 0.65 + Math.random() * 1.15
      : layer === 1
      ? 1.4 + Math.random() * 1.6
      : 2.8 + Math.random() * 2.4;
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r,
      layer,
      vy: layer === 0 ? 0.22 + Math.random() * 0.42 : layer === 1 ? 0.48 + Math.random() * 0.65 : 0.72 + Math.random() * 0.85,
      vx: (Math.random() - 0.5) * (layer === 2 ? 0.48 : 0.28),
      alpha: layer === 0 ? 0.32 + Math.random() * 0.48 : layer === 1 ? 0.5 + Math.random() * 0.42 : 0.28 + Math.random() * 0.34,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.018 + Math.random() * 0.042,
      swayAmp: 0.14 + Math.random() * (layer === 2 ? 0.42 : 0.22),
      swaySpeed: 0.4 + Math.random() * 0.7,
    };
  });
}

function initSparkleDust() {
  const count = Math.min(68, Math.max(28, Math.floor((W * H) / 18500)));
  const tints = ['255,255,255', '255,238,176', '186,242,255', '214,230,255'];
  sparkleDust = Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.18,
    vy: 0.06 + Math.random() * 0.18,
    size: 3.2 + Math.random() * 5.8,
    phase: Math.random() * Math.PI * 2,
    speed: 0.9 + Math.random() * 2.1,
    tint: tints[Math.floor(Math.random() * tints.length)],
  }));
}

function buildTreeParticles() {
  treeParticles = [];
  const { treeHeight, treeTopY, maxRadius } = getTreeMetrics();
  const count = Math.min(5400, Math.max(2800, Math.floor(W * H * 0.0046)));

  const palette = [
    [255, 255, 255],   // 0: crisp pure white
    [176, 252, 255],   // 1: luminous icy cyan
    [82, 240, 206],    // 2: vivid mint emerald
    [34, 204, 158],    // 3: crisp emerald green
    [18, 154, 118],    // 4: rich deep pine green
    [118, 214, 255],   // 5: bright winter sky blue
    [255, 224, 98],    // 6: bright golden ornament
    [255, 246, 204],   // 7: warm champagne sparkle
    [255, 118, 138],   // 8: jewel ruby micro-glint
  ];

  for (let i = 0; i < count; i++) {
    const t = Math.pow(Math.random(), 0.7);
    const tiers = 10;
    const tierPhase = (t * tiers) % 1;
    const branchFlare = 0.68 + 0.4 * Math.pow(tierPhase, 0.74);

    const isSpiral = i % 5 === 0;
    const isOrnament = !isSpiral && i % 37 === 0 && t > 0.14;

    const angle = isSpiral
      ? t * Math.PI * 18 + (Math.random() - 0.5) * 0.34
      : Math.random() * Math.PI * 2;

    const radiusShell = isSpiral
      ? 0.96 + Math.random() * 0.1
      : isOrnament
      ? 0.9 + Math.random() * 0.14
      : Math.pow(Math.random(), 0.48);

    const r = t * maxRadius * branchFlare * radiusShell;
    const droopY = tierPhase * (16 + treeHeight * 0.008) * (0.4 + 0.6 * radiusShell);

    const localX = Math.cos(angle) * r;
    const localZ = Math.sin(angle) * r;
    const localY = t * treeHeight + droopY;

    let color;
    let glint = false;
    if (isOrnament) {
      const oRoll = Math.random();
      color = oRoll < 0.48 ? palette[6] : oRoll < 0.78 ? palette[8] : palette[0];
      glint = true;
    } else if (isSpiral) {
      color = Math.random() < 0.28 ? palette[7] : Math.random() < 0.68 ? palette[0] : palette[1];
      glint = Math.random() < 0.16;
    } else if (radiusShell > 0.86 && Math.random() < 0.52) {
      color = Math.random() < 0.45 ? palette[0] : palette[1];
      glint = Math.random() < 0.06;
    } else {
      const rPick = Math.random();
      if (rPick < 0.28) color = palette[2];
      else if (rPick < 0.58) color = palette[3];
      else if (rPick < 0.82) color = palette[4];
      else if (rPick < 0.95) color = palette[5];
      else color = palette[6];
    }

    const spread = Math.max(W, H) * 0.72;
    const startAngle = Math.random() * Math.PI * 2;
    const startDist = (0.14 + Math.random() * 0.86) * spread;

    treeParticles.push({
      tx: localX,
      ty: localY,
      tz: localZ,
      angle,
      r,
      treeTopY,
      x: W / 2 + Math.cos(startAngle) * startDist,
      y: H / 2 + Math.sin(startAngle) * startDist,
      vx: 0,
      vy: 0,
      color,
      glint,
      size: isOrnament
        ? 2.2 + Math.random() * 1.4
        : 0.95 + Math.random() * (isSpiral ? 1.95 : 1.5),
      alpha: isOrnament ? 0.95 : isSpiral ? 0.78 + Math.random() * 0.22 : 0.48 + Math.random() * 0.52,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.04 + Math.random() * 0.085,
    });
  }
}

function buildStarField(fromParticles = false, sourceArr = null) {
  const count = Math.min(1300, Math.floor((W * H) / 680));
  const pool = sourceArr || treeParticles;
  if (fromParticles && pool.length > 0) {
    const step = Math.max(1, Math.floor(pool.length / count));
    starField = [];
    for (let i = 0; i < pool.length && starField.length < count; i += step) {
      const p = pool[i];
      const [r, g, b] = p.color;
      starField.push({
        x: ((p.x % W) + W) % W,
        y: ((p.y % H) + H) % H,
        r: Math.max(0.7, Math.min(2.1, p.size * 0.85)),
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.12 + 0.08,
        alpha: Math.max(0.36, p.alpha * 0.92),
        twinkle: p.twinkle,
        twinkleSpeed: 0.018 + Math.random() * 0.036,
        tint: `${Math.round((r + 255) / 2)},${Math.round((g + 255) / 2)},${Math.round((b + 255) / 2)}`,
      });
    }
    while (starField.length < count) {
      starField.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.7 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.12 + 0.08,
        alpha: 0.3 + Math.random() * 0.7,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.018 + Math.random() * 0.04,
        tint: Math.random() < 0.72 ? '255,255,255' : Math.random() < 0.62 ? '186,238,255' : '255,235,172',
      });
    }
    return;
  }
  starField = Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.7 + Math.random() * 2.1,
    vx: (Math.random() - 0.5) * 0.16,
    vy: (Math.random() - 0.5) * 0.12 + 0.08,
    alpha: 0.3 + Math.random() * 0.7,
    twinkle: Math.random() * Math.PI * 2,
    twinkleSpeed: 0.018 + Math.random() * 0.04,
    tint: Math.random() < 0.72 ? '255,255,255' : Math.random() < 0.62 ? '186,238,255' : '255,235,172',
  }));
}

function drawMiniSparkle(targetCtx, x, y, size, colorStr, alpha) {
  if (alpha <= 0.04) return;
  targetCtx.save();
  targetCtx.translate(x, y);
  targetCtx.globalAlpha = alpha;
  targetCtx.fillStyle = colorStr;
  targetCtx.beginPath();
  targetCtx.moveTo(0, -size);
  targetCtx.quadraticCurveTo(size * 0.16, -size * 0.16, size, 0);
  targetCtx.quadraticCurveTo(size * 0.16, size * 0.16, 0, size);
  targetCtx.quadraticCurveTo(-size * 0.16, size * 0.16, -size, 0);
  targetCtx.quadraticCurveTo(-size * 0.16, -size * 0.16, 0, -size);
  targetCtx.closePath();
  targetCtx.fill();
  targetCtx.restore();
}

function drawSparkleDust(timeSec, boost = 1) {
  for (const d of sparkleDust) {
    d.x += d.vx + Math.sin(timeSec * 0.6 + d.phase) * 0.08;
    d.y += d.vy;
    if (d.y > H + 12) { d.y = -12; d.x = Math.random() * W; }
    if (d.x < -12) d.x = W + 12;
    if (d.x > W + 12) d.x = -12;

    const pulse = Math.pow(Math.max(0, Math.sin(timeSec * d.speed + d.phase)), 3.2);
    if (pulse > 0.08) {
      drawMiniSparkle(ctx, d.x, d.y, d.size * (0.45 + pulse * 0.85), `rgb(${d.tint})`, pulse * 0.88 * boost);
    }
  }
}

function drawTopStar(targetCtx, cx, cy, timeSec, opacity) {
  if (opacity <= 0.01) return;
  targetCtx.save();
  targetCtx.translate(cx, cy);
  targetCtx.globalAlpha = opacity;

  const pulse = 1 + Math.sin(timeSec * 3.8) * 0.1;

  // Soft wide golden radial bloom
  const halo = targetCtx.createRadialGradient(0, 0, 2, 0, 0, 98 * pulse);
  halo.addColorStop(0, 'rgba(255, 255, 238, 1)');
  halo.addColorStop(0.2, 'rgba(255, 236, 148, 0.78)');
  halo.addColorStop(0.52, 'rgba(255, 212, 102, 0.24)');
  halo.addColorStop(1, 'rgba(255, 212, 102, 0)');
  targetCtx.fillStyle = halo;
  targetCtx.beginPath();
  targetCtx.arc(0, 0, 98 * pulse, 0, Math.PI * 2);
  targetCtx.fill();

  targetCtx.fillStyle = '#fffef4';
  const drawSpike = (len, width, rot) => {
    targetCtx.save();
    targetCtx.rotate(rot);
    targetCtx.beginPath();
    targetCtx.moveTo(0, -len);
    targetCtx.quadraticCurveTo(width, -width, len, 0);
    targetCtx.quadraticCurveTo(width, width, 0, len);
    targetCtx.quadraticCurveTo(-width, width, -len, 0);
    targetCtx.quadraticCurveTo(-width, -width, 0, -len);
    targetCtx.closePath();
    targetCtx.fill();
    targetCtx.restore();
  };

  drawSpike(56 * pulse, 4.2, 0);
  drawSpike(28 * pulse, 2.5, Math.PI / 4 + Math.sin(timeSec * 0.8) * 0.08);

  // Hot white core
  targetCtx.fillStyle = '#ffffff';
  targetCtx.beginPath();
  targetCtx.arc(0, 0, 6.8, 0, Math.PI * 2);
  targetCtx.fill();

  targetCtx.restore();
}

function drawBackgroundSky() {
  const grad = ctx.createRadialGradient(W * 0.5, H * 0.28, 20, W * 0.5, H * 0.45, Math.max(W, H) * 0.88);
  grad.addColorStop(0, '#142d52');
  grad.addColorStop(0.52, '#0b1930');
  grad.addColorStop(1, '#050b18');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
}

function drawSnow(timeSec) {
  for (const s of snowFlakes) {
    s.y += s.vy;
    s.x += s.vx + Math.sin(timeSec * s.swaySpeed + s.twinkle) * s.swayAmp;
    s.twinkle += s.twinkleSpeed;
    if (s.y > H + 10) {
      s.y = -10;
      s.x = Math.random() * W;
    }
    if (s.x < -10) s.x = W + 10;
    if (s.x > W + 10) s.x = -10;

    const a = s.alpha * (0.62 + 0.38 * Math.sin(s.twinkle));
    if (s.layer === 2) {
      // Soft glowing bokeh snowflake
      const bokeh = ctx.createRadialGradient(s.x, s.y, 0.2, s.x, s.y, s.r * 1.65);
      bokeh.addColorStop(0, `rgba(255, 255, 255, ${(a * 0.92).toFixed(3)})`);
      bokeh.addColorStop(0.45, `rgba(218, 240, 255, ${(a * 0.48).toFixed(3)})`);
      bokeh.addColorStop(1, 'rgba(200, 232, 255, 0)');
      ctx.fillStyle = bokeh;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 1.65, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = `rgba(238, 248, 255, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawTreeOnCanvas(now, timeSec, opacity = 1) {
  tctx.clearRect(0, 0, W, H);
  if (opacity <= 0.01) return;

  const elapsed = Math.max(0, (now - treeStartTime) * 0.001);
  const assembleT = Math.min(1, elapsed / 1.4);
  const easeAssemble = 1 - Math.pow(1 - assembleT, 3);
  const rotY = elapsed * 0.36;
  const cosR = Math.cos(rotY);
  const sinR = Math.sin(rotY);
  const { treeHeight, treeTopY, maxRadius } = getTreeMetrics();

  tctx.save();
  tctx.globalAlpha = opacity;

  // Rich layered emerald glow silhouette so tree pops crisply from sky
  const treeGlow = tctx.createRadialGradient(
    W / 2,
    treeTopY + treeHeight * 0.6,
    14,
    W / 2,
    treeTopY + treeHeight * 0.6,
    treeHeight * 0.62
  );
  treeGlow.addColorStop(0, `rgba(42, 212, 174, ${(0.32 * easeAssemble).toFixed(3)})`);
  treeGlow.addColorStop(0.42, `rgba(18, 128, 114, ${(0.18 * easeAssemble).toFixed(3)})`);
  treeGlow.addColorStop(1, 'rgba(10, 28, 48, 0)');
  tctx.fillStyle = treeGlow;
  tctx.fillRect(0, 0, W, H);

  // Subtle dark evergreen inner cone for volumetric contrast
  tctx.save();
  tctx.globalAlpha = 0.32 * easeAssemble * opacity;
  const coneGrad = tctx.createLinearGradient(W / 2, treeTopY, W / 2, treeTopY + treeHeight);
  coneGrad.addColorStop(0, '#0f5c4d');
  coneGrad.addColorStop(0.55, '#093e36');
  coneGrad.addColorStop(1, '#062624');
  tctx.fillStyle = coneGrad;
  tctx.beginPath();
  tctx.moveTo(W / 2, treeTopY + 12);
  tctx.lineTo(W / 2 - maxRadius * 0.86, treeTopY + treeHeight);
  tctx.lineTo(W / 2 + maxRadius * 0.86, treeTopY + treeHeight);
  tctx.closePath();
  tctx.fill();
  tctx.restore();

  // Draw vivid crisp particles
  for (const p of treeParticles) {
    const rx = p.tx * cosR - p.tz * sinR;
    const rz = p.tx * sinR + p.tz * cosR;
    const persp = 840 / (840 + rz);
    const targetX = W / 2 + rx * persp;
    const targetY = treeTopY + p.ty;

    if (assembleT < 1) {
      p.x += (targetX - p.x) * (0.09 + easeAssemble * 0.19);
      p.y += (targetY - p.y) * (0.09 + easeAssemble * 0.19);
    } else {
      p.x = targetX;
      p.y = targetY;
    }

    p.twinkle += p.twinkleSpeed;
    const depthAlpha = Math.max(0.32, Math.min(1, (persp - 0.6) * 1.48));
    const tw = 0.58 + 0.42 * Math.sin(p.twinkle);
    const a = Math.min(1, p.alpha * tw * depthAlpha);

    const [r, g, b] = p.color;
    tctx.fillStyle = `rgba(${r},${g},${b},${a.toFixed(3)})`;
    const radius = p.size * persp;
    tctx.beginPath();
    tctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    tctx.fill();

    // Crystal glint cross-flare on bright spiral & ornament lights
    if (p.glint && tw > 0.82 && persp > 0.92) {
      drawMiniSparkle(tctx, p.x, p.y, radius * 3.2, `rgb(${r},${g},${b})`, (tw - 0.72) * 3.2);
    }
  }

  // Magic outward stardust ring when entering 3D orbit scene
  if (burstRingParticles.length > 0) {
    for (let i = burstRingParticles.length - 1; i >= 0; i--) {
      const bp = burstRingParticles[i];
      bp.x += bp.vx;
      bp.y += bp.vy;
      bp.vx *= 0.968;
      bp.vy *= 0.968;
      bp.life -= bp.decay;
      if (bp.life <= 0) {
        burstRingParticles.splice(i, 1);
        continue;
      }
      tctx.fillStyle = `rgba(${bp.rgb},${(bp.life * 0.92).toFixed(3)})`;
      tctx.beginPath();
      tctx.arc(bp.x, bp.y, bp.r * bp.life, 0, Math.PI * 2);
      tctx.fill();
    }
  }

  drawTopStar(tctx, W / 2, treeTopY - 2, timeSec, easeAssemble);
  tctx.restore();
}

function emitOrbitBurstRing(isWarm = false) {
  const { treeHeight, treeTopY } = getTreeMetrics();
  const cx = W / 2;
  const cy = isWarm ? H * 0.49 : treeTopY + treeHeight * 0.56;
  const tints = isWarm
    ? ['255,250,232', '255,214,122', '255,152,86', '255,232,178']
    : ['255,255,255', '172,250,255', '255,228,118', '110,242,208'];
  burstRingParticles = [];
  for (let i = 0; i < 160; i++) {
    const a = (Math.PI * 2 * i) / 160 + (Math.random() - 0.5) * 0.08;
    const sp = 2.4 + Math.random() * 8.2;
    burstRingParticles.push({
      x: cx + Math.cos(a) * (18 + Math.random() * 40),
      y: cy + Math.sin(a) * (12 + Math.random() * 24),
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp * 0.65 - (Math.random() - 0.5) * 1.6,
      r: 1.8 + Math.random() * 2.8,
      life: 1,
      decay: 0.011 + Math.random() * 0.012,
      rgb: tints[i % tints.length],
    });
  }
}

/* =========================================================================
   3D COZY PARTICLE HOUSE (Gom tất cả hạt sao & tuyết thành ngôi nhà ấm cúng!)
   ========================================================================= */
function getHouseScale() {
  return Math.min(W / 32, H / 25, 22);
}

function buildHouseParticles(fromStars = true) {
  houseParticles = [];
  chimneySmoke = [];
  const s = getHouseScale();

  // Bảng màu mái ấm Giáng sinh: vàng mật ong, gỗ ấm, đỏ gạch ấm cúng, tuyết trắng, thông xanh
  const C = {
    snow: [255, 253, 246],
    ice: [220, 242, 255],
    roofWarm: [236, 102, 72],
    roofDeep: [198, 68, 56],
    roofGold: [255, 178, 102],
    wallCream: [255, 228, 182],
    wallWood: [234, 172, 108],
    wallWarm: [248, 200, 134],
    winHot: [255, 250, 214],
    winGold: [255, 210, 92],
    doorWood: [184, 108, 58],
    doorGold: [255, 226, 138],
    pineLight: [72, 214, 164],
    pineDeep: [34, 152, 118],
    lightRed: [255, 108, 122],
    lightMint: [118, 246, 204],
  };

  // Gom vị trí bắt đầu từ toàn bộ ngôi sao & bông tuyết đang hiện trên màn hình
  const sourceCoords = [];
  if (fromStars) {
    for (const st of starField) sourceCoords.push([st.x, st.y]);
    for (const f of snowFlakes) sourceCoords.push([f.x, f.y]);
  }

  let idx = 0;
  const pushPt = (lx, ly, lz, color, size, alpha, glint = false) => {
    const tx = lx * s;
    const ty = ly * s;
    const tz = lz * s;
    let sx, sy;
    if (fromStars && sourceCoords.length > 0) {
      const src = sourceCoords[idx % sourceCoords.length];
      sx = src[0] + (Math.random() - 0.5) * 18;
      sy = src[1] + (Math.random() - 0.5) * 18;
    } else {
      sx = W * 0.5 + tx;
      sy = H * 0.5 + ty;
    }
    houseParticles.push({
      tx,
      ty,
      tz,
      sx,
      sy,
      x: sx,
      y: sy,
      vx: 0,
      vy: 0,
      color,
      glint,
      size,
      alpha,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.04 + Math.random() * 0.08,
      swirlDir: idx % 2 === 0 ? 1 : -1,
    });
    idx++;
  };

  const addLine = (x1, y1, z1, x2, y2, z2, n, colorFn, size = 1.5, alpha = 0.88, jitter = 0.14, glintProb = 0.06) => {
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const lx = x1 + (x2 - x1) * u + (Math.random() - 0.5) * jitter;
      const ly = y1 + (y2 - y1) * u + (Math.random() - 0.5) * jitter;
      const lz = z1 + (z2 - z1) * u + (Math.random() - 0.5) * jitter;
      pushPt(lx, ly, lz, colorFn(u), size + Math.random() * 0.85, alpha, Math.random() < glintProb);
    }
  };

  // --- 1. MÁI NHÀ ĐÔI PHỦ TUYẾT (Pitched 3D Gable Roof) ---
  const peakY = -9.6;
  const eaveX = 13.4;
  const eaveY = -1.6;
  const roofZ = 4.6;

  // Viền tuyết trắng dày & lấp lánh trên sống mái trước/sau và dọc đỉnh mái
  for (const zSign of [-1, 1]) {
    const z = zSign * roofZ;
    addLine(-eaveX, eaveY, z, 0, peakY, z, 95, () => (Math.random() < 0.72 ? C.snow : C.ice), 1.65, 0.96, 0.28, 0.15);
    addLine(0, peakY, z, eaveX, eaveY, z, 95, () => (Math.random() < 0.72 ? C.snow : C.ice), 1.65, 0.96, 0.28, 0.15);
    // Lớp tuyết phủ mềm phía trên mái
    addLine(-eaveX - 0.2, eaveY - 0.35, z, 0, peakY - 0.48, z, 68, () => C.snow, 1.5, 0.92, 0.32, 0.1);
    addLine(0, peakY - 0.48, z, eaveX + 0.2, eaveY - 0.35, z, 68, () => C.snow, 1.5, 0.92, 0.32, 0.1);
  }
  // Đỉnh nóc mái (ridge) & cạnh hiên hai bên
  addLine(0, peakY - 0.2, -roofZ, 0, peakY - 0.2, roofZ, 36, () => C.snow, 1.55, 0.94, 0.16, 0.12);
  addLine(-eaveX, eaveY, -roofZ, -eaveX, eaveY, roofZ, 26, () => C.ice, 1.35, 0.85, 0.14, 0.06);
  addLine(eaveX, eaveY, -roofZ, eaveX, eaveY, roofZ, 26, () => C.ice, 1.35, 0.85, 0.14, 0.06);

  // Ngói mái ấm cúng đỏ gạch – cam mật ong tạo cảm giác mái nhà 3D
  for (let i = 0; i < 660; i++) {
    const side = Math.random() < 0.5 ? -1 : 1;
    const t = Math.random();
    const z = (Math.random() * 2 - 1) * roofZ;
    const x = side * t * eaveX;
    const y = peakY + t * (eaveY - peakY) + 0.28 + (Math.random() - 0.5) * 0.35;
    const isSnowPatch = Math.random() < (t < 0.25 ? 0.35 : 0.18);
    const col = isSnowPatch
      ? C.snow
      : Math.random() < 0.42
      ? C.roofWarm
      : Math.random() < 0.78
      ? C.roofDeep
      : C.roofGold;
    pushPt(x, y, z, col, 1.15 + Math.random() * 1.1, isSnowPatch ? 0.88 : 0.68, Math.random() < 0.04);
  }

  // Dây đèn Giáng sinh nhiều màu ấm lấp lánh chạy dọc hiên mái trước
  const lightPalette = [C.winGold, C.lightRed, C.lightMint, C.snow];
  for (let i = 0; i <= 20; i++) {
    const u = i / 20;
    const lx = -eaveX + 0.6 + u * (eaveX * 2 - 1.2);
    const droop = Math.sin(u * Math.PI * 5) * 0.24;
    const ly = eaveY + 0.32 + Math.abs(droop);
    const col = lightPalette[i % lightPalette.length];
    pushPt(lx, ly, roofZ + 0.12, col, 2.15 + Math.random() * 0.6, 0.98, true);
  }

  // --- 2. ỐNG KHÓI ẤM ÁP & NẮP TUYẾT (Chimney) ---
  const chX1 = 5.4;
  const chX2 = 7.8;
  const chYTop = -9.6;
  const chYBot = -4.2;
  const chZ = 1.6;
  for (let i = 0; i < 160; i++) {
    const face = Math.random();
    let x, y, z;
    if (face < 0.45) {
      x = chX1 + Math.random() * (chX2 - chX1);
      y = chYTop + Math.random() * (chYBot - chYTop);
      z = Math.random() < 0.5 ? chZ : -chZ;
    } else {
      x = Math.random() < 0.5 ? chX1 : chX2;
      y = chYTop + Math.random() * (chYBot - chYTop);
      z = (Math.random() * 2 - 1) * chZ;
    }
    const isSnow = y < chYTop + 0.55;
    pushPt(x, y, z, isSnow ? C.snow : (Math.random() < 0.5 ? C.roofDeep : C.roofWarm), isSnow ? 1.5 : 1.15, isSnow ? 0.95 : 0.78, isSnow && Math.random() < 0.12);
  }
  addLine(chX1 - 0.25, chYTop, chZ + 0.15, chX2 + 0.25, chYTop, chZ + 0.15, 16, () => C.snow, 1.7, 0.96, 0.16, 0.14);
  addLine(chX1 - 0.25, chYTop, -chZ - 0.15, chX2 + 0.25, chYTop, -chZ - 0.15, 16, () => C.snow, 1.7, 0.96, 0.16, 0.14);

  // --- 3. TƯỜNG NHÀ 3D ẤM CÚNG (Warm Cabin Walls) ---
  const wallX = 10.6;
  const wallTop = -1.6;
  const wallBot = 8.0;
  const wallZ = 4.0;

  // Khung gỗ viền tường sắc nét để nhận ra dáng ngôi nhà ngay lập tức
  for (const zSign of [-1, 1]) {
    const z = zSign * wallZ;
    addLine(-wallX, wallTop, z, -wallX, wallBot, z, 48, () => C.wallCream, 1.55, 0.94, 0.14, 0.08);
    addLine(wallX, wallTop, z, wallX, wallBot, z, 48, () => C.wallCream, 1.55, 0.94, 0.14, 0.08);
    addLine(-wallX, wallTop, z, wallX, wallTop, z, 72, () => C.wallWood, 1.4, 0.85, 0.14, 0.05);
    addLine(-wallX, wallBot, z, wallX, wallBot, z, 86, () => C.snow, 1.55, 0.92, 0.18, 0.08);
  }
  // Cạnh hông nối mặt trước – sau
  addLine(-wallX, wallBot, -wallZ, -wallX, wallBot, wallZ, 26, () => C.snow, 1.4, 0.88, 0.14);
  addLine(wallX, wallBot, -wallZ, wallX, wallBot, wallZ, 26, () => C.snow, 1.4, 0.88, 0.14);
  addLine(-wallX, wallTop, -wallZ, -wallX, wallTop, wallZ, 24, () => C.wallWood, 1.25, 0.72, 0.12);
  addLine(wallX, wallTop, -wallZ, wallX, wallTop, wallZ, 24, () => C.wallWood, 1.25, 0.72, 0.12);

  // Hạt ánh sáng ấm bên trong tường nhà (để thưa nhẹ vùng giữa để chữ Team DOPS nổi bần bật!)
  for (let i = 0; i < 620; i++) {
    const lx = (Math.random() * 2 - 1) * wallX;
    const ly = wallTop + Math.random() * (wallBot - wallTop);
    const inTextZone = Math.abs(lx) < 7.2 && ly > -0.8 && ly < 2.9;
    if (inTextZone && Math.random() < 0.74) continue;
    const inFront = Math.random() < 0.65;
    const lz = inFront ? wallZ : -wallZ;
    const col = Math.random() < 0.45 ? C.wallWarm : Math.random() < 0.78 ? C.wallWood : C.wallCream;
    pushPt(lx, ly, lz, col, 1.0 + Math.random() * 0.95, inTextZone ? 0.34 : 0.62, Math.random() < 0.03);
  }

  // Hai bức tường hông 3D
  for (const xSign of [-1, 1]) {
    for (let i = 0; i < 150; i++) {
      const ly = wallTop + Math.random() * (wallBot - wallTop);
      const lz = (Math.random() * 2 - 1) * wallZ;
      pushPt(xSign * wallX, ly, lz, Math.random() < 0.55 ? C.wallWood : C.wallWarm, 1.05 + Math.random() * 0.8, 0.58, false);
    }
  }

  // Tam giác áp mái trước & sau (Gable walls)
  for (const zSign of [-1, 1]) {
    const z = zSign * wallZ;
    for (let i = 0; i < 210; i++) {
      const t = Math.pow(Math.random(), 0.7);
      const halfW = t * wallX * 0.96;
      const ly = peakY + 0.6 + t * (wallTop - peakY - 0.6);
      const lx = (Math.random() * 2 - 1) * halfW;
      // Chừa vùng cửa sổ tròn áp mái
      if (Math.hypot(lx, ly - (-4.9)) < 1.9) continue;
      pushPt(lx, ly, z, Math.random() < 0.6 ? C.wallWarm : C.wallCream, 1.05 + Math.random() * 0.8, 0.58, false);
    }
  }

  // --- 4. CỬA SỔ TRÒN ÁP MÁI ẤM ÁP (Warm Attic Window) ---
  const awY = -4.9;
  const awR = 1.65;
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    pushPt(Math.cos(a) * awR, awY + Math.sin(a) * awR, wallZ + 0.14, C.winGold, 1.55, 0.95, i % 10 === 0);
  }
  addLine(-awR, awY, wallZ + 0.16, awR, awY, wallZ + 0.16, 14, () => C.doorWood, 1.15, 0.85, 0.06);
  addLine(0, awY - awR, wallZ + 0.16, 0, awY + awR, wallZ + 0.16, 14, () => C.doorWood, 1.15, 0.85, 0.06);
  for (let i = 0; i < 72; i++) {
    const r = Math.sqrt(Math.random()) * (awR - 0.15);
    const a = Math.random() * Math.PI * 2;
    pushPt(Math.cos(a) * r, awY + Math.sin(a) * r, wallZ + 0.08, Math.random() < 0.55 ? C.winHot : C.winGold, 1.1 + Math.random() * 0.9, 0.86, Math.random() < 0.08);
  }

  // --- 5. CỬA CHÍNH VÒM GỖ & HAI CỬA SỔ VÀNG RỰC BÊN DƯỚI CHỮ "Team DOPS" ---
  // Cửa vòm chính ở giữa
  const dW = 1.9;
  const dTop = 4.3;
  const dArchY = 5.4;
  addLine(-dW, dArchY, wallZ + 0.16, -dW, wallBot, wallZ + 0.16, 16, () => C.doorGold, 1.5, 0.94, 0.08);
  addLine(dW, dArchY, wallZ + 0.16, dW, wallBot, wallZ + 0.16, 16, () => C.doorGold, 1.5, 0.94, 0.08);
  for (let i = 0; i <= 20; i++) {
    const a = Math.PI + (i / 20) * Math.PI;
    pushPt(Math.cos(a) * dW, dArchY + Math.sin(a) * (dArchY - dTop), wallZ + 0.16, C.doorGold, 1.55, 0.95, i % 5 === 0);
  }
  for (let i = 0; i < 120; i++) {
    const lx = (Math.random() * 2 - 1) * (dW - 0.18);
    const ly = dTop + 0.2 + Math.random() * (wallBot - dTop - 0.2);
    const normArch = Math.pow(lx / dW, 2) + Math.pow((ly - dArchY) / (dArchY - dTop), 2);
    if (ly < dArchY && normArch > 1) continue;
    pushPt(lx, ly, wallZ + 0.08, Math.random() < 0.68 ? C.doorWood : C.wallWood, 1.1 + Math.random() * 0.75, 0.8, false);
  }
  // Tay nắm cửa vàng sáng
  pushPt(1.05, 6.2, wallZ + 0.22, C.winHot, 2.3, 1.0, true);

  // Hai cửa sổ ấm cúng trái & phải
  for (const wCx of [-6.4, 6.4]) {
    const hw = 1.65;
    const y1 = 4.4;
    const y2 = 6.9;
    addLine(wCx - hw, y1, wallZ + 0.16, wCx + hw, y1, wallZ + 0.16, 16, () => C.doorGold, 1.45, 0.94, 0.06);
    addLine(wCx - hw, y2, wallZ + 0.16, wCx + hw, y2, wallZ + 0.16, 18, () => C.snow, 1.65, 0.96, 0.12, 0.1);
    addLine(wCx - hw, y1, wallZ + 0.16, wCx - hw, y2, wallZ + 0.16, 14, () => C.doorGold, 1.45, 0.94, 0.06);
    addLine(wCx + hw, y1, wallZ + 0.16, wCx + hw, y2, wallZ + 0.16, 14, () => C.doorGold, 1.45, 0.94, 0.06);
    // Nan cửa sổ chữ thập
    addLine(wCx, y1, wallZ + 0.18, wCx, y2, wallZ + 0.18, 12, () => C.doorWood, 1.05, 0.82, 0.05);
    addLine(wCx - hw, (y1 + y2) * 0.5, wallZ + 0.18, wCx + hw, (y1 + y2) * 0.5, wallZ + 0.18, 12, () => C.doorWood, 1.05, 0.82, 0.05);
    // Ánh đèn vàng ấm hắt ra từ ô kính
    for (let i = 0; i < 110; i++) {
      const lx = wCx + (Math.random() * 2 - 1) * (hw - 0.16);
      const ly = y1 + 0.16 + Math.random() * (y2 - y1 - 0.32);
      pushPt(lx, ly, wallZ + 0.08, Math.random() < 0.55 ? C.winHot : C.winGold, 1.2 + Math.random() * 0.95, 0.92, Math.random() < 0.08);
    }
  }

  // --- 6. NỀN TUYẾT TRẮNG MỀM MẠI DƯỚI CHÂN NHÀ ---
  for (let i = 0; i < 420; i++) {
    const u = Math.random() * 2 - 1;
    const lx = u * 17.2;
    const mound = Math.cos(u * Math.PI * 0.5) * 0.85;
    const ly = wallBot + 0.35 - mound * 0.35 + (Math.random() - 0.5) * 0.95;
    const lz = (Math.random() * 2 - 1) * 6.2;
    pushPt(lx, ly, lz, Math.random() < 0.7 ? C.snow : C.ice, 1.15 + Math.random() * 1.15, 0.56 + Math.random() * 0.36, Math.random() < 0.05);
  }

  // --- 7. HAI CÂY THÔNG NHỎ LẤP LÁNH BÊN HÔNG NHÀ ---
  for (const txCenter of [-13.6, 13.6]) {
    const treeH = 5.4;
    const baseY = wallBot;
    const topY = baseY - treeH;
    // Ngôi sao nhỏ trên đỉnh thông
    pushPt(txCenter, topY - 0.35, 0.8, C.winHot, 2.7, 1.0, true);
    for (let i = 0; i < 160; i++) {
      const t = Math.pow(Math.random(), 0.72);
      const tier = (t * 3) % 1;
      const rad = t * (1.85 + tier * 0.75) * Math.pow(Math.random(), 0.4);
      const ang = Math.random() * Math.PI * 2;
      const px = txCenter + Math.cos(ang) * rad;
      const py = topY + t * treeH;
      const pz = 0.8 + Math.sin(ang) * rad * 0.65;
      const isOrn = i % 24 === 0;
      const isTipSnow = Math.random() < 0.22;
      const col = isOrn
        ? (Math.random() < 0.5 ? C.winGold : C.lightRed)
        : isTipSnow
        ? C.snow
        : (Math.random() < 0.55 ? C.pineLight : C.pineDeep);
      pushPt(px, py, pz, col, isOrn ? 1.85 : 1.05 + Math.random() * 0.75, isOrn ? 0.98 : 0.78, isOrn);
    }
  }

  // Khởi tạo làn khói ấm bay lên từ ống khói
  for (let i = 0; i < 24; i++) {
    chimneySmoke.push({
      progress: i / 24,
      speed: 0.2 + Math.random() * 0.12,
      drift: (Math.random() - 0.5) * 0.9,
      phase: Math.random() * Math.PI * 2,
      baseSize: 2.2 + Math.random() * 2.6,
    });
  }
}

function drawHouseInnerText(targetCtx, cx, cy, scale, rotY, opacity, glowBoost = 1) {
  const text = CONFIG.houseText;
  if (!text || opacity <= 0.01) return;

  const s = getHouseScale();
  const baseSize = Math.max(24, Math.min(58, s * 2.55));
  const cosR = Math.max(0.84, Math.cos(rotY));
  const offsetX = Math.sin(rotY) * s * 3.8;
  const textY = cy + s * 1.15;

  targetCtx.save();
  targetCtx.translate(cx + offsetX, textY);
  targetCtx.scale(cosR * scale, scale);
  targetCtx.globalAlpha = opacity;
  targetCtx.font = `700 ${baseSize.toFixed(1)}px 'Dancing Script', cursive`;
  targetCtx.textAlign = 'center';
  targetCtx.textBaseline = 'middle';

  // Viền nâu ấm đậm giúp chữ nổi bật cực rõ trên nền ánh đèn vàng
  targetCtx.shadowColor = 'rgba(122, 42, 10, 0.95)';
  targetCtx.shadowBlur = 24 * glowBoost;
  targetCtx.strokeStyle = 'rgba(110, 38, 12, 0.78)';
  targetCtx.lineWidth = 4.6;
  targetCtx.lineJoin = 'round';
  targetCtx.strokeText(text, 0, 0);

  // Hào quang vàng mật ong ấm áp
  targetCtx.shadowColor = 'rgba(255, 192, 82, 0.98)';
  targetCtx.shadowBlur = 18 * glowBoost;
  targetCtx.fillStyle = '#fff5d8';
  targetCtx.fillText(text, 0, 0);

  // Điểm sáng trắng kem ở tâm chữ
  targetCtx.shadowColor = 'rgba(255, 255, 255, 0.8)';
  targetCtx.shadowBlur = 5;
  targetCtx.fillStyle = '#ffffff';
  targetCtx.fillText(text, 0, 0);

  targetCtx.restore();
}

function drawHouseOnCanvas(now, timeSec) {
  tctx.clearRect(0, 0, W, H);
  const elapsed = Math.max(0, (now - houseStartTime) * 0.001);
  const gatherRaw = Math.min(1, elapsed / 1.45);
  const gather = 1 - Math.pow(1 - gatherRaw, 3);

  const cx = W * 0.5;
  const cy = H * 0.5;
  const s = getHouseScale();

  // Xoay nhẹ 3D để nhìn rõ chiều sâu mái ấm
  const rotY = Math.sin(elapsed * 0.58) * 0.22;
  const cosR = Math.cos(rotY);
  const sinR = Math.sin(rotY);

  // Nhịp thở ánh đèn lò sưởi ấm áp bên trong ngôi nhà
  const warmBreath = 1 + Math.sin(timeSec * 2.1) * 0.024 * gather;
  const glowPulse = 1 + Math.sin(timeSec * 2.6) * 0.22;

  // Quầng sáng vàng cam ấm cúng ôm lấy ngôi nhà giữa đêm đông xanh lạnh
  const auraR = Math.min(W, H) * 0.46 * (0.45 + 0.55 * gather) * warmBreath;
  const houseGlow = tctx.createRadialGradient(cx, cy + s * 1.2, 14, cx, cy + s * 0.8, auraR);
  houseGlow.addColorStop(0, `rgba(255, 204, 108, ${(0.34 * gather).toFixed(3)})`);
  houseGlow.addColorStop(0.45, `rgba(232, 120, 62, ${(0.16 * gather).toFixed(3)})`);
  houseGlow.addColorStop(1, 'rgba(18, 22, 42, 0)');
  tctx.fillStyle = houseGlow;
  tctx.fillRect(0, 0, W, H);

  for (const p of houseParticles) {
    const rx = p.tx * cosR - p.tz * sinR;
    const rz = p.tx * sinR + p.tz * cosR;
    const persp = 940 / (940 + rz);
    const targetX = cx + rx * persp * warmBreath;
    const targetY = cy + p.ty * persp * warmBreath;

    if (gatherRaw < 1) {
      const swirl = (1 - gather) * 58 * p.swirlDir;
      const dx = p.sx - cx;
      const dy = p.sy - cy;
      const ang = Math.atan2(dy, dx);
      const sxOff = p.sx + Math.cos(ang + Math.PI * 0.5) * swirl * Math.sin(gatherRaw * Math.PI);
      const syOff = p.sy + Math.sin(ang + Math.PI * 0.5) * swirl * Math.sin(gatherRaw * Math.PI);
      p.x = sxOff + (targetX - sxOff) * gather;
      p.y = syOff + (targetY - syOff) * gather;
    } else {
      p.x = targetX;
      p.y = targetY;
    }

    p.twinkle += p.twinkleSpeed;
    const depthAlpha = Math.max(0.34, Math.min(1, (persp - 0.6) * 1.48));
    const tw = 0.62 + 0.38 * Math.sin(p.twinkle);
    const a = Math.min(1, p.alpha * tw * depthAlpha);

    // Chuyển màu mượt từ ánh sao trắng sang sắc vàng – cam – tuyết ấm áp!
    const [r, g, b] = p.color;
    const colorMix = Math.min(1, gatherRaw * 1.35);
    const cr = Math.round(244 + (r - 244) * colorMix);
    const cg = Math.round(246 + (g - 246) * colorMix);
    const cb = Math.round(255 + (b - 255) * colorMix);

    tctx.fillStyle = `rgba(${cr},${cg},${cb},${a.toFixed(3)})`;
    const radius = p.size * persp;
    tctx.beginPath();
    tctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    tctx.fill();

    if (p.glint && tw > 0.78 && persp > 0.88 && colorMix > 0.45) {
      drawMiniSparkle(tctx, p.x, p.y, radius * 3.0, `rgb(${cr},${cg},${cb})`, (tw - 0.68) * 3.0);
    }
  }

  // Làn khói ấm bồng bềnh bay lên từ ống khói sau khi ngôi nhà thành hình
  if (gatherRaw > 0.55) {
    const smokeVis = Math.min(1, (gatherRaw - 0.55) / 0.45);
    const chTopLocalX = 6.6 * s;
    const chTopLocalY = -10.0 * s;
    const chRx = chTopLocalX * cosR;
    const chRz = chTopLocalX * sinR;
    const chPersp = 940 / (940 + chRz);
    const baseSx = cx + chRx * chPersp * warmBreath;
    const baseSy = cy + chTopLocalY * chPersp * warmBreath;

    for (const sm of chimneySmoke) {
      sm.progress = (sm.progress + sm.speed * 0.016) % 1;
      const u = sm.progress;
      const sx = baseSx + Math.sin(timeSec * 1.1 + sm.phase + u * 4.2) * s * (0.4 + u * 1.5) + u * s * (1.8 + sm.drift);
      const sy = baseSy - u * s * 6.0;
      const rad = sm.baseSize * (0.65 + u * 2.15) * (s / 18);
      const sa = Math.sin(u * Math.PI) * 0.34 * smokeVis;
      const sg = tctx.createRadialGradient(sx, sy, 0.5, sx, sy, rad);
      sg.addColorStop(0, `rgba(255, 248, 232, ${sa.toFixed(3)})`);
      sg.addColorStop(1, 'rgba(255, 242, 214, 0)');
      tctx.fillStyle = sg;
      tctx.beginPath();
      tctx.arc(sx, sy, rad, 0, Math.PI * 2);
      tctx.fill();
    }
  }

  // Chữ "Team DOPS" tỏa sáng ấm áp ngay trong lòng ngôi nhà
  const textOpacity = Math.min(1, Math.pow(gatherRaw, 1.35));
  const textScale = (0.45 + 0.55 * gather) * warmBreath;
  drawHouseInnerText(tctx, cx, cy, textScale, rotY, textOpacity, glowPulse);
}

function render(now) {
  const timeSec = now * 0.001;
  drawBackgroundSky();

  if (phase === 'passcode') {
    tctx.clearRect(0, 0, W, H);
    drawSnow(timeSec);
    drawSparkleDust(timeSec, 0.88);
  } else if (phase === 'tree') {
    drawSnow(timeSec);
    drawSparkleDust(timeSec, 1.05);
    drawTreeOnCanvas(now, timeSec, 1);
  } else if (phase === 'burst') {
    drawSnow(timeSec);
    drawSparkleDust(timeSec, 1.3);

    tctx.clearRect(0, 0, W, H);
    const { treeHeight, treeTopY } = getTreeMetrics();
    const elapsed = Math.max(0, (now - burstStartTime) * 0.001);
    const t = Math.min(1, elapsed / 1.45);
    const starFade = Math.max(0, 1 - t * 1.9);

    // Expanding soft radial glow flash as the tree bursts into starlight
    const flashAlpha = Math.max(0, (1 - t) * 0.36);
    if (flashAlpha > 0.005) {
      const burstGlow = tctx.createRadialGradient(
        W / 2,
        treeTopY + treeHeight * 0.52,
        12,
        W / 2,
        treeTopY + treeHeight * 0.52,
        Math.max(W, H) * (0.28 + t * 0.65)
      );
      burstGlow.addColorStop(0, `rgba(215, 255, 248, ${flashAlpha.toFixed(3)})`);
      burstGlow.addColorStop(0.35, `rgba(92, 224, 210, ${(flashAlpha * 0.45).toFixed(3)})`);
      burstGlow.addColorStop(1, 'rgba(10, 28, 48, 0)');
      tctx.fillStyle = burstGlow;
      tctx.fillRect(0, 0, W, H);
    }

    // All tree particles explode outward across the entire starry sky
    for (const p of treeParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.986;
      p.vy *= 0.986;
      p.twinkle += p.twinkleSpeed;

      const tw = 0.6 + 0.4 * Math.sin(p.twinkle);
      const a = Math.max(0.22, p.alpha * tw * (1 - t * 0.25));
      const [r, g, b] = p.color;
      const mix = Math.min(1, t * 0.72);
      const nr = Math.round(r + (255 - r) * mix);
      const ng = Math.round(g + (255 - g) * mix);
      const nb = Math.round(b + (255 - b) * mix);
      tctx.fillStyle = `rgba(${nr},${ng},${nb},${a.toFixed(3)})`;
      tctx.beginPath();
      tctx.arc(p.x, p.y, p.size * (0.95 + (1 - t) * 0.35), 0, Math.PI * 2);
      tctx.fill();

      if (p.glint && tw > 0.78 && t < 0.8) {
        drawMiniSparkle(tctx, p.x, p.y, p.size * 2.8, `rgb(${nr},${ng},${nb})`, (1 - t) * 0.85);
      }
    }

    drawTopStar(tctx, W / 2, treeTopY - 2, timeSec, starFade);

    // Expanding stardust shockwave ring in sync with the bursting tree & photos
    if (burstRingParticles.length > 0) {
      for (let i = burstRingParticles.length - 1; i >= 0; i--) {
        const bp = burstRingParticles[i];
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.vx *= 0.968;
        bp.vy *= 0.968;
        bp.life -= bp.decay;
        if (bp.life <= 0) {
          burstRingParticles.splice(i, 1);
          continue;
        }
        tctx.fillStyle = `rgba(${bp.rgb},${(bp.life * 0.92).toFixed(3)})`;
        tctx.beginPath();
        tctx.arc(bp.x, bp.y, bp.r * bp.life, 0, Math.PI * 2);
        tctx.fill();
      }
    }

    if (t >= 1) {
      enterGalleryScene();
    }
  } else if (phase === 'gallery') {
    // Rich twinkling starry snowfield born from the burst tree + bokeh snow + diamond sparkles
    for (const s of starField) {
      s.x += s.vx;
      s.y += s.vy;
      s.twinkle += s.twinkleSpeed;
      if (s.y > H + 4) { s.y = -4; s.x = Math.random() * W; }
      if (s.x < -4) s.x = W + 4;
      if (s.x > W + 4) s.x = -4;

      const a = s.alpha * (0.4 + 0.6 * Math.sin(s.twinkle));
      ctx.fillStyle = `rgba(${s.tint},${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    drawSnow(timeSec);
    drawSparkleDust(timeSec, 1.15);

    // Draw the gentle residual expanding stardust ring right as the gallery opens
    if (burstRingParticles.length > 0) {
      tctx.clearRect(0, 0, W, H);
      for (let i = burstRingParticles.length - 1; i >= 0; i--) {
        const bp = burstRingParticles[i];
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.vx *= 0.968;
        bp.vy *= 0.968;
        bp.life -= bp.decay;
        if (bp.life <= 0) {
          burstRingParticles.splice(i, 1);
          continue;
        }
        tctx.fillStyle = `rgba(${bp.rgb},${(bp.life * 0.85).toFixed(3)})`;
        tctx.beginPath();
        tctx.arc(bp.x, bp.y, bp.r * bp.life, 0, Math.PI * 2);
        tctx.fill();
      }
      if (burstRingParticles.length === 0) {
        tctx.clearRect(0, 0, W, H);
      }
    }
  } else if (phase === 'house') {
    const elapsed = Math.max(0, (now - houseStartTime) * 0.001);
    const fadeOut = Math.max(0.08, 1 - elapsed * 0.95);
    // Bầu trời sao dịu xuống nhẹ để tất cả hạt sáng tụ lại thành ngôi nhà ấm cúng!
    ctx.save();
    ctx.globalAlpha = fadeOut;
    for (const s of starField) {
      s.x += s.vx;
      s.y += s.vy;
      ctx.fillStyle = `rgba(${s.tint},${(s.alpha * 0.7).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    drawSnow(timeSec);
    ctx.restore();
    drawSparkleDust(timeSec, 0.45);
    drawHouseOnCanvas(now, timeSec);
  } else if (phase === 'house-burst') {
    const elapsed = Math.max(0, (now - houseBurstStartTime) * 0.001);
    const t = Math.min(1, elapsed / 1.38);

    // Tuyết & hạt sáng lấp lánh dần hiện lại khi ngôi nhà bung tỏa thành bầu trời sao
    ctx.save();
    ctx.globalAlpha = Math.min(1, t * 1.15);
    drawSnow(timeSec);
    drawSparkleDust(timeSec, 1.15);
    ctx.restore();

    tctx.clearRect(0, 0, W, H);
    const flashAlpha = Math.max(0, (1 - t) * 0.34);
    if (flashAlpha > 0.005) {
      const burstGlow = tctx.createRadialGradient(
        W / 2,
        H * 0.5,
        12,
        W / 2,
        H * 0.5,
        Math.max(W, H) * (0.24 + t * 0.68)
      );
      burstGlow.addColorStop(0, `rgba(255, 240, 200, ${flashAlpha.toFixed(3)})`);
      burstGlow.addColorStop(0.35, `rgba(255, 168, 86, ${(flashAlpha * 0.48).toFixed(3)})`);
      burstGlow.addColorStop(1, 'rgba(18, 22, 42, 0)');
      tctx.fillStyle = burstGlow;
      tctx.fillRect(0, 0, W, H);
    }

    for (const p of houseParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.twinkle += p.twinkleSpeed;

      const tw = 0.6 + 0.4 * Math.sin(p.twinkle);
      const a = Math.max(0.2, p.alpha * tw * (1 - t * 0.28));
      const [r, g, b] = p.color;
      const mix = Math.min(1, t * 0.8);
      const nr = Math.round(r + (248 - r) * mix);
      const ng = Math.round(g + (246 - g) * mix);
      const nb = Math.round(b + (255 - b) * mix);
      tctx.fillStyle = `rgba(${nr},${ng},${nb},${a.toFixed(3)})`;
      tctx.beginPath();
      tctx.arc(p.x, p.y, p.size * (0.9 + (1 - t) * 0.35), 0, Math.PI * 2);
      tctx.fill();

      if (p.glint && tw > 0.78 && t < 0.75) {
        drawMiniSparkle(tctx, p.x, p.y, p.size * 2.8, `rgb(${nr},${ng},${nb})`, (1 - t) * 0.85);
      }
    }

    // Chữ "Team DOPS" lan tỏa ánh vàng dịu vào bầu trời sao cùng ngôi nhà
    const textBurstOpacity = Math.max(0, 1 - t * 1.75);
    const textBurstScale = 1 + t * 1.45;
    drawHouseInnerText(tctx, W * 0.5, H * 0.5, textBurstScale, 0, textBurstOpacity, 1 + t * 1.6);

    if (burstRingParticles.length > 0) {
      for (let i = burstRingParticles.length - 1; i >= 0; i--) {
        const bp = burstRingParticles[i];
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.vx *= 0.968;
        bp.vy *= 0.968;
        bp.life -= bp.decay;
        if (bp.life <= 0) {
          burstRingParticles.splice(i, 1);
          continue;
        }
        tctx.fillStyle = `rgba(${bp.rgb},${(bp.life * 0.92).toFixed(3)})`;
        tctx.beginPath();
        tctx.arc(bp.x, bp.y, bp.r * bp.life, 0, Math.PI * 2);
        tctx.fill();
      }
    }

    if (t >= 1) {
      finishHouseBurstToGallery();
    }
  }

  requestAnimationFrame(render);
}

/* =========================================================================
   FLOATING GLOWING BUTTERFLIES
   ========================================================================= */
const BUTTERFLIES_CONFIG = [
  { color: '#ffe36e', glow: 'rgba(255, 227, 110, 0.9)', size: 58, x: 18, y: 24, dx: 26, dy: 18, dur: 9, flap: 0.72 },
  { color: '#b4d0ff', glow: 'rgba(166, 200, 255, 0.9)', size: 52, x: 72, y: 34, dx: -30, dy: 20, dur: 11, flap: 0.85 },
  { color: '#ffc1a8', glow: 'rgba(255, 190, 165, 0.85)', size: 46, x: 30, y: 66, dx: 28, dy: -22, dur: 10, flap: 0.78 },
  { color: '#f2f6ff', glow: 'rgba(220, 236, 255, 0.9)', size: 44, x: 64, y: 74, dx: -22, dy: -26, dur: 12, flap: 0.9 },
  { color: '#d7c2ff', glow: 'rgba(210, 185, 255, 0.85)', size: 48, x: 48, y: 18, dx: 18, dy: 24, dur: 13, flap: 0.8 },
];

const butterflyEls = [];

function createButterflySVG(color, side) {
  const transform = side === 'right' ? 'transform="scale(-1,1) translate(-50,0)"' : '';
  return `
    <svg viewBox="0 0 50 86" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <g ${transform}>
        <!-- Upper wing outline -->
        <path d="M48,38 C42,16 24,4 8,10 C1,13 2,26 14,34 C24,41 38,42 48,40" />
        <!-- Inner vein upper -->
        <path d="M45,38 C32,26 20,18 12,17" stroke-width="1.3" opacity="0.8" />
        <path d="M44,39 C29,34 20,30 14,27" stroke-width="1.1" opacity="0.7" />
        <!-- Lower wing outline -->
        <path d="M47,42 C36,44 18,48 16,60 C14,72 28,80 38,72 C44,67 47,56 48,44" />
        <!-- Inner vein lower -->
        <path d="M44,46 C34,54 28,60 25,66" stroke-width="1.2" opacity="0.75" />
        <!-- Antenna -->
        <path d="M48,28 C44,18 40,12 36,9" stroke-width="1.5" />
        <circle cx="35.5" cy="8.5" r="1.4" fill="${color}" stroke="none" />
      </g>
    </svg>
  `;
}

function initButterflies() {
  butterflyLayer.innerHTML = '';
  butterflyEls.length = 0;

  BUTTERFLIES_CONFIG.forEach((cfg, idx) => {
    const el = document.createElement('div');
    el.className = 'butterfly';
    el.style.setProperty('--size', cfg.size + 'px');
    el.style.setProperty('--bf-color', cfg.color);
    el.style.setProperty('--bf-glow', cfg.glow);
    el.style.setProperty('--flap', cfg.flap + 's');
    el.innerHTML = `
      <div class="bf-wing bf-wing-left">${createButterflySVG(cfg.color, 'left')}</div>
      <div class="bf-body"></div>
      <div class="bf-wing bf-wing-right">${createButterflySVG(cfg.color, 'right')}</div>
    `;
    butterflyLayer.appendChild(el);
    butterflyEls.push({ el, cfg, seed: idx * 1.9 });
  });

  requestAnimationFrame(animateButterflies);
}

function animateButterflies(now) {
  const t = now * 0.001;
  for (const b of butterflyEls) {
    const { el, cfg, seed } = b;
    const x = cfg.x + Math.sin(t * (0.45 + seed * 0.05) + seed) * 14;
    const y = cfg.y + Math.cos(t * (0.38 + seed * 0.04) + seed * 1.3) * 11;
    const tilt = Math.sin(t * 0.8 + seed) * 16;
    el.style.left = `${x}vw`;
    el.style.top = `${y}vh`;
    el.style.transform = `translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg)`;
  }
  requestAnimationFrame(animateButterflies);
}

/* =========================================================================
   SCENE 1: PASSCODE LOGIC
   ========================================================================= */
function updateDots() {
  passcodeDots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < enteredCode.length);
  });
}

function handlePassInput(key) {
  if (phase !== 'passcode') return;

  if (key === 'del') {
    enteredCode = enteredCode.slice(0, -1);
    updateDots();
    passcodeHint.textContent = `Gợi ý: ${CONFIG.correctPass}`;
    passcodeHint.classList.remove('error');
    return;
  }

  if (enteredCode.length >= CONFIG.correctPass.length) return;
  enteredCode += key;
  updateDots();

  if (enteredCode.length === CONFIG.correctPass.length) {
    if (enteredCode === CONFIG.correctPass) {
      startMusic();
      passcodeCard.classList.add('leaving');
      setTimeout(enterTreeScene, 540);
    } else {
      passcodeHint.textContent = 'Sai pass rồi nè, thử lại nha!';
      passcodeHint.classList.add('error');
      passcodeCard.classList.remove('shake');
      void passcodeCard.offsetWidth; // trigger reflow
      passcodeCard.classList.add('shake');
      setTimeout(() => {
        enteredCode = '';
        updateDots();
      }, 420);
    }
  }
}

keypad.addEventListener('click', (e) => {
  const btn = e.target.closest('.key-btn');
  if (!btn) return;
  handlePassInput(btn.dataset.key);
});

window.addEventListener('keydown', (e) => {
  if (phase === 'passcode') {
    if (/^[0-9]$/.test(e.key)) handlePassInput(e.key);
    else if (e.key === 'Backspace') handlePassInput('del');
  } else if (e.key === 'Escape') {
    closePhotoModal();
    closeCardModal();
  }
});

/* =========================================================================
   SCENE TRANSITIONS
   ========================================================================= */
function enterTreeScene() {
  phase = 'tree';
  treeStartTime = performance.now();
  buildTreeParticles();

  scenePasscode.classList.remove('scene-active');
  sceneGallery.classList.remove('scene-active');
  sceneTree.classList.add('scene-active');
  snowHills.classList.remove('hidden');
  butterflyLayer.classList.add('visible');
  replayBtn.classList.add('show');

  treeHint.classList.remove('show');
  setTimeout(() => {
    if (phase === 'tree') treeHint.classList.add('show');
  }, 1500);

  clearTimeout(treeTimer);
  treeTimer = setTimeout(triggerBurstTransition, CONFIG.treeDurationMs);
}

function triggerBurstTransition() {
  if (phase !== 'tree') return;
  clearTimeout(treeTimer);
  const now = performance.now();
  phase = 'burst';
  burstStartTime = now;
  orbitStartTime = now; // Bung 18 ảnh & phong bì CÙNG NHỊP với cây thông!
  treeHint.classList.remove('show');
  sceneTree.classList.remove('scene-active');
  snowHills.classList.add('hidden');

  const { treeHeight, treeTopY } = getTreeMetrics();
  const cx = W / 2;
  const cy = treeTopY + treeHeight * 0.52;
  const maxSpan = Math.hypot(W, H) * 0.55;

  // Launch every particle of the Christmas tree outward across the whole starry sky
  for (const p of treeParticles) {
    const dx = p.x - cx;
    const dy = p.y - cy;
    const dist = Math.hypot(dx, dy) + 1;
    const baseAngle = Math.atan2(dy, dx);
    const spreadAngle = baseAngle + (Math.random() - 0.5) * 0.65;
    const speed = 3.2 + Math.random() * 13.5 + (dist / maxSpan) * 7.5;
    p.vx = Math.cos(spreadAngle) * speed;
    p.vy = Math.sin(spreadAngle) * speed;
  }

  emitOrbitBurstRing();
  sceneGallery.classList.add('scene-active');
}

sceneTree.addEventListener('click', triggerBurstTransition);

function enterGalleryScene() {
  phase = 'gallery';
  tctx.clearRect(0, 0, W, H);
  // Seed the twinkling starry sky straight from the burst tree particles!
  buildStarField(true);
}

function triggerHouseScene() {
  if (phase !== 'gallery') return;
  if (didDragMove) return;
  if (photoModal.classList.contains('open') || cardModal.classList.contains('open')) return;

  phase = 'house';
  houseStartTime = performance.now();
  buildHouseParticles(true);

  sceneGallery.classList.remove('scene-active');
  sceneHouse.classList.add('scene-active');
  houseHint.classList.remove('show');

  // Ẩn mượt ảnh Polaroid xoay khi ngôi nhà Team DOPS tụ sáng ở giữa màn hình
  for (const item of orbitItems) {
    item.el.style.opacity = '0';
  }

  setTimeout(() => {
    if (phase === 'house') houseHint.classList.add('show');
  }, 1500);
}

function triggerHouseBurst() {
  if (phase !== 'house') return;
  const now = performance.now();
  phase = 'house-burst';
  houseBurstStartTime = now;
  orbitStartTime = now; // Bung ảnh, phong bì & ngôi nhà nhỏ trở lại cùng nhịp!
  houseHint.classList.remove('show');
  sceneHouse.classList.remove('scene-active');

  const cx = W * 0.5;
  const cy = H * 0.5;
  const maxSpan = Math.hypot(W, H) * 0.52;

  for (const p of houseParticles) {
    const dx = p.x - cx;
    const dy = p.y - cy;
    const dist = Math.hypot(dx, dy) + 1;
    const baseAngle = Math.atan2(dy, dx);
    const spreadAngle = baseAngle + (Math.random() - 0.5) * 0.65;
    const speed = 3.2 + Math.random() * 14 + (dist / maxSpan) * 7.2;
    p.vx = Math.cos(spreadAngle) * speed;
    p.vy = Math.sin(spreadAngle) * speed;
  }

  emitOrbitBurstRing(true);
  sceneGallery.classList.add('scene-active');
}

function finishHouseBurstToGallery() {
  phase = 'gallery';
  tctx.clearRect(0, 0, W, H);
  // Tạo lại bầu trời sao lấp lánh từ chính những hạt sáng của ngôi nhà vừa bung tỏa!
  buildStarField(true, houseParticles);
}

floatingHouseBtn.addEventListener('click', triggerHouseScene);
sceneHouse.addEventListener('click', triggerHouseBurst);

function resetToStart() {
  clearTimeout(treeTimer);
  clearTimeout(typeTimer);
  closePhotoModal();
  closeCardModal();

  enteredCode = '';
  updateDots();
  passcodeCard.classList.remove('leaving', 'shake');
  passcodeHint.textContent = `Gợi ý: ${CONFIG.correctPass}`;
  passcodeHint.classList.remove('error');

  sceneTree.classList.remove('scene-active');
  sceneGallery.classList.remove('scene-active');
  sceneHouse.classList.remove('scene-active');
  houseHint.classList.remove('show');
  scenePasscode.classList.add('scene-active');
  snowHills.classList.remove('hidden');
  butterflyLayer.classList.remove('visible');
  replayBtn.classList.remove('show');
  envelopeBtn.classList.remove('opening');

  // Hide orbiting elements cleanly on reset
  for (const item of orbitItems) {
    item.el.style.opacity = '0';
  }
  orbitAngle = 0;
  dragVelocity = 0;
  anyOrbitHovered = false;
  burstRingParticles = [];
  houseParticles = [];
  chimneySmoke = [];
  tctx.clearRect(0, 0, W, H);
  phase = 'passcode';
}

replayBtn.addEventListener('click', resetToStart);

/* =========================================================================
   3D ORBITING GALLERY (18 Ảnh Polaroid quay 3D đa tầng quanh cây thông
   + Phong bì đỏ cố định ở giữa màn hình!)
   ========================================================================= */
const orbitItems = [];
let lastOrbitFrameTime = performance.now();

function buildPolaroids() {
  polaroidLayer.innerHTML = '';
  orbitItems.length = 0;

  // Chia 18 ảnh thành 3 tầng quỹ đạo 3D trải rộng đều ra toàn bộ màn hình:
  // Tầng dưới (7 ảnh), tầng giữa (6 ảnh), tầng trên (5 ảnh)
  const total = CONFIG.polaroids.length;
  const tiers = [
    { count: Math.ceil(total * 0.39), heightOffset: 0.3, rxScale: 1.0, tiltScale: 1.05, phaseOffset: 0.0, sizeScale: 1.04 },
    { count: Math.round(total * 0.33), heightOffset: 0.0, rxScale: 0.95, tiltScale: 0.95, phaseOffset: 0.52, sizeScale: 0.98 },
    { count: 0, heightOffset: -0.31, rxScale: 0.84, tiltScale: 0.85, phaseOffset: 1.08, sizeScale: 0.92 },
  ];
  tiers[2].count = Math.max(0, total - tiers[0].count - tiers[1].count);

  let photoIdx = 0;
  tiers.forEach((tier, tIdx) => {
    for (let i = 0; i < tier.count && photoIdx < total; i++, photoIdx++) {
      const item = CONFIG.polaroids[photoIdx];
      const imgSrc = item.src || makeArtPhoto(item.theme, '');
      const wrap = document.createElement('div');
      wrap.className = 'polaroid-item';
      wrap.style.setProperty('--pw', `${Math.max(120, item.size)}px`);

      wrap.innerHTML = `
        <div class="polaroid-sway">
          <div class="clothespin" aria-hidden="true"><span class="pin-spring"></span></div>
          <div class="p-img-wrap">
            <img src="${imgSrc}" alt="${item.caption}" loading="lazy" />
          </div>
        </div>
      `;

      const orbitObj = {
        el: wrap,
        baseAngle: (i / tier.count) * Math.PI * 2 + tier.phaseOffset,
        heightOffset: tier.heightOffset + (i % 2 === 0 ? -0.035 : 0.035),
        rxScale: tier.rxScale,
        tiltScale: tier.tiltScale,
        sizeScale: tier.sizeScale,
        speedFactor: tIdx === 1 ? -0.78 : tIdx === 2 ? 1.15 : 1.0, // Tầng giữa quay ngược nhẹ tạo chiều sâu 3D cực mê!
        tiltBase: (item.rot || 0) * 0.55,
        bobSeed: photoIdx * 1.31 + 0.4,
        hovered: false,
      };

      wrap.addEventListener('mouseenter', () => {
        orbitObj.hovered = true;
        anyOrbitHovered = true;
        wrap.classList.add('orbit-hovered');
      });
      wrap.addEventListener('mouseleave', () => {
        orbitObj.hovered = false;
        anyOrbitHovered = orbitItems.some((o) => o.hovered);
        wrap.classList.remove('orbit-hovered');
      });

      wrap.addEventListener('click', (e) => {
        if (didDragMove) {
          e.preventDefault();
          return;
        }
        lightboxImg.src = imgSrc;
        lightboxCaption.textContent = item.caption || '';
        photoModal.classList.add('open');
        photoModal.setAttribute('aria-hidden', 'false');
      });

      polaroidLayer.appendChild(wrap);
      orbitItems.push(orbitObj);
    }
  });
}

// Kéo chuột / vuốt màn hình để tự xoay cả 3 tầng ảnh 3D quanh cây thông
function onOrbitPointerDown(e) {
  if (phase !== 'gallery') return;
  if (e.target.closest('#floatingHouseBtn') || e.target.closest('#envelopeBtn')) return;
  if (photoModal.classList.contains('open') || cardModal.classList.contains('open')) return;
  isDraggingOrbit = true;
  didDragMove = false;
  dragStartX = e.clientX;
  dragLastX = e.clientX;
  dragVelocity = 0;
}

function onOrbitPointerMove(e) {
  if (!isDraggingOrbit) return;
  const dx = e.clientX - dragLastX;
  if (Math.abs(e.clientX - dragStartX) > 7) {
    didDragMove = true;
  }
  dragLastX = e.clientX;
  const deltaAngle = dx * 0.0062;
  orbitAngle += deltaAngle;
  dragVelocity = deltaAngle;
}

function onOrbitPointerUp() {
  isDraggingOrbit = false;
  setTimeout(() => { didDragMove = false; }, 40);
}

window.addEventListener('pointerdown', onOrbitPointerDown);
window.addEventListener('pointermove', onOrbitPointerMove);
window.addEventListener('pointerup', onOrbitPointerUp);
window.addEventListener('pointercancel', onOrbitPointerUp);

function animatePolaroids(now) {
  const dt = Math.min(0.05, (now - lastOrbitFrameTime) * 0.001);
  lastOrbitFrameTime = now;

  if (phase === 'burst' || phase === 'house-burst' || phase === 'gallery') {
    const t = now * 0.001;
    const elapsed = Math.max(0, (now - orbitStartTime) * 0.001);
    // Mở rộng cùng nhịp 1.45s với hiệu ứng cây thông / ngôi nhà bung tỏa thành bầu trời sao
    const expandRaw = Math.min(1, elapsed / 1.45);
    const expand = 1 - Math.pow(1 - expandRaw, 3);

    const modalOpen = photoModal.classList.contains('open') || cardModal.classList.contains('open');

    if (!isDraggingOrbit) {
      if (Math.abs(dragVelocity) > 0.0002) {
        orbitAngle += dragVelocity;
        dragVelocity *= 0.94;
      } else if (!modalOpen) {
        const speedMult = anyOrbitHovered ? 0.14 : 1;
        orbitAngle += orbitSpeed * speedMult * dt;
      }
    }

    const cx = W * 0.5;
    const cy = H * 0.51;

    // Mở rộng bán kính ngang & dọc để 18 ảnh phủ đều toàn màn hình (vẫn chừa lề nhẹ không bị cắt)
    const baseRx = Math.min(W * 0.46, 860) * expand;
    const baseRyTilt = Math.min(H * 0.14, 125) * expand;

    for (const item of orbitItems) {
      const a = item.baseAngle + orbitAngle * item.speedFactor;
      const depth = Math.sin(a); // -1 (sau cây thông) .. +1 (trước cây thông)
      const normDepth = (depth + 1) * 0.5;

      const bob = Math.sin(t * 1.05 + item.bobSeed) * 14;
      const x = cx + Math.cos(a) * baseRx * item.rxScale;
      const y = cy + item.heightOffset * H * expand + depth * baseRyTilt * item.tiltScale + bob;

      const baseScale = (0.56 + normDepth * 0.56) * item.sizeScale;
      const hoverBoost = item.hovered ? 1.18 : 1;
      const scale = baseScale * hoverBoost * (0.28 + expand * 0.72);
      const rotateY = -Math.cos(a) * (item.hovered ? 3 : 20);
      const tilt = item.hovered ? 0 : item.tiltBase + Math.sin(t * 0.85 + item.bobSeed) * 2.2;

      // Xếp lớp z-index thật: nửa sau (5..14) chui ra SAU #treeCanvas (15),
      // nửa trước (16..25) bay TRƯỚC #treeCanvas (15), phong bì cố định luôn ở z-index: 26!
      let zIndex;
      if (item.hovered) {
        zIndex = 27;
      } else if (depth < 0) {
        zIndex = Math.round(5 + normDepth * 18); // 5..14
      } else {
        zIndex = Math.round(16 + (normDepth - 0.5) * 18); // 16..25
      }

      const opacity = (item.hovered ? 1 : 0.48 + normDepth * 0.52) * Math.min(1, expandRaw * 2.2);
      const brightness = item.hovered ? 1.06 : 0.7 + normDepth * 0.32;

      item.el.style.zIndex = String(zIndex);
      item.el.style.opacity = opacity.toFixed(3);
      item.el.style.filter = `brightness(${brightness.toFixed(2)})`;
      item.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0px) translate(-50%, -50%) perspective(950px) rotateY(${rotateY.toFixed(1)}deg) rotate(${tilt.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    }
  }
  requestAnimationFrame(animatePolaroids);
}

function closePhotoModal() {
  photoModal.classList.remove('open');
  photoModal.setAttribute('aria-hidden', 'true');
}

photoModal.addEventListener('click', closePhotoModal);

/* =========================================================================
   ENVELOPE & TYPEWRITER GREETING CARD
   ========================================================================= */
function runTypewriter() {
  clearTimeout(typeTimer);
  letterHeading.innerHTML = '';
  letterBody.innerHTML = '';
  letterSign.innerHTML = '';

  const bookCard = document.getElementById('bookCard');
  const cardRight = document.querySelector('.card-right');
  const isLong = (CONFIG.letter.body || '').length > 260;
  if (bookCard) bookCard.classList.toggle('is-long', isLong);
  if (cardRight) cardRight.scrollTop = 0;

  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';

  const keepCursorVisible = () => {
    if (!cardRight) return;
    if (cardRight.scrollHeight > cardRight.clientHeight + 4) {
      cardRight.scrollTop = cardRight.scrollHeight;
    }
  };

  const typeSequence = (el, text, speed, onDone) => {
    let i = 0;
    const textNode = document.createTextNode('');
    el.appendChild(textNode);
    el.appendChild(cursor);

    const step = () => {
      if (i < text.length) {
        textNode.nodeValue += text.charAt(i);
        i++;
        if (i % 4 === 0 || text.charAt(i - 1) === '\n') keepCursorVisible();
        const ch = text.charAt(i - 1);
        const delay = ch === ',' || ch === '.' || ch === '\n' ? speed * 4.2 : speed;
        typeTimer = setTimeout(step, delay);
      } else {
        keepCursorVisible();
        if (onDone) typeTimer = setTimeout(onDone, 280);
      }
    };
    step();
  };

  // Gõ nhanh hơn chút nếu thư dài để người đọc không phải chờ lâu
  const bodySpeed = isLong ? 24 : 36;
  typeSequence(letterHeading, CONFIG.letter.heading, 62, () => {
    typeSequence(letterBody, CONFIG.letter.body, bodySpeed, () => {
      typeSequence(letterSign, CONFIG.letter.sign, 70, null);
    });
  });
}

function openCardModal() {
  envelopeBtn.classList.add('opening');
  setTimeout(() => {
    cardModal.classList.add('open');
    cardModal.setAttribute('aria-hidden', 'false');
    runTypewriter();
  }, 360);
}

function closeCardModal() {
  clearTimeout(typeTimer);
  cardModal.classList.remove('open');
  cardModal.setAttribute('aria-hidden', 'true');
  setTimeout(() => {
    envelopeBtn.classList.remove('opening');
  }, 240);
}

envelopeBtn.addEventListener('click', (e) => {
  if (didDragMove) {
    e.preventDefault();
    return;
  }
  openCardModal();
});
cardCloseBtn.addEventListener('click', closeCardModal);
cardModal.addEventListener('click', (e) => {
  if (e.target === cardModal) closeCardModal();
});

/* =========================================================================
   INIT
   ========================================================================= */
coverPhoto.src = CONFIG.coverPhoto || makeArtPhoto(0, 'Merry Christmas');
passcodeHint.textContent = `Gợi ý: ${CONFIG.correctPass}`;

buildPolaroids();
requestAnimationFrame(animatePolaroids);
initButterflies();
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
requestAnimationFrame(render);
