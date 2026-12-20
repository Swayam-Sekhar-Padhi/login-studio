import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Alabaster — Minimalist Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="page">
    <header class="topbar">
      <div class="brand">
        <span class="dot" aria-hidden="true"></span>
        <span>ALABASTER</span>
      </div>
      <span class="meta">SIGN IN · 01</span>
    </header>

    <section class="panel" aria-labelledby="heading">
      <p class="eyebrow">PRIVATE ACCESS</p>
      <h1 id="heading">Welcome <em>back</em>.</h1>
      <p class="lead">Enter your credentials to continue to your quiet workspace.</p>

      <form id="loginForm" novalidate>
        <div class="field">
          <label for="email">EMAIL ADDRESS</label>
          <input id="email" name="email" type="email" placeholder="name@studio.com" autocomplete="email" required />
          <span class="error" id="emailError"></span>
        </div>

        <div class="field">
          <div class="label-row">
            <label for="password">PASSWORD</label>
            <button type="button" class="link-btn" id="forgotBtn">Forgot password?</button>
          </div>
          <div class="input-wrap">
            <input id="password" name="password" type="password" placeholder="Enter your password" autocomplete="current-password" required minlength="6" />
            <button type="button" class="toggle-pw" id="togglePw" aria-label="Show password">
              <svg class="icon-eye" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
              <svg class="icon-eye-off hidden" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-6.5 0-10-8-10-8a18.45 18.45 0 0 1 5.06-5.94"/><line x1="2" y1="2" x2="22" y2="22"/></svg>
            </button>
          </div>
          <span class="error" id="passwordError"></span>
        </div>

        <label class="checkbox-row">
          <input type="checkbox" id="remember" />
          <span class="box" aria-hidden="true"></span>
          <span>Keep me signed in for 30 days</span>
        </label>

        <button type="submit" class="submit-btn" id="submitBtn">
          <span>Continue</span>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>

        <div class="divider"><span>OR</span></div>

        <div class="social-row">
          <button type="button" class="social-btn" data-provider="Google">Google</button>
          <button type="button" class="social-btn" data-provider="Apple">Apple ID</button>
        </div>
      </form>

      <div id="statusMsg" class="status hidden" role="status"></div>
    </section>

    <footer class="footer">
      <span>Protected visual demonstration</span>
      <span>No credentials transmitted</span>
    </footer>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `:root {
  --bg: #ffffff;
  --ink: #111110;
  --muted: #6e6e68;
  --line: #e4e3de;
  --focus: #111110;
  --danger: #b42318;
  --success-bg: #f3f7f4;
  --success-ink: #165b33;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  display: flex;
  justify-content: center;
}

.page {
  width: 100%;
  max-width: 1040px;
  min-height: 100vh;
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--line);
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'DM Mono', monospace;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.16em;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ink);
}

.meta {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.panel {
  width: 100%;
  max-width: 400px;
  margin: 28px auto;
}

.eyebrow {
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 0.16em;
  color: var(--muted);
  margin-bottom: 14px;
}

h1 {
  font-family: 'Instrument Serif', Georgia, serif;
  font-size: clamp(44px, 6vw, 56px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.02em;
}

h1 em { font-style: italic; }

.lead {
  margin-top: 14px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--muted);
  margin-bottom: 36px;
}

.field { margin-bottom: 24px; }

.label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

label {
  display: block;
  font-family: 'DM Mono', monospace;
  font-size: 10.5px;
  letter-spacing: 0.14em;
  color: var(--muted);
  margin-bottom: 8px;
}

.link-btn {
  background: none;
  border: none;
  font: inherit;
  font-size: 11.5px;
  color: var(--muted);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
  margin-bottom: 8px;
}

.link-btn:hover { color: var(--ink); }

.input-wrap { position: relative; }

input[type="email"],
input[type="password"],
input[type="text"] {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--line);
  padding: 12px 36px 12px 0;
  font-size: 15px;
  color: var(--ink);
  outline: none;
  border-radius: 0;
  transition: border-color 0.2s ease;
}

input::placeholder { color: #b5b4ae; }

input:focus { border-bottom-color: var(--focus); }

.toggle-pw {
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--muted);
  cursor: pointer;
  padding: 6px;
  display: flex;
}

.toggle-pw:hover { color: var(--ink); }

.error {
  display: block;
  min-height: 16px;
  margin-top: 6px;
  font-size: 11.5px;
  color: var(--danger);
}

.checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: 'Inter', sans-serif;
  font-size: 13px;
  letter-spacing: 0;
  color: var(--muted);
  cursor: pointer;
  user-select: none;
  margin: 4px 0 28px;
}

.checkbox-row input { display: none; }

.box {
  width: 15px;
  height: 15px;
  border: 1px solid #b5b4ae;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
}

.checkbox-row input:checked + .box {
  background: var(--ink);
  border-color: var(--ink);
}

.checkbox-row input:checked + .box::after {
  content: '';
  width: 8px;
  height: 4px;
  border-left: 1.5px solid #fff;
  border-bottom: 1.5px solid #fff;
  transform: rotate(-45deg) translateY(-1px);
}

.submit-btn {
  width: 100%;
  height: 50px;
  background: var(--ink);
  color: #ffffff;
  border: 1px solid var(--ink);
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: 0.04em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.15s ease;
}

.submit-btn:hover { background: #262624; }
.submit-btn:active { transform: scale(0.99); }

.divider {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 26px 0 18px;
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--muted);
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--line);
}

.social-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.social-btn {
  height: 42px;
  background: transparent;
  border: 1px solid var(--line);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.social-btn:hover {
  border-color: var(--ink);
  background: #fafaf8;
}

.status {
  margin-top: 20px;
  padding: 12px 14px;
  border: 1px solid var(--line);
  font-size: 12.5px;
  line-height: 1.5;
  background: var(--success-bg);
  color: var(--success-ink);
}

.status.info { background: #f7f7f4; color: var(--ink); }
.hidden { display: none !important; }

.footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
  font-family: 'DM Mono', monospace;
  font-size: 10.5px;
  letter-spacing: 0.08em;
  color: var(--muted);
}

@media (max-width: 520px) {
  .page { padding: 20px 18px; }
  .panel { margin: 36px auto; }
  .footer { flex-direction: column; }
}`;

