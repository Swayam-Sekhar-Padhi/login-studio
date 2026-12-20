import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tactile Soft — Neumorphism Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="neu-card">
    <div class="crest" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
    </div>

    <h1>Tactile Soft</h1>
    <p class="subtitle">Quietly sculpted sign-in experience</p>

    <form id="loginForm" novalidate>
      <div class="field">
        <label for="username">Email or username</label>
        <div class="inset-wrap">
          <svg class="lead-ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <input id="username" type="text" placeholder="maya.patel" autocomplete="username" />
        </div>
        <span class="err" id="userErr"></span>
      </div>

      <div class="field">
        <label for="password">Password</label>
        <div class="inset-wrap">
          <svg class="lead-ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <input id="password" type="password" placeholder="Enter password" autocomplete="current-password" />
          <button type="button" class="toggle-btn" id="togglePw" aria-label="Show password">Show</button>
        </div>
        <span class="err" id="pwErr"></span>
      </div>

      <div class="row">
        <label class="switch-label">
          <input type="checkbox" id="remember" />
          <span class="switch-track"><span class="switch-thumb"></span></span>
          <span>Remember me</span>
        </label>
        <button type="button" class="forgot" id="forgotBtn">Forgot?</button>
      </div>

      <button type="submit" class="neu-submit">Sign In</button>
    </form>

    <div class="soft-socials">
      <button type="button" class="neu-icon" data-provider="Google" aria-label="Google">G</button>
      <button type="button" class="neu-icon" data-provider="Apple" aria-label="Apple"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/></svg></button>
      <button type="button" class="neu-icon" data-provider="Passkey" aria-label="Passkey"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></button>
    </div>

    <div id="status" class="status hidden" role="status"></div>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `:root {
  --surface: #e4e9f2;
  --light: #ffffff;
  --dark: #bec7d6;
  --ink: #334155;
  --muted: #6e7b8e;
  --accent: #5268e8;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: var(--surface);
  color: var(--ink);
  font-family: 'Nunito', system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: 24px;
}

.neu-card {
  width: 100%;
  max-width: 400px;
  background: var(--surface);
  border-radius: 32px;
  padding: 40px 32px 34px;
  box-shadow:
    14px 14px 28px var(--dark),
    -14px -14px 28px var(--light);
  text-align: center;
}

.crest {
  width: 72px;
  height: 72px;
  margin: 0 auto 18px;
  border-radius: 50%;
  background: var(--surface);
  color: var(--accent);
  display: grid;
  place-items: center;
  box-shadow:
    8px 8px 16px var(--dark),
    -8px -8px 16px var(--light);
}

h1 {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.subtitle {
  margin-top: 4px;
  font-size: 13.5px;
  color: var(--muted);
  margin-bottom: 28px;
}

form { text-align: left; }

.field { margin-bottom: 18px; }

.field label {
  display: block;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--muted);
  margin-bottom: 8px;
  padding-left: 6px;
}

.inset-wrap {
  position: relative;
  display: flex;
  align-items: center;
  border-radius: 16px;
  background: var(--surface);
  box-shadow:
    inset 5px 5px 10px var(--dark),
    inset -5px -5px 10px var(--light);
}

.lead-ico {
  margin-left: 16px;
  color: var(--muted);
  flex-shrink: 0;
}

.inset-wrap input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  padding: 15px 14px;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--ink);
}

.inset-wrap input::placeholder { color: #9aa5b6; font-weight: 500; }

.toggle-btn {
  margin-right: 12px;
  border: none;
  background: var(--surface);
  color: var(--accent);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 800;
  padding: 6px 10px;
  border-radius: 10px;
  cursor: pointer;
  box-shadow:
    3px 3px 6px var(--dark),
    -3px -3px 6px var(--light);
}

.toggle-btn:active {
  box-shadow:
    inset 2px 2px 5px var(--dark),
    inset -2px -2px 5px var(--light);
}

.err {
  display: block;
  min-height: 15px;
  margin-top: 5px;
  padding-left: 8px;
  font-size: 11.5px;
  font-weight: 700;
  color: #c93b4b;
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 4px 2px 24px;
}

.switch-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 700;
  color: var(--muted);
  cursor: pointer;
}

.switch-label input { display: none; }

.switch-track {
  width: 42px;
  height: 22px;
  border-radius: 999px;
  background: var(--surface);
  box-shadow:
    inset 3px 3px 6px var(--dark),
    inset -3px -3px 6px var(--light);
  position: relative;
  transition: background 0.2s;
}

.switch-thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffffff;
  position: absolute;
  top: 3px;
  left: 3px;
  box-shadow: 2px 2px 4px rgba(100, 116, 139, 0.35);
  transition: transform 0.2s ease, background 0.2s ease;
}

.switch-label input:checked + .switch-track .switch-thumb {
  transform: translateX(20px);
  background: var(--accent);
}

.forgot {
  border: none;
  background: none;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  color: var(--accent);
  cursor: pointer;
}

.neu-submit {
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 16px;
  background: var(--accent);
  color: #ffffff;
  font-family: inherit;
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.02em;
  cursor: pointer;
  box-shadow:
    6px 6px 14px var(--dark),
    -6px -6px 14px var(--light);
  transition: transform 0.14s, filter 0.2s;
}

.neu-submit:hover { filter: brightness(1.06); }
.neu-submit:active { transform: scale(0.98); }

.soft-socials {
  display: flex;
  justify-content: center;
  gap: 18px;
  margin-top: 24px;
}

.neu-icon {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: none;
  background: var(--surface);
  color: var(--ink);
  font-family: inherit;
  font-size: 16px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow:
    5px 5px 10px var(--dark),
    -5px -5px 10px var(--light);
  transition: color 0.15s;
}

.neu-icon:hover { color: var(--accent); }
.neu-icon:active {
  box-shadow:
    inset 3px 3px 7px var(--dark),
    inset -3px -3px 7px var(--light);
}

.status {
  margin-top: 18px;
  padding: 11px 14px;
  border-radius: 14px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--accent);
  box-shadow:
    inset 3px 3px 7px var(--dark),
    inset -3px -3px 7px var(--light);
}

.hidden { display: none; }

@media (max-width: 420px) {
  .neu-card { padding: 32px 22px; border-radius: 26px; }
}`;

