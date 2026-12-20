import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Prism Frost — Glassmorphism Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="orb orb-1" aria-hidden="true"></div>
  <div class="orb orb-2" aria-hidden="true"></div>
  <div class="orb orb-3" aria-hidden="true"></div>
  <div class="grain" aria-hidden="true"></div>

  <main class="glass-card" role="main">
    <div class="sheen" aria-hidden="true"></div>
    <div class="card-head">
      <div class="gem">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 9 12 22 22 9 12 2"/><polyline points="2 9 22 9"/><path d="M12 2 8 9l4 13 4-13-4-7"/></svg>
      </div>
      <div>
        <h1>Prism Frost</h1>
        <p>Sign in through the glass</p>
      </div>
    </div>

    <form id="loginForm" novalidate>
      <div class="float-field">
        <input id="email" type="email" placeholder=" " autocomplete="email" required />
        <label for="email">Email or username</label>
        <span class="hint-err" id="emailErr"></span>
      </div>

      <div class="float-field">
        <input id="password" type="password" placeholder=" " autocomplete="current-password" required />
        <label for="password">Password</label>
        <button type="button" class="pw-toggle" id="togglePw" aria-label="Show password">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
        <span class="hint-err" id="pwErr"></span>
      </div>

      <div class="options">
        <label class="chk">
          <input type="checkbox" id="remember" />
          <span>Remember me</span>
        </label>
        <button type="button" class="forgot" id="forgotBtn">Forgot password?</button>
      </div>

      <button type="submit" class="glass-btn">Enter Workspace</button>

      <div class="social-line">
        <button type="button" class="icon-social" data-name="Google" aria-label="Continue with Google">G</button>
        <button type="button" class="icon-social" data-name="Apple" aria-label="Continue with Apple"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/></svg></button>
        <button type="button" class="icon-social" data-name="X" aria-label="Continue with X">𝕏</button>
      </div>
    </form>

    <div id="toast" class="toast hidden" role="status"></div>
  </main>

  <script src="script.js"></script>
</body>
</html>`;

const css = `* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  background: #0d102b;
  color: #ffffff;
  display: grid;
  place-items: center;
  padding: 24px;
  overflow: hidden;
  position: relative;
}

.orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.85;
  pointer-events: none;
  animation: drift 14s ease-in-out infinite alternate;
}

.orb-1 {
  width: 460px;
  height: 460px;
  background: radial-gradient(circle, #ff4ecd, #7c3aed);
  top: -120px;
  left: -80px;
}

.orb-2 {
  width: 420px;
  height: 420px;
  background: radial-gradient(circle, #38bdf8, #4f46e5);
  bottom: -140px;
  right: -60px;
  animation-delay: -5s;
}

.orb-3 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, #fb923c, #ec4899);
  top: 52%;
  left: 58%;
  opacity: 0.65;
  animation-delay: -9s;
}

@keyframes drift {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(36px, -28px) scale(1.08); }
}

.grain {
  position: fixed;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 0);
  background-size: 24px 24px;
  pointer-events: none;
}

.glass-card {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 410px;
  padding: 38px 34px 32px;
  border-radius: 28px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.06));
  backdrop-filter: blur(26px) saturate(160%);
  -webkit-backdrop-filter: blur(26px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow:
    0 24px 64px rgba(3, 6, 23, 0.48),
    inset 0 1px 0 rgba(255, 255, 255, 0.45);
  overflow: hidden;
}

.sheen {
  position: absolute;
  top: 0;
  left: -40%;
  width: 180%;
  height: 120px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.22), transparent);
  transform: rotate(-4deg);
  pointer-events: none;
}

.card-head {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 30px;
}

.gem {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.35);
  display: grid;
  place-items: center;
  color: #fff;
}

h1 {
  font-size: 25px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.card-head p {
  font-size: 13.5px;
  color: rgba(255, 255, 255, 0.72);
  margin-top: 2px;
}

.float-field {
  position: relative;
  margin-bottom: 20px;
}

.float-field input {
  width: 100%;
  height: 52px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(255, 255, 255, 0.09);
  padding: 18px 46px 6px 16px;
  font-family: inherit;
  font-size: 14.5px;
  color: #fff;
  outline: none;
  transition: border-color 0.2s, background 0.2s;
}

.float-field input:focus {
  border-color: rgba(255, 255, 255, 0.65);
  background: rgba(255, 255, 255, 0.14);
}

.float-field label {
  position: absolute;
  left: 16px;
  top: 16px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.68);
  pointer-events: none;
  transition: all 0.18s ease;
}

