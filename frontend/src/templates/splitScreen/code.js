import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Studio Split — Split Screen Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="split">
    <aside class="showcase">
      <div class="showcase-top">
        <span class="brand-mark">STUDIO SPLIT</span>
        <span class="edition">VOL. 09</span>
      </div>

      <div class="art-block" aria-hidden="true">
        <div class="ring r1"></div>
        <div class="ring r2"></div>
        <div class="slab"></div>
      </div>

      <div class="quote-box">
        <p class="quote" id="quoteText">“Good interfaces disappear and leave only clarity behind.”</p>
        <p class="author" id="quoteAuthor">— Editorial Product Team</p>
        <div class="dots" role="tablist" aria-label="Quotes">
          <button class="q-dot active" data-index="0" aria-label="Quote 1"></button>
          <button class="q-dot" data-index="1" aria-label="Quote 2"></button>
          <button class="q-dot" data-index="2" aria-label="Quote 3"></button>
        </div>
      </div>
    </aside>

    <section class="form-pane">
      <div class="form-inner">
        <p class="eyebrow">MEMBER SIGN IN</p>
        <h1>Return to your studio</h1>
        <p class="desc">Enter your email and password to pick up your current projects.</p>

        <form id="loginForm" novalidate>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" type="email" placeholder="jordan@studiosplit.com" autocomplete="email" />
            <span class="err" id="emailErr"></span>
          </div>

          <div class="field">
            <div class="label-row">
              <label for="password">Password</label>
              <button type="button" class="link" id="forgotBtn">Forgot password?</button>
            </div>
            <div class="pw-wrap">
              <input id="password" type="password" placeholder="Enter your password" autocomplete="current-password" />
              <button type="button" class="pw-eye" id="togglePw" aria-label="Show password">Show</button>
            </div>
            <span class="err" id="pwErr"></span>
          </div>

          <label class="chk">
            <input type="checkbox" id="remember" />
            <span>Remember me for 30 days</span>
          </label>

          <button type="submit" class="btn-dark">Sign in</button>

          <button type="button" class="btn-outline" id="googleBtn">
            Continue with Google
          </button>
        </form>

        <div id="status" class="status hidden" role="status"></div>
      </div>
    </section>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  font-family: 'Inter', system-ui, sans-serif;
  background: #ffffff;
  color: #0f172a;
}

.split {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.08fr 1fr;
}

.showcase {
  background: #0f172a;
  color: #f8fafc;
  padding: 40px 44px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.showcase-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: rgba(248, 250, 252, 0.72);
  z-index: 2;
}

.art-block {
  position: relative;
  height: 260px;
  display: grid;
  place-items: center;
}

.ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(96, 165, 250, 0.35);
}

.r1 { width: 250px; height: 250px; }
.r2 { width: 170px; height: 170px; border-color: rgba(255, 255, 255, 0.25); }

