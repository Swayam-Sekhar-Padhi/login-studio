import { buildReadme } from '../shared.js';

const emblemSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none">
  <circle cx="40" cy="40" r="36" fill="#2563EB" stroke="#111111" stroke-width="4"/>
  <path d="M40 16l6.5 16.5L63 39l-16.5 6.5L40 62l-6.5-16.5L17 39l16.5-6.5L40 16z" fill="#FFE66D" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
</svg>`;

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Atelier Pop — Creative Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Syne:wght@700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="shape shape-circle" aria-hidden="true"></div>
  <div class="shape shape-bar" aria-hidden="true"></div>

  <main class="wrap">
    <div class="sticker">HELLO, MAKER!</div>
    <section class="brutal-card">
      <div class="card-head">
        <img src="assets/emblem.svg" alt="Atelier Pop Emblem" class="emblem" />
        <div>
          <p class="kicker">ATELIER POP</p>
          <h1>Drop back in.</h1>
        </div>
      </div>

      <form id="loginForm" novalidate>
        <div class="field">
          <label for="username">Handle or Email</label>
          <input id="username" type="text" placeholder="maya@atelier.art" autocomplete="username" />
          <span class="err" id="userErr"></span>
        </div>

        <div class="field">
          <div class="label-row">
            <label for="password">Secret Password</label>
            <button type="button" class="forgot" id="forgotBtn">Forgot?</button>
          </div>
          <div class="pw-wrap">
            <input id="password" type="password" placeholder="••••••••" autocomplete="current-password" />
            <button type="button" class="toggle-btn" id="togglePw" aria-label="Show password">SHOW</button>
          </div>
          <span class="err" id="pwErr"></span>
        </div>

        <label class="chk">
          <input type="checkbox" id="remember" />
          <span>Keep my studio unlocked</span>
        </label>

        <button type="submit" class="pop-btn">LET'S CREATE →</button>

        <div class="social-row">
          <button type="button" class="mini-pop" data-name="Behance">Behance</button>
          <button type="button" class="mini-pop" data-name="Dribbble">Dribbble</button>
        </div>
      </form>

      <div id="status" class="status hidden" role="status"></div>
    </section>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: #ffe66d;
  background-image: radial-gradient(#111111 1.4px, transparent 1.4px);
  background-size: 26px 26px;
  font-family: 'Space Grotesk', system-ui, sans-serif;
  color: #111111;
  display: grid;
  place-items: center;
  padding: 28px 20px;
  overflow-x: hidden;
  position: relative;
}

.shape {
  position: fixed;
  border: 3px solid #111;
  pointer-events: none;
}

.shape-circle {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: #ff6b9d;
  top: 40px;
  left: 48px;
  box-shadow: 6px 6px 0 #111;
}

.shape-bar {
  width: 180px;
  height: 56px;
  background: #2563eb;
  bottom: 42px;
  right: 44px;
  transform: rotate(-8deg);
  box-shadow: 6px 6px 0 #111;
}

.wrap {
  position: relative;
  width: 100%;
  max-width: 430px;
  z-index: 2;
}

.sticker {
  position: absolute;
  top: -18px;
  right: 18px;
  z-index: 4;
  background: #ff6b9d;
  color: #111;
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.1em;
  padding: 6px 12px;
  border: 3px solid #111;
  border-radius: 999px;
  transform: rotate(6deg);
  box-shadow: 3px 3px 0 #111;
}

.brutal-card {
  background: #fffdf7;
  border: 3.5px solid #111111;
  border-radius: 22px;
  padding: 34px 30px 30px;
  box-shadow: 10px 10px 0 #111111;
}

.card-head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 26px;
}

.emblem {
  width: 58px;
  height: 58px;
  flex-shrink: 0;
}

.kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #2563eb;
}

h1 {
  font-family: 'Syne', sans-serif;
  font-size: 25px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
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
  font-weight: 700;
  margin-bottom: 6px;
}

.forgot {
  border: none;
  background: none;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 700;
  color: #2563eb;
  text-decoration: underline;
  cursor: pointer;
  margin-bottom: 6px;
}

.pw-wrap { position: relative; }

input[type="text"],
input[type="password"] {
  width: 100%;
  height: 48px;
  border: 3px solid #111111;
  border-radius: 12px;
  background: #ffffff;
  padding: 0 14px;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 600;
  color: #111;
  outline: none;
  transition: transform 0.12s, box-shadow 0.12s;
}

.pw-wrap input { padding-right: 72px; }

input:focus {
  box-shadow: 4px 4px 0 #2563eb;
  transform: translate(-1px, -1px);
}

.toggle-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: 2px solid #111;
  border-radius: 8px;
  background: #ffe66d;
  color: #111;
  font-family: inherit;
  font-size: 10.5px;
  font-weight: 700;
  padding: 5px 8px;
  cursor: pointer;
}

.err {
  display: block;
  min-height: 15px;
  margin-top: 4px;
  font-size: 11.5px;
  font-weight: 700;
  color: #dc2626;
}

.chk {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  margin: 2px 0 20px;
  cursor: pointer;
}

.chk input {
  width: 18px;
  height: 18px;
  accent-color: #111;
}

.pop-btn {
  width: 100%;
  height: 52px;
  border: 3px solid #111;
  border-radius: 14px;
  background: #2563eb;
  color: #ffffff;
  font-family: 'Syne', sans-serif;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.03em;
  cursor: pointer;
  box-shadow: 5px 5px 0 #111;
  transition: transform 0.12s, box-shadow 0.12s;
}

.pop-btn:hover {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0 #111;
}

.pop-btn:active {
  transform: translate(3px, 3px);
  box-shadow: 2px 2px 0 #111;
}

.social-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 16px;
}

.mini-pop {
  height: 42px;
  border: 3px solid #111;
  border-radius: 12px;
  background: #fff;
  color: #111;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 3px 3px 0 #111;
  transition: background 0.15s;
}

.mini-pop:hover { background: #4ade80; }

.status {
  margin-top: 16px;
  padding: 11px 14px;
  border: 3px solid #111;
  border-radius: 12px;
  background: #4ade80;
  font-size: 12.5px;
  font-weight: 700;
}

.hidden { display: none; }

@media (max-width: 560px) {
  .shape { display: none; }
  .brutal-card { padding: 28px 22px; box-shadow: 7px 7px 0 #111; }
  h1 { font-size: 25px; }
}`;

