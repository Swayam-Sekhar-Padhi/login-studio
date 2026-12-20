import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pulse — Modern SaaS Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="ambient" aria-hidden="true"></div>
  <main class="shell">
    <div class="card">
      <div class="header">
        <div class="logo">
          <svg viewBox="0 0 28 28" width="24" height="24" fill="none">
            <rect width="28" height="28" rx="8" fill="#4F46E5"/>
            <path d="M7 15h4l2-5 3 9 2-4h3" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span>Pulse</span>
        </div>
        <span class="status-pill"><span class="live-dot"></span>All systems normal</span>
      </div>

      <div class="title-block">
        <h1>Sign in to Pulse</h1>
        <p>Welcome back. Pick up right where your team left off.</p>
      </div>

      <div class="oauth-grid">
        <button type="button" class="oauth-btn" data-provider="Google">
          <svg viewBox="0 0 24 24" width="16" height="16"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.5 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"/></svg>
          Google
        </button>
        <button type="button" class="oauth-btn" data-provider="GitHub">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
          GitHub
        </button>
      </div>

      <div class="separator"><span>or continue with email</span></div>

      <form id="loginForm" novalidate>
        <div class="group">
          <label for="email">Work email</label>
          <input id="email" type="email" placeholder="alex@company.com" autocomplete="email" />
          <p class="err" id="emailErr"></p>
        </div>

        <div class="group">
          <div class="row-between">
            <label for="password">Password</label>
            <button type="button" class="forgot" id="forgotBtn">Forgot password?</button>
          </div>
          <div class="pw-box">
            <input id="password" type="password" placeholder="••••••••" autocomplete="current-password" />
            <button type="button" class="eye-btn" id="togglePw" aria-label="Show password">Show</button>
          </div>
          <p class="err" id="pwErr"></p>
        </div>

        <label class="remember">
          <input type="checkbox" id="remember" />
          <span>Remember this device for 14 days</span>
        </label>

        <button type="submit" class="btn-primary">Sign in</button>
      </form>

      <div id="notice" class="notice hidden" role="status"></div>
    </div>

    <p class="subnote">UI demonstration only — inputs are validated locally in your browser.</p>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `:root {
  --bg: #f4f5fb;
  --surface: #ffffff;
  --ink: #0f172a;
  --muted: #64748b;
  --border: #e2e8f0;
  --accent: #4f46e5;
  --accent-hover: #4338ca;
  --ring: rgba(79, 70, 229, 0.16);
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: 24px;
  position: relative;
  overflow-x: hidden;
}

.ambient {
  position: fixed;
  inset: 0;
  background:
    radial-gradient(600px circle at 20% 15%, rgba(99, 102, 241, 0.14), transparent 55%),
    radial-gradient(520px circle at 85% 80%, rgba(14, 165, 233, 0.12), transparent 55%);
  pointer-events: none;
}

.shell {
  width: 100%;
  max-width: 440px;
  position: relative;
  z-index: 1;
}

.card {
  background: var(--surface);
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 24px;
  padding: 36px;
  box-shadow:
    0 1px 2px rgba(15, 23, 42, 0.04),
    0 24px 60px -20px rgba(79, 70, 229, 0.18);
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 28px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  color: #047857;
  background: #ecfdf5;
  border: 1px solid #d1fae5;
  padding: 4px 10px;
  border-radius: 999px;
}

.live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.2);
}

.title-block h1 {
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.title-block p {
  margin-top: 6px;
  font-size: 14px;
  color: var(--muted);
}

.oauth-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 24px;
}

.oauth-btn {
  height: 44px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: #fff;
  color: var(--ink);
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, transform 0.15s;
}

.oauth-btn:hover { background: #f8fafc; border-color: #cbd5e1; }
.oauth-btn:active { transform: scale(0.98); }

.separator {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 22px 0;
  font-size: 12px;
  font-weight: 500;
  color: #94a3b8;
}

.separator::before, .separator::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

.group { margin-bottom: 16px; }

.row-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #334155;
  margin-bottom: 6px;
}

.forgot {
  border: none;
  background: none;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--accent);
  cursor: pointer;
  margin-bottom: 6px;
}

.forgot:hover { text-decoration: underline; }

.pw-box { position: relative; }

input[type="email"],
input[type="password"],
input[type="text"] {
  width: 100%;
  height: 46px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: #f8fafc;
  padding: 0 14px;
  font-family: inherit;
  font-size: 14px;
  color: var(--ink);
  outline: none;
  transition: all 0.2s ease;
}

.pw-box input { padding-right: 62px; }

input:focus {
  background: #fff;
  border-color: var(--accent);
  box-shadow: 0 0 0 4px var(--ring);
}

.eye-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: #eef2ff;
  color: var(--accent);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 8px;
  cursor: pointer;
}

.eye-btn:hover { background: #e0e7ff; }

.err {
  min-height: 16px;
  margin-top: 5px;
  font-size: 12px;
  color: #e11d48;
  font-weight: 500;
}

.remember {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
  margin: 2px 0 20px;
  cursor: pointer;
}

.remember input {
  width: 16px;
  height: 16px;
  accent-color: var(--accent);
  cursor: pointer;
}

.btn-primary {
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 12px;
  background: var(--accent);
  color: #fff;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 20px -6px rgba(79, 70, 229, 0.5);
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
}

.btn-primary:hover {
  background: var(--accent-hover);
  box-shadow: 0 12px 24px -6px rgba(79, 70, 229, 0.6);
}

.btn-primary:active { transform: scale(0.99); }

.notice {
  margin-top: 16px;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 500;
  background: #eef2ff;
  color: #3730a3;
  border: 1px solid #c7d2fe;
}

.notice.ok {
  background: #ecfdf5;
  color: #065f46;
  border-color: #a7f3d0;
}

.hidden { display: none; }

.subnote {
  margin-top: 18px;
  text-align: center;
  font-size: 12px;
  color: #94a3b8;
}

@media (max-width: 480px) {
  .card { padding: 26px 22px; border-radius: 20px; }
  .status-pill { display: none; }
}`;

