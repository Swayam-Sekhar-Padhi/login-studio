import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cipher Vault — Cybersecurity Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="scanlines" aria-hidden="true"></div>

  <main class="vault">
    <div class="console-bar">
      <span class="badge-sec">TLS 1.3 · ZERO-TRUST UI</span>
      <span class="cipher-id">NODE://0x7F3A</span>
    </div>

    <div class="shield-row">
      <svg class="radar" viewBox="0 0 64 64" width="54" height="54" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="28" stroke="#22C55E" stroke-opacity="0.28" stroke-width="1.5"/>
        <circle cx="32" cy="32" r="19" stroke="#22C55E" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="4 4"/>
        <path d="M32 16l13 5v11c0 8-5.5 14-13 17-7.5-3-13-9-13-17V21l13-5z" fill="#22C55E" fill-opacity="0.14" stroke="#22C55E" stroke-width="1.8"/>
        <path d="M27 32l3.5 3.5L38 28" stroke="#22C55E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div>
        <h1>CIPHER VAULT</h1>
        <p class="prompt">$ authenticate --operator</p>
      </div>
    </div>

    <form id="loginForm" novalidate>
      <div class="field">
        <label for="operator">OPERATOR ID / EMAIL</label>
        <input id="operator" type="text" placeholder="sec-ops@vault.local" autocomplete="username" />
        <span class="err" id="opErr"></span>
      </div>

      <div class="field">
        <div class="row">
          <label for="password">PASSPHRASE</label>
          <button type="button" class="link" id="forgotBtn">[key recovery]</button>
        </div>
        <div class="pw-box">
          <input id="password" type="password" placeholder="Enter passphrase" autocomplete="current-password" />
          <button type="button" class="toggle" id="togglePw" aria-label="Show password">ECHO</button>
        </div>
        <span class="err" id="pwErr"></span>
      </div>

      <div class="strength-row" aria-hidden="true">
        <span>ENTROPY</span>
        <div class="meter"><div class="fill" id="entropyFill"></div></div>
        <span id="entropyText">0%</span>
      </div>

      <label class="chk">
        <input type="checkbox" id="remember" />
        <span>Bind ephemeral key for session</span>
      </label>

      <button type="submit" class="auth-btn">VERIFY &amp; UNLOCK</button>
    </form>

    <div id="log" class="log" role="status">STATUS: Awaiting demo credentials (local only)</div>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: #040a08;
  background-image:
    radial-gradient(circle at 50% 15%, rgba(34, 197, 94, 0.14), transparent 52%),
    linear-gradient(rgba(34, 197, 94, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(34, 197, 94, 0.04) 1px, transparent 1px);
  background-size: auto, 32px 32px, 32px 32px;
  color: #e2fce9;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  display: grid;
  place-items: center;
  padding: 24px;
  position: relative;
  overflow-x: hidden;
}

.scanlines {
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0px,
    rgba(0, 0, 0, 0) 3px,
    rgba(0, 0, 0, 0.22) 4px
  );
  pointer-events: none;
  z-index: 1;
}

.vault {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 440px;
  background: rgba(6, 17, 13, 0.94);
  border: 1px solid rgba(34, 197, 94, 0.42);
  border-radius: 10px;
  box-shadow:
    0 0 0 1px rgba(34, 197, 94, 0.1) inset,
    0 24px 64px rgba(0, 0, 0, 0.8),
    0 0 32px rgba(34, 197, 94, 0.12);
  overflow: hidden;
}

.console-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 18px;
  background: rgba(34, 197, 94, 0.08);
  border-bottom: 1px solid rgba(34, 197, 94, 0.26);
  font-size: 10.5px;
  color: #4ade80;
  letter-spacing: 0.08em;
}

.shield-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 26px 24px 18px;
}

h1 {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #f0fdf4;
}

.prompt {
  margin-top: 4px;
  font-size: 12px;
  color: #4ade80;
}

form { padding: 0 24px 20px; }

.field { margin-bottom: 16px; }

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

label {
  display: block;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #86efac;
  margin-bottom: 6px;
}

.link {
  border: none;
  background: none;
  font-family: inherit;
  font-size: 10.5px;
  color: #fbbf24;
  cursor: pointer;
  margin-bottom: 6px;
}

.pw-box { position: relative; }