const js = `const form = document.getElementById('loginForm');
const username = document.getElementById('username');
const password = document.getElementById('password');
const userErr = document.getElementById('userErr');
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
  togglePw.textContent = showPw ? 'HIDE' : 'SHOW';
  togglePw.setAttribute('aria-label', showPw ? 'Hide password' : 'Show password');
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  show('Demo mode! Password reset is visual only.');
});

document.querySelectorAll('.mini-pop').forEach((btn) => {
  btn.addEventListener('click', () => {
    show(btn.dataset.name + ' shortcut clicked (demo).');
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  userErr.textContent = '';
  pwErr.textContent = '';
  status.classList.add('hidden');

  let ok = true;
  if (username.value.trim().length < 3) {
    userErr.textContent = 'Give us at least 3 characters!';
    ok = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'Password needs 6+ characters!';
    ok = false;
  }
  if (!ok) return;
  show('BOOM! Demo sign-in validated locally.');
  form.reset();
});`;

export const creativeTemplate = {
  id: 'creative',
  number: 11,
  name: 'Atelier Pop',
  categoryId: 'creative',
  description: 'Bold neo-brutalist studio card with thick ink borders, hard offset shadows, rotated sticker badge, and vibrant butter yellow.',
  palette: ['#FFE66D', '#2563EB', '#FF6B9D'],
  previewBackdrop: '#FFE66D',
  featured: true,
  addedDate: '2026-12-15',
  tags: ['Neo-Brutalism', 'Playful', 'Stickers', 'Bold'],
  files: {
    html,
    css,
    js,
    assets: { 'emblem.svg': emblemSvg },
    readme: buildReadme({
      name: 'Atelier Pop',
      category: 'Creative Login',
      description: 'Expressive neo-brutalist login page crafted for creative portfolios, design studios, and creator tools.',
      features: [
        'Tactile thick-border neo-brutalist card with hard shadows',
        'Custom vector starburst emblem in assets/emblem.svg',
        'Rotated sticker pill & geometric pop accents',
        'Press-down active button physics',
        'Visual Behance & Dribbble social shortcuts',
      ],
      fonts: ['Syne', 'Space Grotesk'],
      hasAssets: true,
    }),
  },
};