const js = `const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const togglePw = document.getElementById('togglePw');
const statusMsg = document.getElementById('statusMsg');
const forgotBtn = document.getElementById('forgotBtn');

function showStatus(text, isInfo = false) {
  statusMsg.textContent = text;
  statusMsg.classList.remove('hidden', 'info');
  if (isInfo) statusMsg.classList.add('info');
}

togglePw.addEventListener('click', () => {
  const isPw = passwordInput.type === 'password';
  passwordInput.type = isPw ? 'text' : 'password';
  togglePw.setAttribute('aria-label', isPw ? 'Hide password' : 'Show password');
  togglePw.querySelector('.icon-eye').classList.toggle('hidden', isPw);
  togglePw.querySelector('.icon-eye-off').classList.toggle('hidden', !isPw);
});

forgotBtn.addEventListener('click', () => {
  showStatus('Demo only — password reset instructions are disabled in this UI showcase.', true);
});

document.querySelectorAll('.social-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    showStatus('Demo only — ' + btn.dataset.provider + ' SSO is visual in this template.', true);
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  emailError.textContent = '';
  passwordError.textContent = '';
  statusMsg.classList.add('hidden');

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  let valid = true;

  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
    emailError.textContent = 'Please enter a valid email address.';
    valid = false;
  }
  if (password.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    valid = false;
  }

  if (!valid) return;
  showStatus('Validated successfully — demo sign-in complete (no credentials sent).');
  form.reset();
});`;

export const minimalistTemplate = {
  id: 'minimalist',
  number: 1,
  name: 'Alabaster',
  categoryId: 'minimalist',
  description: 'Editorial Swiss minimalism with hairline underline inputs, serif typography, and deliberate calm whitespace.',
  palette: ['#FFFFFF', '#111110', '#E4E3DE'],
  previewBackdrop: '#FFFFFF',
  featured: true,
  addedDate: '2026-12-01',
  tags: ['Editorial', 'Serif', 'Clean', 'Underline Inputs'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Alabaster',
      category: 'Minimalist Login',
      description: 'Editorial Swiss minimalist sign-in page with underline inputs and refined typography.',
      features: [
        'Hairline Swiss-editorial layout with balanced top/bottom rules',
        'Instrument Serif + DM Mono typographic hierarchy',
        'Accessible show/hide password toggle',
        'Custom minimal checkbox & inline demo validation',
        'Visual social sign-in buttons (Google & Apple ID)',
      ],
      fonts: ['Instrument Serif', 'Inter', 'DM Mono'],
    }),
  },
};