const js = `const form = document.getElementById('loginForm');
const emailEl = document.getElementById('email');
const pwEl = document.getElementById('password');
const emailErr = document.getElementById('emailErr');
const pwErr = document.getElementById('pwErr');
const togglePw = document.getElementById('togglePw');
const notice = document.getElementById('notice');

function notify(msg, ok = false) {
  notice.textContent = msg;
  notice.classList.remove('hidden', 'ok');
  if (ok) notice.classList.add('ok');
}

togglePw.addEventListener('click', () => {
  const hidden = pwEl.type === 'password';
  pwEl.type = hidden ? 'text' : 'password';
  togglePw.textContent = hidden ? 'Hide' : 'Show';
  togglePw.setAttribute('aria-label', hidden ? 'Hide password' : 'Show password');
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  notify('Forgot password is a visual demo action in this template.');
});

document.querySelectorAll('.oauth-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    notify(btn.dataset.provider + ' sign-in is a visual preview button.');
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  emailErr.textContent = '';
  pwErr.textContent = '';
  notice.classList.add('hidden');

  let ok = true;
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(emailEl.value.trim())) {
    emailErr.textContent = 'Enter a valid work email address.';
    ok = false;
  }
  if (pwEl.value.length < 6) {
    pwErr.textContent = 'Minimum 6 characters required.';
    ok = false;
  }
  if (!ok) return;

  notify('Signed in (demo) — no credentials were sent to a server.', true);
  form.reset();
});`;

export const modernTemplate = {
  id: 'modern',
  number: 2,
  name: 'Pulse',
  categoryId: 'modern',
  description: 'Contemporary SaaS card with ambient radial aura, live status pill, OAuth grid, and refined indigo focus rings.',
  palette: ['#F4F5FB', '#4F46E5', '#0F172A'],
  previewBackdrop: 'linear-gradient(135deg, #EEF2FF, #F4F5FB)',
  featured: true,
  addedDate: '2026-12-03',
  tags: ['SaaS', 'OAuth', 'Status Badge', 'Rounded'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Pulse',
      category: 'Modern Login',
      description: 'Clean contemporary SaaS sign-in card with balanced shadows, status badge, and OAuth options.',
      features: [
        'Soft ambient radial glow backdrop',
        'Live system status badge pill',
        'Side-by-side Google & GitHub visual buttons',
        'Crisp Show/Hide password pill button',
        'Client-side validation with accessible error states',
      ],
      fonts: ['Plus Jakarta Sans'],
    }),
  },
};
