import { buildReadme } from '../shared.js';

const crestSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="16" fill="#1B4332"/>
  <path d="M16 24c8-4 14-3 16 1 2-4 8-5 16-1v20c-8-4-14-3-16 1-2-4-8-5-16-1V24z" fill="#F7F3EA" stroke="#D9A441" stroke-width="2.2" stroke-linejoin="round"/>
  <line x1="32" y1="25" x2="32" y2="45" stroke="#1B4332" stroke-width="2"/>
</svg>`;

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Scholaris — Education Portal Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="campus">
    <section class="card">
      <div class="sidebar">
        <img src="assets/crest.svg" alt="Scholaris Crest" class="crest" />
        <p class="uni">SCHOLARIS<br/><span>UNIVERSITY PORTAL</span></p>
        <div class="term-box">
          <small>ACADEMIC TERM</small>
          <strong>Spring 2027</strong>
        </div>
        <p class="motto">“Curiosity structured into lasting knowledge.”</p>
      </div>

      <div class="form-area">
        <h1>Student &amp; Faculty Sign In</h1>
        <p class="lead">Access your courses, lecture notes, and library resources.</p>

        <div class="role-tabs" role="tablist" aria-label="Portal role">
          <button type="button" class="tab active" data-role="Student">Student</button>
          <button type="button" class="tab" data-role="Faculty">Faculty</button>
        </div>

        <form id="loginForm" novalidate>
          <div class="field">
            <label for="campusId" id="idLabel">Student Email or ID</label>
            <input id="campusId" type="text" placeholder="s2027.maya@scholaris.edu" autocomplete="username" />
            <span class="err" id="idErr"></span>
          </div>

          <div class="field">
            <div class="row">
              <label for="password">Password</label>
              <button type="button" class="link" id="forgotBtn">Forgot password?</button>
            </div>
            <div class="pw-box">
              <input id="password" type="password" placeholder="Enter campus password" autocomplete="current-password" />
              <button type="button" class="eye" id="togglePw" aria-label="Show password">Show</button>
            </div>
            <span class="err" id="pwErr"></span>
          </div>

          <label class="chk">
            <input type="checkbox" id="remember" />
            <span>Remember me on this library device</span>
          </label>

          <button type="submit" class="btn-green">Enter Campus Portal</button>
        </form>

        <div id="status" class="status hidden" role="status"></div>
      </div>
    </section>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `:root {
  --forest: #1b4332;
  --forest-2: #2d6a4f;
  --parchment: #f7f3ea;
  --gold: #d9a441;
  --ink: #1e2923;
  --muted: #5a6a60;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: var(--parchment);
  background-image:
    linear-gradient(rgba(27, 67, 50, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(27, 67, 50, 0.05) 1px, transparent 1px);
  background-size: 28px 28px;
  font-family: 'Source Sans 3', system-ui, sans-serif;
  color: var(--ink);
  display: grid;
  place-items: center;
  padding: 24px;
}

.campus { width: 100%; max-width: 820px; }

.card {
  display: grid;
  grid-template-columns: 280px 1fr;
  background: #ffffff;
  border-radius: 22px;
  border: 1px solid #dfd7c6;
  overflow: hidden;
  box-shadow: 0 24px 56px -20px rgba(27, 67, 50, 0.2);
}

.sidebar {
  background: var(--forest);
  color: #f7f3ea;
  padding: 34px 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
}

.crest { width: 58px; height: 58px; }

.uni {
  font-family: 'Libre Baskerville', Georgia, serif;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.3;
}

.uni span {
  font-family: 'Source Sans 3', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: #b7e4c7;
}

.term-box {
  padding: 12px 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  border-left: 3px solid var(--gold);
}

.term-box small {
  display: block;
  font-size: 10px;
  letter-spacing: 0.14em;
  color: #d8f3dc;
}

.term-box strong { font-size: 16px; }

.motto {
  font-family: 'Libre Baskerville', Georgia, serif;
  font-size: 12.5px;
  line-height: 1.6;
  color: #d8f3dc;
}

.form-area { padding: 38px 36px; }

h1 {
  font-family: 'Libre Baskerville', Georgia, serif;
  font-size: 22px;
  color: var(--forest);
}

.lead {
  margin-top: 6px;
  font-size: 15px;
  color: var(--muted);
  margin-bottom: 20px;
}

.role-tabs {
  display: inline-flex;
  background: #f1ede4;
  padding: 4px;
  border-radius: 10px;
  margin-bottom: 22px;
}

.tab {
  border: none;
  background: transparent;
  padding: 7px 18px;
  border-radius: 7px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  color: var(--muted);
  cursor: pointer;
  transition: all 0.18s;
}

.tab.active {
  background: #ffffff;
  color: var(--forest);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}

.field { margin-bottom: 16px; }

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 6px;
}

