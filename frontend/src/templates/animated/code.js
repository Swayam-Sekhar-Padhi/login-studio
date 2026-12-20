import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kinetic Wave — Animated Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="aurora" aria-hidden="true">
    <svg class="wave wave-1" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <path fill="rgba(6,182,212,0.28)" d="M0,192L60,170.7C120,149,240,107,360,117.3C480,128,600,192,720,197.3C840,203,960,149,1080,133.3C1200,117,1320,139,1380,149.3L1440,160L1440,320L0,320Z"/>
    </svg>
    <svg class="wave wave-2" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <path fill="rgba(99,102,241,0.32)" d="M0,256L80,234.7C160,213,320,171,480,176C640,181,800,235,960,229.3C1120,224,1280,160,1360,128L1440,96L1440,320L0,320Z"/>
    </svg>
  </div>

  <div class="particles" aria-hidden="true">
    <span></span><span></span><span></span><span></span><span></span><span></span>
  </div>

  <main class="card">
    <div class="anim-1 badge">
      <span class="pulse-ring"></span>
      KINETIC STUDIO
    </div>
    <h1 class="anim-2">Motion meets access.</h1>
    <p class="anim-2 sub">Smoothly choreographed login experience with live SVG waves.</p>

    <form id="loginForm" novalidate>
      <div class="anim-3 field">
        <input id="email" type="email" placeholder=" " autocomplete="email" />
        <label for="email">Email address</label>
        <span class="bar"></span>
        <span class="err" id="emailErr"></span>
      </div>

      <div class="anim-3 field">
        <input id="password" type="password" placeholder=" " autocomplete="current-password" />
        <label for="password">Password</label>
        <span class="bar"></span>
        <button type="button" class="toggle" id="togglePw" aria-label="Show password">Show</button>
        <span class="err" id="pwErr"></span>
      </div>

      <div class="anim-4 meta-row">
        <label class="chk">
          <input type="checkbox" id="remember" />
          <span>Remember me</span>
        </label>
        <button type="button" class="link" id="forgotBtn">Forgot password?</button>
      </div>

      <button type="submit" class="anim-4 shimmer-btn" id="submitBtn">
        <span>Sign in</span>
        <span class="shine" aria-hidden="true"></span>
      </button>
    </form>

    <div id="status" class="status hidden" role="status"></div>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: radial-gradient(circle at top, #0c2340, #050b16 65%);
  color: #f8fafc;
  font-family: 'Outfit', system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: 24px;
  overflow: hidden;
  position: relative;
}