.float-field input:focus + label,
.float-field input:not(:placeholder-shown) + label {
  top: 7px;
  font-size: 10.5px;
  color: rgba(255, 255, 255, 0.88);
  letter-spacing: 0.04em;
}

.pw-toggle {
  position: absolute;
  right: 12px;
  top: 15px;
  border: none;
  background: none;
  color: rgba(255, 255, 255, 0.72);
  cursor: pointer;
  padding: 2px;
}

.pw-toggle:hover { color: #fff; }

.hint-err {
  display: block;
  min-height: 14px;
  margin-top: 5px;
  font-size: 11.5px;
  color: #fecdd3;
}

.options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
  margin: 4px 0 22px;
}

.chk {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.82);
  cursor: pointer;
}

.chk input {
  width: 15px;
  height: 15px;
  accent-color: #ec4899;
}

.forgot {
  border: none;
  background: none;
  font-family: inherit;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.82);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.glass-btn {
  width: 100%;
  height: 48px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(244, 232, 255, 0.92));
  color: #1e1b4b;
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.16s, box-shadow 0.2s;
  box-shadow: 0 12px 26px -10px rgba(0, 0, 0, 0.35);
}

.glass-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 16px 32px -10px rgba(236, 72, 153, 0.45);
}

.social-line {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 22px;
}

.icon-social {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s;
}

.icon-social:hover {
  background: rgba(255, 255, 255, 0.22);
  transform: translateY(-2px);
}

.toast {
  margin-top: 18px;
  padding: 11px 14px;
  border-radius: 12px;
  font-size: 12.5px;
  background: rgba(15, 23, 42, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  text-align: center;
}

.hidden { display: none; }

@media (max-width: 440px) {
  .glass-card { padding: 30px 22px 26px; border-radius: 22px; }
}`;

const js = `const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');
const emailErr = document.getElementById('emailErr');
const pwErr = document.getElementById('pwErr');
const togglePw = document.getElementById('togglePw');
const toast = document.getElementById('toast');

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.remove('hidden');
}

togglePw.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  togglePw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  togglePw.style.opacity = show ? '1' : '0.72';
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  showToast('Password recovery is visual-only in this demo.');
});

document.querySelectorAll('.icon-social').forEach((btn) => {
  btn.addEventListener('click', () => {
    showToast(btn.dataset.name + ' button clicked (demo mode).');
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  emailErr.textContent = '';
  pwErr.textContent = '';
  toast.classList.add('hidden');

  let valid = true;
  if (email.value.trim().length < 3) {
    emailErr.textContent = 'Enter your email or username.';
    valid = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'Password requires at least 6 characters.';
    valid = false;
  }
  if (!valid) return;
  showToast('Demo login succeeded — no data leaves your browser.');
  form.reset();
});`;

export const glassmorphismTemplate = {
  id: 'glassmorphism',
  number: 3,
  name: 'Prism Frost',
  categoryId: 'glassmorphism',
  description: 'Frosted translucent glass card suspended above drifting magenta, cobalt, and amber mesh orbs with floating labels.',
  palette: ['#0D102B', '#EC4899', '#38BDF8'],
  previewBackdrop: 'linear-gradient(135deg, #2e1065, #0d102b, #831843)',
  featured: true,
  addedDate: '2026-12-05',
  tags: ['Blur', 'Frosted Glass', 'Floating Labels', 'Orbs'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Prism Frost',
      category: 'Glassmorphism Login',
      description: 'Luminous frosted-glass login interface floating over animated color mesh orbs.',
      features: [
        'True backdrop-filter frosted glass with specular sheen',
        'Smooth floating CSS label inputs',
        'Animated drifting radial light orbs',
        'Translucent social icon row & validation toast',
        'Responsive glass card tuned for desktop & mobile',
      ],
      fonts: ['Space Grotesk'],
    }),
  },
};
