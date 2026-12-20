import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Meridian — Enterprise Business Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="layout">
    <header class="header">
      <div class="brand">
        <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
          <rect width="32" height="32" rx="6" fill="#0F2744"/>
          <path d="M8 22V10l8 6 8-6v12" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/>
        </svg>
        <div>
          <strong>Meridian</strong>
          <span>ENTERPRISE SUITE</span>
        </div>
      </div>
      <div class="trust-badges">
        <span>SOC 2 Type II</span>
        <span>ISO 27001</span>
      </div>
    </header>

    <main class="main">
      <section class="panel">
        <div class="panel-head">
          <h1>Corporate Sign In</h1>
          <p>Authenticate with your organization credentials to continue.</p>
        </div>

        <form id="loginForm" novalidate>
          <div class="field">
            <label for="email">Corporate Email</label>
            <input id="email" type="email" placeholder="name@meridian-corp.com" autocomplete="email" />
            <span class="err" id="emailErr"></span>
          </div>

          <div class="field">
            <div class="row">
              <label for="password">Password</label>
              <button type="button" class="link" id="forgotBtn">Reset via IT</button>
            </div>
            <div class="pw-box">
              <input id="password" type="password" placeholder="Enter directory password" autocomplete="current-password" />
              <button type="button" class="pw-btn" id="togglePw" aria-label="Show password">Show</button>
            </div>
            <span class="err" id="pwErr"></span>
          </div>

          <label class="chk">
            <input type="checkbox" id="remember" />
            <span>Keep corporate session active (8 hours)</span>
          </label>

          <button type="submit" class="btn-primary">Sign In Securely</button>

          <div class="divider"><span>OR USE SINGLE SIGN-ON</span></div>

          <button type="button" class="btn-sso" id="ssoBtn">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Sign in with SAML / Okta SSO
          </button>
        </form>

        <div id="status" class="status hidden" role="status"></div>
      </section>
    </main>

    <footer class="footer">
      <span>Encrypted session demonstration · No real authentication backend</span>
      <span>Meridian Enterprise UI</span>
    </footer>
  </div>
  <script src="script.js"></script>
</body>
</html>`;

const css = `:root {
  --navy: #0f2744;
  --navy-hover: #17365d;
  --bg: #f1f5f9;
  --surface: #ffffff;
  --line: #d6dde6;
  --ink: #0f172a;
  --muted: #526071;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: var(--bg);
  background-image:
    linear-gradient(180deg, #0f2744 0%, #0f2744 210px, #f1f5f9 210px, #f1f5f9 100%);
  font-family: 'IBM Plex Sans', system-ui, sans-serif;
  color: var(--ink);
}

.layout {
  min-height: 100vh;
  max-width: 1120px;
  margin: 0 auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  color: #ffffff;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand strong { display: block; font-size: 17px; letter-spacing: -0.01em; }
.brand span {
  display: block;
  font-size: 10px;
  letter-spacing: 0.14em;
  color: #93b4d8;
}

.trust-badges { display: flex; gap: 8px; }

.trust-badges span {
  font-size: 11px;
  font-weight: 600;
  color: #dbeafe;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.08);
  padding: 5px 10px;
  border-radius: 6px;
}

.main {
  display: grid;
  place-items: center;
  padding: 36px 0;
}

.panel {
  width: 100%;
  max-width: 460px;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 38px 36px;
  box-shadow: 0 20px 50px -20px rgba(15, 39, 68, 0.22);
}

.panel-head {
  padding-bottom: 20px;
  margin-bottom: 24px;
  border-bottom: 1px solid #e6ebf1;
}

h1 {
  font-size: 24px;
  font-weight: 700;
  color: var(--navy);
}

.panel-head p {
  margin-top: 6px;
  font-size: 13.5px;
  color: var(--muted);
}

.field { margin-bottom: 18px; }

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

label {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 6px;
}

.link {
  border: none;
  background: none;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  color: #1d4ed8;
  cursor: pointer;
  margin-bottom: 6px;
}

.pw-box { position: relative; }

input[type="email"],
input[type="password"],
input[type="text"] {
  width: 100%;
  height: 44px;
  border-radius: 8px;
  border: 1px solid #b8c4d4;
  background: #ffffff;
  padding: 0 13px;
  font-family: inherit;
  font-size: 14px;
  color: var(--ink);
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.pw-box input { padding-right: 60px; }

input:focus {
  border-color: var(--navy);
  box-shadow: 0 0 0 3px rgba(15, 39, 68, 0.12);
}

.pw-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: #edf2f7;
  color: var(--navy);
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  padding: 4px 9px;
  border-radius: 5px;
  cursor: pointer;
}

.err {
  display: block;
  min-height: 15px;
  margin-top: 4px;
  font-size: 11.5px;
  color: #b91c1c;
}

.chk {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--muted);
  margin: 2px 0 22px;
  cursor: pointer;
}

.chk input { width: 16px; height: 16px; accent-color: var(--navy); }

.btn-primary {
  width: 100%;
  height: 46px;
  border: none;
  border-radius: 8px;
  background: var(--navy);
  color: #ffffff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary:hover { background: var(--navy-hover); }

.divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 20px 0 14px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #64748b;
}

.divider::before, .divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #e2e8f0;
}