input[type="text"],
input[type="password"] {
  width: 100%;
  height: 44px;
  border-radius: 6px;
  border: 1px solid rgba(34, 197, 94, 0.34);
  background: #020806;
  color: #dcfce7;
  padding: 0 12px;
  font-family: inherit;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.pw-box input { padding-right: 64px; }

input::placeholder { color: #2f5b43; }

input:focus {
  border-color: #22c55e;
  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.18);
}

.toggle {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: 1px solid rgba(34, 197, 94, 0.35);
  background: rgba(34, 197, 94, 0.1);
  color: #4ade80;
  font-family: inherit;
  font-size: 10px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
}

.err {
  display: block;
  min-height: 14px;
  margin-top: 4px;
  font-size: 11px;
  color: #fb7185;
}

.strength-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 10px;
  color: #6ee7b7;
  margin-bottom: 16px;
}

.meter {
  flex: 1;
  height: 6px;
  border-radius: 99px;
  background: rgba(34, 197, 94, 0.14);
  overflow: hidden;
}

.fill {
  height: 100%;
  width: 0%;
  background: #22c55e;
  transition: width 0.25s ease, background 0.25s ease;
}

.chk {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  color: #a7f3d0;
  margin-bottom: 18px;
  cursor: pointer;
}

.chk input { width: 15px; height: 15px; accent-color: #22c55e; }

.auth-btn {
  width: 100%;
  height: 46px;
  border: 1px solid #22c55e;
  border-radius: 6px;
  background: #22c55e;
  color: #03150b;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.14em;
  cursor: pointer;
  transition: background 0.2s, box-shadow 0.2s;
}

.auth-btn:hover {
  background: #4ade80;
  box-shadow: 0 0 22px rgba(34, 197, 94, 0.45);
}

.log {
  padding: 12px 24px;
  background: #020806;
  border-top: 1px solid rgba(34, 197, 94, 0.25);
  font-size: 11px;
  color: #4ade80;
}

@media (max-width: 440px) {
  .shield-row { padding: 20px 18px 14px; }
  form { padding: 0 18px 18px; }
  .log { padding: 12px 18px; }
}`;

const js = `const form = document.getElementById('loginForm');
const operator = document.getElementById('operator');
const password = document.getElementById('password');
const opErr = document.getElementById('opErr');
const pwErr = document.getElementById('pwErr');
const togglePw = document.getElementById('togglePw');
const entropyFill = document.getElementById('entropyFill');
const entropyText = document.getElementById('entropyText');
const logEl = document.getElementById('log');

password.addEventListener('input', () => {
  const val = password.value;
  let score = 0;
  if (val.length >= 6) score += 30;
  if (val.length >= 10) score += 20;
  if (/[A-Z]/.test(val)) score += 15;
  if (/[0-9]/.test(val)) score += 15;
  if (/[^A-Za-z0-9]/.test(val)) score += 20;
  score = Math.min(score, 100);
  entropyFill.style.width = score + '%';
  entropyFill.style.background = score < 40 ? '#f43f5e' : score < 75 ? '#fbbf24' : '#22c55e';
  entropyText.textContent = score + '%';
});

togglePw.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  togglePw.textContent = show ? 'MASK' : 'ECHO';
  togglePw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  logEl.textContent = 'NOTICE: Key recovery is visual-only in this demo.';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  opErr.textContent = '';
  pwErr.textContent = '';

  let ok = true;
  if (operator.value.trim().length < 3) {
    opErr.textContent = 'ERR: Operator ID required.';
    ok = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'ERR: Passphrase too short (min 6).';
    ok = false;
  }
  if (!ok) {
    logEl.textContent = 'STATUS: Validation failed. Check highlighted fields.';
    return;
  }
  logEl.textContent = 'STATUS: Demo handshake OK — zero credentials sent.';
  form.reset();
  entropyFill.style.width = '0%';
  entropyText.textContent = '0%';
});`;

export const cybersecurityTemplate = {
  id: 'cybersecurity',
  number: 13,
  name: 'Cipher Vault',
  categoryId: 'cybersecurity',
  description: 'Zero-trust terminal vault with subtle scanlines, shield radar SVG, live passphrase entropy meter, and phosphor green accents.',
  palette: ['#040A08', '#22C55E', '#FBBF24'],
  previewBackdrop: '#040A08',
  featured: false,
  addedDate: '2026-12-17',
  tags: ['Terminal', 'Entropy Meter', 'Zero-Trust', 'Monospace'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Cipher Vault',
      category: 'Cybersecurity Login',
      description: 'Security-themed monospace terminal login interface with a live client-side passphrase entropy meter.',
      features: [
        'Subtle CRT scanlines & precision coordinate grid',
        'Custom vector shield/radar emblem',
        'Real-time passphrase strength / entropy bar',
        'Terminal status log footer & ECHO password toggle',
        'Amber key recovery demo trigger',
      ],
      fonts: ['JetBrains Mono'],
    }),
  },
};
