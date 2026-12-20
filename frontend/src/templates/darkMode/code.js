import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Obsidian — Dark Mode Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="grid-bg" aria-hidden="true"></div>
  <div class="spotlight" aria-hidden="true"></div>

  <main class="shell">
    <div class="card">
      <div class="top-row">
        <div class="mark">
          <span class="cube"></span>
          <span>OBSIDIAN</span>
        </div>
        <kbd class="kbd">⌘ K</kbd>
      </div>

      <h1>Log in</h1>
      <p class="desc">Access your developer environment and deployment pipelines.</p>

      <form id="loginForm" novalidate>
        <div class="field">
          <label for="email">Email address</label>
          <input id="email" type="email" placeholder="dev@obsidian.sh" autocomplete="email" />
          <span class="err" id="emailErr"></span>
        </div>

        <div class="field">
          <div class="row-top">
            <label for="password">Password</label>
            <button type="button" class="link" id="forgotBtn">Reset password</button>
          </div>
          <div class="pw-wrap">
            <input id="password" type="password" placeholder="••••••••••••" autocomplete="current-password" />
            <button type="button" class="pw-btn" id="togglePw" aria-label="Show password">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
          <span class="err" id="pwErr"></span>
        </div>

        <label class="remember">
          <input type="checkbox" id="remember" />
          <span>Trust this browser session</span>
        </label>

        <button type="submit" class="btn-submit">
          <span>Continue</span>
          <span class="arrow">↵</span>
        </button>
      </form>

      <div class="divider"><span>SSO</span></div>

      <div class="sso-row">
        <button type="button" class="sso" data-provider="GitHub">GitHub</button>
        <button type="button" class="sso" data-provider="GitLab">GitLab</button>
      </div>

      <div id="status" class="status hidden" role="status"></div>
    </div>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `:root {
  --bg: #080a0d;
  --surface: #111419;
  --surface-2: #0b0e12;
  --border: #22272f;
  --ink: #f3f4f6;
  --muted: #8b949e;
  --accent: #10b981;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
  font-family: 'Inter', system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: 24px;
  position: relative;
  overflow-x: hidden;
}

.grid-bg {
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse at center, black 35%, transparent 80%);
  pointer-events: none;
}

.spotlight {
  position: fixed;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.14), transparent 62%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -62%);
  pointer-events: none;
}

.shell { width: 100%; max-width: 400px; position: relative; z-index: 2; }

.card {
  background: linear-gradient(180deg, rgba(20, 24, 31, 0.96), rgba(14, 17, 22, 0.98));
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 32px;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.06) inset,
    0 32px 64px -20px rgba(0, 0, 0, 0.85);
}

.top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 26px;
}

.mark {
  display: flex;
  align-items: center;
  gap: 9px;
  font-family: 'Geist Mono', monospace;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
  color: var(--ink);
}

.cube {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  background: var(--accent);
  box-shadow: 0 0 14px rgba(16, 185, 129, 0.7);
}

.kbd {
  font-family: 'Geist Mono', monospace;
  font-size: 10.5px;
  color: var(--muted);
  border: 1px solid var(--border);
  background: var(--surface-2);
  padding: 3px 7px;
  border-radius: 6px;
}

h1 {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.desc {
  margin-top: 6px;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--muted);
  margin-bottom: 24px;
}

.field { margin-bottom: 16px; }

.row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

label {
  display: block;
  font-size: 12.5px;
  font-weight: 500;
  color: #cbd5e1;
  margin-bottom: 6px;
}

.link {
  border: none;
  background: none;
  font: inherit;
  font-size: 12px;
  color: var(--accent);
  cursor: pointer;
  margin-bottom: 6px;
}

.link:hover { text-decoration: underline; }

.pw-wrap { position: relative; }

input[type="email"],
input[type="password"],
input[type="text"] {
  width: 100%;
  height: 44px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  padding: 0 12px;
  font-family: inherit;
  font-size: 14px;
  color: var(--ink);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.pw-wrap input { padding-right: 42px; }

input::placeholder { color: #4b5563; }

input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.16);
}

.pw-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--muted);
  cursor: pointer;
  padding: 5px;
  display: flex;
}

.pw-btn:hover { color: var(--ink); }

.err {
  display: block;
  min-height: 15px;
  margin-top: 4px;
  font-size: 11.5px;
  color: #fb7185;
}

.remember {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--muted);
  margin: 2px 0 20px;
  cursor: pointer;
}

.remember input {
  width: 15px;
  height: 15px;
  accent-color: var(--accent);
}

.btn-submit {
  width: 100%;
  height: 46px;
  border: none;
  border-radius: 10px;
  background: #f9fafb;
  color: #09090b;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 18px;
  cursor: pointer;
  transition: background 0.18s, transform 0.14s;
}

.btn-submit:hover { background: #10b981; color: #052e1c; }
.btn-submit:active { transform: scale(0.99); }

.arrow { font-family: 'Geist Mono', monospace; font-size: 13px; }

.divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 22px 0 14px;
  font-family: 'Geist Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.14em;
  color: #525866;
}

.divider::before, .divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

.sso-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

.sso {
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--ink);
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
}

.sso:hover { border-color: #3f4754; background: #161b22; }

.status {
  margin-top: 16px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid rgba(16, 185, 129, 0.3);
  background: rgba(16, 185, 129, 0.08);
  color: #6ee7b7;
  font-family: 'Geist Mono', monospace;
  font-size: 11.5px;
}

.hidden { display: none; }

@media (max-width: 440px) {
  .card { padding: 26px 20px; }
}`;

const js = `const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');
const emailErr = document.getElementById('emailErr');
const pwErr = document.getElementById('pwErr');
const togglePw = document.getElementById('togglePw');
const status = document.getElementById('status');

function showStatus(text) {
  status.textContent = '> ' + text;
  status.classList.remove('hidden');
}

togglePw.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  togglePw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  togglePw.style.color = show ? '#10b981' : '';
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  showStatus('Demo mode: password reset is visual only.');
});

document.querySelectorAll('.sso').forEach((btn) => {
  btn.addEventListener('click', () => {
    showStatus('Preview: ' + btn.dataset.provider + ' SSO triggered.');
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  emailErr.textContent = '';
  pwErr.textContent = '';
  status.classList.add('hidden');

  let ok = true;
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())) {
    emailErr.textContent = 'Invalid email format.';
    ok = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'Use at least 6 characters.';
    ok = false;
  }
  if (!ok) return;
  showStatus('OK: demo session validated locally.');
  form.reset();
});`;

export const darkModeTemplate = {
  id: 'dark-mode',
  number: 6,
  name: 'Obsidian',
  categoryId: 'dark-mode',
  description: 'Deep developer-grade dark interface with masked architectural grid, emerald glow, and crisp monochrome buttons.',
  palette: ['#080A0D', '#10B981', '#F3F4F6'],
  previewBackdrop: '#080A0D',
  featured: true,
  addedDate: '2026-12-09',
  tags: ['Developer', 'Grid', 'Emerald', 'Keycaps'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Obsidian',
      category: 'Dark Mode Login',
      description: 'Ultra-crisp dark mode login screen designed for developer tools and cloud consoles.',
      features: [
        'Radial-masked architectural grid backdrop',
        'Subtle emerald spotlight aura & focus rings',
        'High-contrast inverted hover CTA with return arrow',
        'Monospace keycap badge & SSO buttons',
        'Built-in password visibility toggle & local validation',
      ],
      fonts: ['Inter', 'Geist Mono'],
    }),
  },
};