.btn-sso {
  width: 100%;
  height: 44px;
  border-radius: 8px;
  border: 1px solid #b8c4d4;
  background: #f8fafc;
  color: var(--navy);
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-sso:hover { background: #eef2f6; }

.status {
  margin-top: 16px;
  padding: 11px 13px;
  border-radius: 8px;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #166534;
  font-size: 12.5px;
  font-weight: 500;
}

.hidden { display: none; }

.footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  color: var(--muted);
  border-top: 1px solid var(--line);
  padding-top: 16px;
}

@media (max-width: 600px) {
  .trust-badges { display: none; }
  .panel { padding: 28px 22px; }
  .footer { flex-direction: column; }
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
  const showPw = password.type === 'password';
  password.type = showPw ? 'text' : 'password';
  togglePw.textContent = showPw ? 'Hide' : 'Show';
  togglePw.setAttribute('aria-label', showPw ? 'Hide password' : 'Show password');
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  show('Demo notice: IT directory password reset is visual only.');
});

document.getElementById('ssoBtn').addEventListener('click', () => {
  show('Demo notice: SAML / Okta SSO is a visual enterprise option.');
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  emailErr.textContent = '';
  pwErr.textContent = '';
  status.classList.add('hidden');

  let ok = true;
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())) {
    emailErr.textContent = 'Enter a valid corporate email address.';
    ok = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'Directory password requires 6+ characters.';
    ok = false;
  }
  if (!ok) return;
  show('Corporate demo session validated locally (no data sent).');
  form.reset();
});`;

export const businessTemplate = {
  id: 'business',
  number: 10,
  name: 'Meridian Enterprise',
  categoryId: 'business',
  description: 'Executive navy header horizon, structured corporate form card, SOC 2 / ISO visual pills, and SAML SSO button.',
  palette: ['#0F2744', '#F1F5F9', '#1D4ED8'],
  previewBackdrop: 'linear-gradient(180deg, #0F2744 35%, #F1F5F9 35%)',
  featured: false,
  addedDate: '2026-12-14',
  tags: ['Corporate', 'Enterprise', 'SSO', 'Navy'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Meridian Enterprise',
      category: 'Professional Business Login',
      description: 'Trust-focused corporate portal login screen tailored for B2B and enterprise software.',
      features: [
        'Navy corporate header band with compliance badges',
        'Structured IBM Plex Sans enterprise hierarchy',
        'Visual SAML / Okta Single Sign-On option',
        'Session policy checkbox & IT reset demo action',
        'Clean responsive footer & accessible form validation',
      ],
      fonts: ['IBM Plex Sans'],
    }),
  },
};
