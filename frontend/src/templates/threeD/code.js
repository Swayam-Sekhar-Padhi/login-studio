import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Voxel Depth — 3D-Inspired Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="bg-cubes" aria-hidden="true">
    <svg class="iso iso-1" viewBox="0 0 120 120" width="120" height="120">
      <polygon points="60,8 110,36 60,64 10,36" fill="#A78BFA"/>
      <polygon points="10,36 60,64 60,114 10,86" fill="#6D28D9"/>
      <polygon points="110,36 60,64 60,114 110,86" fill="#4C1D95"/>
    </svg>
    <svg class="iso iso-2" viewBox="0 0 100 100" width="94" height="94">
      <polygon points="50,8 92,32 50,56 8,32" fill="#67E8F9"/>
      <polygon points="8,32 50,56 50,94 8,70" fill="#0891B2"/>
      <polygon points="92,32 50,56 50,94 92,70" fill="#164E63"/>
    </svg>
  </div>

  <main class="scene" id="scene">
    <div class="tilt-card" id="tiltCard">
      <div class="glare" id="glare" aria-hidden="true"></div>

      <div class="float-badge" aria-hidden="true">3D</div>

      <div class="depth-head">
        <p class="eyebrow">SPATIAL ACCESS</p>
        <h1>Voxel Depth</h1>
        <p class="sub">Move your cursor to experience live perspective depth.</p>
      </div>

      <form id="loginForm" novalidate>
        <div class="field">
          <label for="email">Email or username</label>
          <input id="email" type="email" placeholder="neo@voxel.design" autocomplete="email" />
          <span class="err" id="emailErr"></span>
        </div>

        <div class="field">
          <div class="row">
            <label for="password">Password</label>
            <button type="button" class="link" id="forgotBtn">Forgot?</button>
          </div>
          <div class="pw-wrap">
            <input id="password" type="password" placeholder="••••••••" autocomplete="current-password" />
            <button type="button" class="pw-btn" id="togglePw" aria-label="Show password">Show</button>
          </div>
          <span class="err" id="pwErr"></span>
        </div>

        <label class="chk">
          <input type="checkbox" id="remember" />
          <span>Remember this spatial device</span>
        </label>

        <button type="submit" class="btn-3d">Sign In →</button>
      </form>

      <div id="status" class="status hidden" role="status"></div>
    </div>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: radial-gradient(circle at 30% 20%, #2e1065, #0f172a 58%, #090d16);
  color: #f8fafc;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: 28px;
  overflow: hidden;
  position: relative;
}

.bg-cubes { position: fixed; inset: 0; pointer-events: none; }

.iso {
  position: absolute;
  filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.5));
  animation: bob 6s ease-in-out infinite alternate;
}

.iso-1 { top: 12%; left: 10%; opacity: 0.85; }
.iso-2 { bottom: 14%; right: 11%; opacity: 0.78; animation-delay: -3s; }

@keyframes bob {
  from { transform: translateY(0) rotate(-3deg); }
  to { transform: translateY(-18px) rotate(4deg); }
}

.scene {
  perspective: 1100px;
  width: 100%;
  max-width: 420px;
  position: relative;
  z-index: 2;
}

.tilt-card {
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.16s ease-out;
  background: linear-gradient(155deg, rgba(30, 27, 75, 0.88), rgba(15, 23, 42, 0.94));
  border: 1px solid rgba(167, 139, 250, 0.4);
  border-radius: 26px;
  padding: 36px 32px 32px;
  box-shadow:
    0 35px 80px -15px rgba(0, 0, 0, 0.72),
    0 0 0 1px rgba(255, 255, 255, 0.08) inset;
}

.glare {
  position: absolute;
  inset: 0;
  border-radius: 26px;
  pointer-events: none;
  background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.16), transparent 60%);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.float-badge {
  position: absolute;
  top: -16px;
  right: 28px;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  color: #fff;
  font-weight: 700;
  font-size: 16px;
  display: grid;
  place-items: center;
  box-shadow: 0 16px 30px rgba(6, 182, 212, 0.4);
  transform: translateZ(46px) rotate(-6deg);
}

.depth-head {
  transform: translateZ(26px);
  margin-bottom: 24px;
}

.eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #67e8f9;
  margin-bottom: 8px;
}

