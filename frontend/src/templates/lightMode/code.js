import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Daylight Paper — Light Mode Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="canvas">
    <div class="card">
      <div class="arch-banner">
        <svg viewBox="0 0 120 48" width="90" height="36" fill="none" aria-hidden="true">
          <circle cx="60" cy="36" r="22" fill="#FDE68A"/>
          <path d="M12 42c16-14 32-14 48 0 16-14 32-14 48 0" stroke="#B45309" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="60" cy="14" r="3" fill="#B45309"/>
        </svg>
        <p class="banner-tag">DAYLIGHT JOURNAL</p>
      </div>

      <div class="body">
        <h1>Good to see you again.</h1>
        <p class="subtitle">Sign in to read, draft, and organize your daily notes.</p>

        <form id="loginForm" novalidate>
          <div class="field">
            <label for="email">Email address</label>
            <input id="email" type="email" placeholder="claire@daylight.co" autocomplete="email" />
            <span class="err" id="emailErr"></span>
          </div>

          <div class="field">
            <div class="row">
              <label for="password">Password</label>
              <button type="button" class="link" id="forgotBtn">Forgot password?</button>
            </div>
            <div class="pw-box">
              <input id="password" type="password" placeholder="Enter your password" autocomplete="current-password" />
              <button type="button" class="eye" id="togglePw" aria-label="Show password">Show</button>
            </div>
            <span class="err" id="pwErr"></span>
          </div>

          <label class="chk">
            <input type="checkbox" id="remember" />
            <span>Remember me on this computer</span>
          </label>

          <button type="submit" class="btn-warm">Sign in to Journal</button>
        </form>

        <div class="footer-note" id="notice" role="status">
          Calm, warm light-mode UI · Demo only
        </div>
      </div>
    </div>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `:root {
  --paper: #faf5ec;
  --card: #fffdf9;
  --ink: #2c2118;
  --muted: #786758;
  --line: #e9dfd0;
  --amber: #c2591a;
  --amber-dark: #9e430f;
  --sun: #fef3dc;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: var(--paper);
  background-image:
    radial-gradient(circle at 12% 20%, rgba(251, 191, 36, 0.16), transparent 40%),
    radial-gradient(circle at 88% 82%, rgba(217, 119, 6, 0.12), transparent 42%);
  color: var(--ink);
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: 24px;
}

.canvas { width: 100%; max-width: 440px; }

.card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 30px;
  overflow: hidden;
  box-shadow: 0 24px 56px -22px rgba(120, 72, 24, 0.18);
}

.arch-banner {
  background: var(--sun);
  border-bottom: 1px solid var(--line);
  padding: 26px 24px 20px;
  text-align: center;
}

.banner-tag {
  margin-top: 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #92400e;
}

.body { padding: 32px 34px 28px; }

h1 {
  font-family: 'Fraunces', Georgia, serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  text-align: center;
}

.subtitle {
  margin: 8px auto 26px;
  max-width: 280px;
  text-align: center;
  font-size: 14px;
  line-height: 1.5;
  color: var(--muted);
}

.field { margin-bottom: 16px; }

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

label {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: #4a3b2f;
  margin-bottom: 6px;
}

.link {
  border: none;
  background: none;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  color: var(--amber);
  cursor: pointer;
  margin-bottom: 6px;
}

.link:hover { text-decoration: underline; }

.pw-box { position: relative; }

input[type="email"],
input[type="password"],
input[type="text"] {
  width: 100%;
  height: 48px;
  border-radius: 999px;
  border: 1.5px solid var(--line);
  background: #fdf9f2;
  padding: 0 20px;
  font-family: inherit;
  font-size: 14px;
  color: var(--ink);
  outline: none;
  transition: border-color 0.2s, background 0.2s;
}

.pw-box input { padding-right: 68px; }

input:focus {
  background: #ffffff;
  border-color: var(--amber);
}

.eye {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: none;
  color: var(--amber);
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.err {
  display: block;
  min-height: 15px;
  margin-top: 5px;
  padding-left: 14px;
  font-size: 11.5px;
  color: #be123c;
  font-weight: 600;
}

.chk {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--muted);
  margin: 2px 0 22px 8px;
  cursor: pointer;
}

.chk input {
  width: 16px;
  height: 16px;
  accent-color: var(--amber);
}

.btn-warm {
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 999px;
  background: var(--amber);
  color: #fff;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 12px 24px -10px rgba(194, 89, 26, 0.5);
  transition: background 0.2s, transform 0.15s;
}

.btn-warm:hover { background: var(--amber-dark); transform: translateY(-1px); }

.footer-note {
  margin-top: 20px;
  text-align: center;
  font-size: 12px;
  color: var(--muted);
  padding: 10px 14px;
  border-radius: 14px;
  background: #faf5ec;
}

.footer-note.ok {
  background: #ecfdf5;
  color: #065f46;
  font-weight: 600;
}

@media (max-width: 440px) {
  .body { padding: 26px 22px; }
  h1 { font-size: 24px; }
}`;

const js = `const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');
const emailErr = document.getElementById('emailErr');
const pwErr = document.getElementById('pwErr');
const togglePw = document.getElementById('togglePw');
const notice = document.getElementById('notice');

togglePw.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  togglePw.textContent = show ? 'Hide' : 'Show';
  togglePw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  notice.classList.remove('ok');
  notice.textContent = 'Demo only — password reset is visual in this showcase.';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  emailErr.textContent = '';
  pwErr.textContent = '';
  notice.classList.remove('ok');

  let ok = true;
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())) {
    emailErr.textContent = 'Please enter a valid email address.';
    ok = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'Password must be at least 6 characters.';
    ok = false;
  }
  if (!ok) return;

  notice.classList.add('ok');
  notice.textContent = 'Welcome in! Demo sign-in validated locally.';
  form.reset();
});`;

export const lightModeTemplate = {
  id: 'light-mode',
  number: 7,
  name: 'Daylight Paper',
  categoryId: 'light-mode',
  description: 'Sunlit cream parchment canvas, botanical sunrise header band, pill-shaped inputs, and warm terracotta accents.',
  palette: ['#FAF5EC', '#C2591A', '#FEF3DC'],
  previewBackdrop: '#FAF5EC',
  featured: false,
  addedDate: '2026-12-10',
  tags: ['Warm', 'Paper', 'Pill Inputs', 'Friendly'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Daylight Paper',
      category: 'Light Mode Login',
      description: 'Warm daylight light-mode login screen crafted for journaling, lifestyle, and wellness apps.',
      features: [
        'Sunlit cream palette with illustrated horizon SVG',
        'Expressive Fraunces serif headline pairing',
        'Fully rounded pill input controls',
        'Working password toggle & inline feedback bar',
        'Gentle shadows tuned for high daylight readability',
      ],
      fonts: ['Fraunces', 'Plus Jakarta Sans'],
    }),
  },
};