.link {
  border: none;
  background: none;
  font: inherit;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--forest-2);
  cursor: pointer;
  margin-bottom: 6px;
}

.pw-box { position: relative; }

input[type="text"],
input[type="password"] {
  width: 100%;
  height: 46px;
  border-radius: 10px;
  border: 1.5px solid #cbd5ce;
  background: #fbfaf7;
  padding: 0 14px;
  font-family: inherit;
  font-size: 15px;
  color: var(--ink);
  outline: none;
  transition: border-color 0.2s, background 0.2s;
}

.pw-box input { padding-right: 60px; }

input:focus {
  background: #ffffff;
  border-color: var(--forest);
}

.eye {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: none;
  color: var(--forest-2);
  font: inherit;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
}

.err {
  display: block;
  min-height: 15px;
  margin-top: 4px;
  font-size: 12.5px;
  color: #b91c1c;
}

.chk {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--muted);
  margin: 2px 0 22px;
  cursor: pointer;
}

.chk input { width: 16px; height: 16px; accent-color: var(--forest); }

.btn-green {
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 10px;
  background: var(--forest);
  color: #ffffff;
  font-family: inherit;
  font-size: 15.5px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-green:hover { background: var(--forest-2); }

.status {
  margin-top: 16px;
  padding: 11px 14px;
  border-radius: 10px;
  background: #e9f5ee;
  border: 1px solid #b7e4c7;
  color: #1b4332;
  font-size: 13.5px;
  font-weight: 600;
}

.hidden { display: none; }

@media (max-width: 720px) {
  .card { grid-template-columns: 1fr; }
  .sidebar { padding: 24px 22px; flex-direction: row; align-items: center; flex-wrap: wrap; }
  .motto, .term-box { display: none; }
  .form-area { padding: 28px 22px; }
}`;

const js = `const tabs = document.querySelectorAll('.tab');
const idLabel = document.getElementById('idLabel');
const campusId = document.getElementById('campusId');
let activeRole = 'Student';

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    activeRole = tab.dataset.role;
    idLabel.textContent = activeRole + ' Email or ID';
    campusId.placeholder = activeRole === 'Student' ? 's2027.maya@scholaris.edu' : 'prof.lin@scholaris.edu';
  });
});

const form = document.getElementById('loginForm');
const password = document.getElementById('password');
const idErr = document.getElementById('idErr');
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
  show('Demo only — contact IT helpdesk reset is visual.');
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  idErr.textContent = '';
  pwErr.textContent = '';
  status.classList.add('hidden');

  let ok = true;
  if (campusId.value.trim().length < 4) {
    idErr.textContent = 'Enter your campus email or ID.';
    ok = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'Password must be at least 6 characters.';
    ok = false;
  }
  if (!ok) return;
  show(activeRole + ' portal demo validation succeeded.');
  form.reset();
});`;

export const educationTemplate = {
  id: 'education',
  number: 14,
  name: 'Scholaris Campus',
  categoryId: 'education',
  description: 'Academic forest-green and parchment portal featuring a custom open-book crest, notebook grid, and Student/Faculty toggle.',
  palette: ['#1B4332', '#F7F3EA', '#D9A441'],
  previewBackdrop: '#F7F3EA',
  featured: false,
  addedDate: '2026-12-18',
  tags: ['Academic', 'Role Switch', 'Parchment', 'Accessible'],
  files: {
    html,
    css,
    js,
    assets: { 'crest.svg': crestSvg },
    readme: buildReadme({
      name: 'Scholaris Campus',
      category: 'Education Login',
      description: 'Warm, approachable university & LMS sign-in portal with interactive Student/Faculty switcher.',
      features: [
        'Custom vector open-book crest in assets/crest.svg',
        'Interactive Student / Faculty role toggle tabs',
        'Subtle graph-notebook grid parchment background',
        'Accessibility-first Source Sans 3 readability',
        'Academic term badge & local demo validation',
      ],
      fonts: ['Libre Baskerville', 'Source Sans 3'],
      hasAssets: true,
    }),
  },
};