h1 {
  font-size: 29px;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.sub {
  margin-top: 6px;
  font-size: 13.5px;
  color: #cbd5e1;
}

form { transform: translateZ(20px); }

.field { margin-bottom: 16px; }

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

label {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: #e2e8f0;
  margin-bottom: 6px;
}

.link {
  border: none;
  background: none;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  color: #a78bfa;
  cursor: pointer;
  margin-bottom: 6px;
}

.pw-wrap { position: relative; }

input[type="email"],
input[type="password"],
input[type="text"] {
  width: 100%;
  height: 46px;
  border-radius: 12px;
  border: 1px solid rgba(148, 163, 184, 0.32);
  background: rgba(2, 6, 23, 0.62);
  padding: 0 14px;
  font-family: inherit;
  font-size: 14px;
  color: #fff;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.pw-wrap input { padding-right: 60px; }

input:focus {
  border-color: #8b5cf6;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.28);
}

.pw-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: rgba(139, 92, 246, 0.24);
  color: #ddd6fe;
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  padding: 5px 9px;
  border-radius: 7px;
  cursor: pointer;
}

.err {
  display: block;
  min-height: 15px;
  margin-top: 4px;
  font-size: 11.5px;
  color: #fda4af;
}

.chk {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #cbd5e1;
  margin: 2px 0 22px;
  cursor: pointer;
}

.chk input { width: 15px; height: 15px; accent-color: #8b5cf6; }

.btn-3d {
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(95deg, #8b5cf6, #6366f1, #06b6d4);
  color: #ffffff;
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  box-shadow:
    0 6px 0 #312e81,
    0 16px 30px -8px rgba(99, 102, 241, 0.55);
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}

.btn-3d:active {
  transform: translateY(4px);
  box-shadow:
    0 2px 0 #312e81,
    0 8px 16px -6px rgba(99, 102, 241, 0.45);
}

.status {
  margin-top: 16px;
  padding: 11px 14px;
  border-radius: 12px;
  background: rgba(139, 92, 246, 0.18);
  border: 1px solid rgba(167, 139, 250, 0.4);
  color: #ede9fe;
  font-size: 12.5px;
  transform: translateZ(18px);
}

.hidden { display: none; }

@media (max-width: 520px) {
  .iso { display: none; }
  .tilt-card { padding: 30px 22px; }
  h1 { font-size: 25px; }
}`;

const js = `const card = document.getElementById('tiltCard');
const glare = document.getElementById('glare');

function handleTilt(e) {
  const rect = card.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  const rotateY = (x - 0.5) * 16;
  const rotateX = (0.5 - y) * 16;
  card.style.transform = \`rotateX(\${rotateX.toFixed(2)}deg) rotateY(\${rotateY.toFixed(2)}deg)\`;
  glare.style.opacity = '1';
  glare.style.background = \`radial-gradient(circle at \${x * 100}% \${y * 100}%, rgba(255,255,255,0.2), transparent 58%)\`;
}

card.addEventListener('mousemove', handleTilt);
card.addEventListener('mouseleave', () => {
  card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  glare.style.opacity = '0';
});

const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');
const emailErr = document.getElementById('emailErr');
const pwErr = document.getElementById('pwErr');
const togglePw = document.getElementById('togglePw');
const status = document.getElementById('status');

function show(text) {
  status.textContent = text;
  status.classList.remove('hidden');
}

togglePw.addEventListener('click', () => {
  const isPw = password.type === 'password';
  password.type = isPw ? 'text' : 'password';
  togglePw.textContent = isPw ? 'Hide' : 'Show';
  togglePw.setAttribute('aria-label', isPw ? 'Hide password' : 'Show password');
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  show('Demo mode: password recovery is visual only.');
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  emailErr.textContent = '';
  pwErr.textContent = '';
  status.classList.add('hidden');

  let ok = true;
  if (email.value.trim().length < 3) {
    emailErr.textContent = 'Enter a valid email or username.';
    ok = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'Minimum 6 characters required.';
    ok = false;
  }
  if (!ok) return;
  show('Demo spatial login verified — zero data sent.');
  form.reset();
});`;

export const threeDTemplate = {
  id: '3d',
  number: 15,
  name: 'Voxel Depth',
  categoryId: '3d',
  description: 'Interactive mouse-tracking CSS 3D perspective card with layered floating parallax badge, dynamic glare, and isometric cubes.',
  palette: ['#2E1065', '#8B5CF6', '#06B6D4'],
  previewBackdrop: 'radial-gradient(circle at 30% 20%, #2e1065, #0f172a)',
  featured: true,
  addedDate: '2026-12-19',
  tags: ['3D Tilt', 'Parallax', 'Isometric', 'Interactive'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Voxel Depth',
      category: '3D-inspired Login',
      description: 'Tactile 3D perspective login card responding dynamically to pointer motion with layered z-depth.',
      features: [
        'Smooth CSS preserve-3d mouse-tracking tilt physics',
        'Dynamic specular glare following cursor coordinates',
        'Floating elevated 3D badge & tactile extruded CTA button',
        'Bobbing isometric vector cubes in the backdrop',
        'Zero external 3D libraries — pure HTML/CSS/JS',
      ],
      fonts: ['Space Grotesk'],
    }),
  },
};