.slab {
  width: 112px;
  height: 148px;
  border-radius: 18px;
  background: linear-gradient(155deg, #3b82f6, #1d4ed8 55%, #0f172a);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.55);
  transform: rotate(-10deg);
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.quote-box { position: relative; z-index: 2; max-width: 440px; }

.quote {
  font-family: 'Playfair Display', Georgia, serif;
  font-style: italic;
  font-size: clamp(20px, 2.2vw, 26px);
  line-height: 1.4;
  transition: opacity 0.25s ease;
}

.author {
  margin-top: 14px;
  font-size: 13px;
  color: #94a3b8;
}

.dots { display: flex; gap: 8px; margin-top: 20px; }

.q-dot {
  width: 22px;
  height: 4px;
  border-radius: 99px;
  border: none;
  background: rgba(255, 255, 255, 0.24);
  cursor: pointer;
  transition: all 0.2s;
}

.q-dot.active { width: 38px; background: #60a5fa; }

.form-pane {
  display: grid;
  place-items: center;
  padding: 40px 28px;
  background: #ffffff;
}

.form-inner { width: 100%; max-width: 390px; }

.eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #2563eb;
  margin-bottom: 10px;
}

h1 {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.025em;
}

.desc {
  margin-top: 8px;
  font-size: 14px;
  line-height: 1.5;
  color: #64748b;
  margin-bottom: 28px;
}

.field { margin-bottom: 16px; }

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #334155;
  margin-bottom: 6px;
}

.link {
  border: none;
  background: none;
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  color: #2563eb;
  cursor: pointer;
  margin-bottom: 6px;
}

.pw-wrap { position: relative; }

input[type="email"],
input[type="password"],
input[type="text"] {
  width: 100%;
  height: 46px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  padding: 0 14px;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.pw-wrap input { padding-right: 60px; }

input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
}

.pw-eye {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: none;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  color: #2563eb;
  cursor: pointer;
}

.err {
  display: block;
  min-height: 15px;
  margin-top: 4px;
  font-size: 11.5px;
  color: #dc2626;
}

.chk {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #475569;
  margin: 2px 0 22px;
  cursor: pointer;
}

.chk input { width: 16px; height: 16px; accent-color: #2563eb; }

.btn-dark {
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 10px;
  background: #0f172a;
  color: #fff;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-dark:hover { background: #1e293b; }

.btn-outline {
  margin-top: 12px;
  width: 100%;
  height: 46px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: #fff;
  color: #0f172a;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-outline:hover { background: #f8fafc; }

.status {
  margin-top: 16px;
  padding: 11px 14px;
  border-radius: 10px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1e40af;
  font-size: 12.5px;
  font-weight: 500;
}

.hidden { display: none; }

@media (max-width: 820px) {
  .split { grid-template-columns: 1fr; }
  .showcase { padding: 28px 24px; }
  .art-block { display: none; }
  .quote-box { margin-top: 22px; }
}`;

const js = `const quotes = [
  { text: '“Good interfaces disappear and leave only clarity behind.”', author: '— Editorial Product Team' },
  { text: '“Every pixel earns its place when hierarchy comes first.”', author: '— Design Systems Lead' },
  { text: '“Thoughtful contrast transforms routine sign-ins into calm rituals.”', author: '— Creative Direction' }
];

const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const dots = document.querySelectorAll('.q-dot');

function selectQuote(idx) {
  const q = quotes[idx];
  quoteText.style.opacity = '0';
  setTimeout(() => {
    quoteText.textContent = q.text;
    quoteAuthor.textContent = q.author;
    quoteText.style.opacity = '1';
  }, 160);
  dots.forEach((d, i) => d.classList.toggle('active', i === idx));
}

dots.forEach((d) => {
  d.addEventListener('click', () => selectQuote(Number(d.dataset.index)));
});

const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');
const emailErr = document.getElementById('emailErr');
const pwErr = document.getElementById('pwErr');
const togglePw = document.getElementById('togglePw');
const status = document.getElementById('status');

function showMsg(msg) {
  status.textContent = msg;
  status.classList.remove('hidden');
}

togglePw.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  togglePw.textContent = show ? 'Hide' : 'Show';
  togglePw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  showMsg('Demo only — password reset is visual in this layout.');
});

document.getElementById('googleBtn').addEventListener('click', () => {
  showMsg('Demo only — Google sign-in button is visual.');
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
  showMsg('Validated! Demo split-screen login complete.');
  form.reset();
});`;

export const splitScreenTemplate = {
  id: 'split-screen',
  number: 9,
  name: 'Studio Split',
  categoryId: 'split-screen',
  description: 'True 50/50 asymmetric layout pairing a dark editorial quote showcase with a bright, crisp member sign-in pane.',
  palette: ['#0F172A', '#3B82F6', '#FFFFFF'],
  previewBackdrop: 'linear-gradient(90deg, #0F172A 52%, #FFFFFF 52%)',
  featured: true,
  addedDate: '2026-12-13',
  tags: ['Dual Column', 'Editorial', 'Interactive Quotes', 'Classic'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Studio Split',
      category: 'Split Screen Login',
      description: 'Asymmetric dual-column split-screen login design with interactive editorial quote switcher.',
      features: [
        'Balanced 50/50 desktop split collapsing gracefully on mobile',
        'Interactive quote carousel dots on the showcase panel',
        'Playfair Display editorial serif quote pairing',
        'Clean light form pane with blue focus indicators',
        'Working validation, password toggle & Google demo button',
      ],
      fonts: ['Inter', 'Playfair Display'],
    }),
  },
};