.aurora {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.wave {
  position: absolute;
  bottom: 0;
  left: -10%;
  width: 120%;
  height: 240px;
}

.wave-1 { animation: waveDrift 10s ease-in-out infinite alternate; }
.wave-2 { animation: waveDrift 13s ease-in-out infinite alternate-reverse; opacity: 0.9; }

@keyframes waveDrift {
  0% { transform: translateX(-4%) translateY(8px); }
  100% { transform: translateX(4%) translateY(-10px); }
}

.particles span {
  position: fixed;
  border-radius: 50%;
  background: rgba(103, 232, 249, 0.45);
  filter: blur(1px);
  animation: floatUp 10s linear infinite;
  pointer-events: none;
}

.particles span:nth-child(1) { width: 6px; height: 6px; left: 12%; bottom: -10px; animation-duration: 9s; }
.particles span:nth-child(2) { width: 10px; height: 10px; left: 28%; bottom: -20px; animation-duration: 12s; animation-delay: -3s; }
.particles span:nth-child(3) { width: 5px; height: 5px; left: 48%; bottom: -15px; animation-duration: 8s; animation-delay: -5s; }
.particles span:nth-child(4) { width: 8px; height: 8px; left: 68%; bottom: -20px; animation-duration: 11s; animation-delay: -2s; }
.particles span:nth-child(5) { width: 6px; height: 6px; left: 82%; bottom: -10px; animation-duration: 10s; animation-delay: -6s; }
.particles span:nth-child(6) { width: 9px; height: 9px; left: 92%; bottom: -15px; animation-duration: 13s; animation-delay: -4s; }

@keyframes floatUp {
  0% { transform: translateY(0) scale(0.8); opacity: 0; }
  15% { opacity: 0.85; }
  85% { opacity: 0.65; }
  100% { transform: translateY(-105vh) scale(1.2); opacity: 0; }
}

.card {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 410px;
  padding: 36px 32px;
  border-radius: 26px;
  background: rgba(15, 23, 42, 0.72);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(103, 232, 249, 0.22);
  box-shadow: 0 32px 72px -18px rgba(0, 0, 0, 0.7);
}

.anim-1, .anim-2, .anim-3, .anim-4 {
  opacity: 0;
  transform: translateY(16px);
  animation: enterUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.anim-1 { animation-delay: 0.05s; }
.anim-2 { animation-delay: 0.14s; }
.anim-3 { animation-delay: 0.22s; }
.anim-4 { animation-delay: 0.3s; }

@keyframes enterUp {
  to { opacity: 1; transform: translateY(0); }
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #67e8f9;
  margin-bottom: 14px;
}

.pulse-ring {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22d3ee;
  animation: pulse 1.8s ease-out infinite;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(34, 211, 238, 0.65); }
  100% { box-shadow: 0 0 0 10px rgba(34, 211, 238, 0); }
}

h1 {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.025em;
}

.sub {
  margin-top: 6px;
  font-size: 14px;
  color: #94a3b8;
  margin-bottom: 28px;
}

.field { position: relative; margin-bottom: 22px; }

.field input {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1.5px solid rgba(148, 163, 184, 0.35);
  padding: 18px 54px 10px 0;
  color: #fff;
  font-family: inherit;
  font-size: 15px;
  outline: none;
}

.field label {
  position: absolute;
  left: 0;
  top: 16px;
  font-size: 14px;
  color: #94a3b8;
  pointer-events: none;
  transition: all 0.2s ease;
}

.field input:focus + label,
.field input:not(:placeholder-shown) + label {
  top: 0;
  font-size: 11px;
  color: #22d3ee;
  letter-spacing: 0.06em;
}

.bar {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  width: 0;
  background: linear-gradient(90deg, #06b6d4, #818cf8);
  transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.field input:focus ~ .bar { width: 100%; }

.toggle {
  position: absolute;
  right: 0;
  top: 16px;
  border: none;
  background: none;
  color: #67e8f9;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.err {
  display: block;
  min-height: 14px;
  margin-top: 5px;
  font-size: 11.5px;
  color: #fda4af;
}

.meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 4px 0 24px;
  font-size: 13px;
}

.chk {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #cbd5e1;
  cursor: pointer;
}

.chk input { width: 15px; height: 15px; accent-color: #06b6d4; }

.link {
  border: none;
  background: none;
  color: #67e8f9;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.shimmer-btn {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(90deg, #06b6d4, #6366f1);
  color: #fff;
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.16s ease, box-shadow 0.2s;
  box-shadow: 0 14px 28px -10px rgba(6, 182, 212, 0.55);
}

.shimmer-btn:hover { transform: translateY(-2px); }

.shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 60%;
  height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  animation: sweep 3.2s infinite;
}

@keyframes sweep {
  0%, 55% { left: -80%; }
  100% { left: 140%; }
}

.status {
  margin-top: 16px;
  padding: 11px 14px;
  border-radius: 12px;
  background: rgba(6, 182, 212, 0.14);
  border: 1px solid rgba(103, 232, 249, 0.35);
  color: #a5f3fc;
  font-size: 12.5px;
  text-align: center;
}

.hidden { display: none; }

@media (max-width: 440px) {
  .card { padding: 28px 22px; }
  h1 { font-size: 24px; }
}`;

const js = `const form = document.getElementById('loginForm');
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
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())) {
    emailErr.textContent = 'Enter a valid email address.';
    ok = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'Minimum 6 characters required.';
    ok = false;
  }
  if (!ok) return;
  show('Demo login validated — enjoy the motion!');
  form.reset();
});`;

export const animatedTemplate = {
  id: 'animated',
  number: 8,
  name: 'Kinetic Wave',
  categoryId: 'animated',
  description: 'Choreographed entrance animations, drifting SVG aurora waves, rising particles, and an animated shimmer button.',
  palette: ['#050B16', '#06B6D4', '#6366F1'],
  previewBackdrop: 'linear-gradient(160deg, #0c2340, #050b16)',
  featured: true,
  addedDate: '2026-12-12',
  tags: ['Aurora', 'SVG Waves', 'Particles', 'Shimmer'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Kinetic Wave',
      category: 'Animated Login',
      description: 'Motion-forward login page featuring animated SVG waves, floating particles, and staggered entrance reveals.',
      features: [
        'Layered drifting SVG aurora waves',
        'Pure CSS floating ambient particles',
        'Staggered card content entrance choreography',
        'Expanding gradient underline focus bars',
        'Periodic light-sweep shimmer submit button',
      ],
      fonts: ['Outfit'],
    }),
  },
};