const js = `const form = document.getElementById('loginForm');
const userInput = document.getElementById('username');
const pwInput = document.getElementById('password');
const userErr = document.getElementById('userErr');
const pwErr = document.getElementById('pwErr');
const togglePw = document.getElementById('togglePw');
const status = document.getElementById('status');

function setStatus(msg) {
  status.textContent = msg;
  status.classList.remove('hidden');
}

togglePw.addEventListener('click', () => {
  const show = pwInput.type === 'password';
  pwInput.type = show ? 'text' : 'password';
  togglePw.textContent = show ? 'Hide' : 'Show';
  togglePw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  setStatus('Demo mode: password reset is visual only.');
});

document.querySelectorAll('.neu-icon').forEach((btn) => {
  btn.addEventListener('click', () => {
    setStatus(btn.dataset.provider + ' sign-in preview triggered.');
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  userErr.textContent = '';
  pwErr.textContent = '';
  status.classList.add('hidden');

  let ok = true;
  if (userInput.value.trim().length < 3) {
    userErr.textContent = 'Enter at least 3 characters.';
    ok = false;
  }
  if (pwInput.value.length < 6) {
    pwErr.textContent = 'Password must be 6+ characters.';
    ok = false;
  }
  if (!ok) return;
  setStatus('All set! Local demo validation passed.');
  form.reset();
});`;

export const neumorphismTemplate = {
  id: 'neumorphism',
  number: 4,
  name: 'Tactile Soft',
  categoryId: 'neumorphism',
  description: 'Soft extruded porcelain surface using dual light/shadow depth, inset inputs, and a physical sliding toggle switch.',
  palette: ['#E4E9F2', '#5268E8', '#BEC7D6'],
  previewBackdrop: '#E4E9F2',
  featured: false,
  addedDate: '2026-12-06',
  tags: ['Soft UI', 'Extruded', 'Toggle Switch', 'Tactile'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Tactile Soft',
      category: 'Neumorphism Login',
      description: 'Tactile soft-UI login card with carved inset input wells and raised tactile buttons.',
      features: [
        'Balanced dual-shadow neumorphic elevation',
        'Embossed circular padlock crest',
        'Custom sliding toggle switch for Remember Me',
        'Pressed active states on icon buttons',
        'Zero external image dependencies',
      ],
      fonts: ['Nunito'],
    }),
  },
};
