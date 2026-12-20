import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nexus Arena — Gaming Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Rajdhani:wght@500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="hex-bg" aria-hidden="true"></div>
  <div class="glow-left" aria-hidden="true"></div>
  <div class="glow-right" aria-hidden="true"></div>

  <main class="hud-frame">
    <div class="hud-top">
      <div class="clan-tag">
        <span class="slash">//</span> NEXUS ARENA
      </div>
      <div class="ping"><span class="pdot"></span>EU-WEST 14ms</div>
    </div>

    <div class="hud-body">
      <h1>PLAYER <span>SYNC</span></h1>
      <p class="sub">Authorize your squad profile to enter the live matchmaking queue.</p>

      <form id="loginForm" novalidate>
        <div class="field">
          <label for="gamertag">GAMERTAG OR EMAIL</label>
          <input id="gamertag" type="text" placeholder="Vortex_77" autocomplete="username" />
          <span class="err" id="userErr"></span>
        </div>

        <div class="field">
          <div class="row">
            <label for="password">ACCESS PASS</label>
            <button type="button" class="link" id="forgotBtn">RECOVER</button>
          </div>
          <div class="pw-box">
            <input id="password" type="password" placeholder="••••••••" autocomplete="current-password" />
            <button type="button" class="eye" id="togglePw" aria-label="Show password">VIEW</button>
          </div>
          <span class="err" id="pwErr"></span>
        </div>

        <label class="chk">
          <input type="checkbox" id="remember" />
          <span>AUTO-LOGIN ON THIS RIG</span>
        </label>

        <button type="submit" class="launch-btn">
          <span>ENTER ARENA</span>
        </button>

        <div class="platforms">
          <button type="button" class="plat" data-plat="Steam">STEAM</button>
          <button type="button" class="plat" data-plat="Discord">DISCORD</button>
          <button type="button" class="plat" data-plat="Xbox">XBOX</button>
        </div>
      </form>

      <div id="hudLog" class="hud-log hidden" role="status"></div>
    </div>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  background: #070914;
  color: #f1f5f9;
  font-family: 'Rajdhani', system-ui, sans-serif;
  display: grid;
  place-items: center;
  padding: 24px;
  overflow-x: hidden;
  position: relative;
}

.hex-bg {
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(30deg, rgba(0, 240, 255, 0.05) 12%, transparent 12.5%, transparent 87%, rgba(0, 240, 255, 0.05) 87.5%, rgba(0, 240, 255, 0.05)),
    linear-gradient(150deg, rgba(0, 240, 255, 0.05) 12%, transparent 12.5%, transparent 87%, rgba(0, 240, 255, 0.05) 87.5%, rgba(0, 240, 255, 0.05));
  background-size: 48px 84px;
  pointer-events: none;
}

.glow-left {
  position: fixed;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 240, 255, 0.22), transparent 65%);
  top: -80px;
  left: -80px;
  pointer-events: none;
}

.glow-right {
  position: fixed;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 42, 109, 0.24), transparent 65%);
  bottom: -90px;
  right: -80px;
  pointer-events: none;
}

.hud-frame {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 440px;
  background: linear-gradient(160deg, rgba(16, 22, 42, 0.94), rgba(9, 12, 24, 0.97));
  border: 1.5px solid rgba(0, 240, 255, 0.45);
  clip-path: polygon(0 18px, 18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%);
  box-shadow: 0 0 40px rgba(0, 240, 255, 0.14);
}

.hud-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  background: rgba(0, 240, 255, 0.06);
  border-bottom: 1px solid rgba(0, 240, 255, 0.25);
  font-family: 'Chakra Petch', sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
}

.slash { color: #ff2a6d; margin-right: 4px; }

.ping {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: #67e8f9;
}

.pdot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 8px #22c55e;
}

.hud-body { padding: 30px 28px 28px; }

h1 {
  font-family: 'Chakra Petch', sans-serif;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

h1 span { color: #00f0ff; }

.sub {
  margin-top: 6px;
  font-size: 15px;
  color: #94a3b8;
  margin-bottom: 24px;
}

.field { margin-bottom: 16px; }

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

label {
  display: block;
  font-family: 'Chakra Petch', sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: #7dd3fc;
  margin-bottom: 6px;
}

.link {
  border: none;
  background: none;
  font-family: 'Chakra Petch', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #ff2a6d;
  cursor: pointer;
  margin-bottom: 6px;
}

.pw-box { position: relative; }

input[type="text"],
input[type="password"] {
  width: 100%;
  height: 46px;
  border: 1px solid rgba(148, 163, 184, 0.35);
  background: rgba(2, 6, 23, 0.72);
  color: #f8fafc;
  padding: 0 14px;
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.04em;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.pw-box input { padding-right: 68px; }

input:focus {
  border-color: #00f0ff;
  box-shadow: 0 0 0 2px rgba(0, 240, 255, 0.2);
}

.eye {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  border: 1px solid rgba(0, 240, 255, 0.4);
  background: rgba(0, 240, 255, 0.1);
  color: #00f0ff;
  font-family: 'Chakra Petch', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  padding: 5px 9px;
  cursor: pointer;
}

.err {
  display: block;
  min-height: 15px;
  margin-top: 4px;
  font-size: 12.5px;
  font-weight: 600;
  color: #ff5d8f;
}

.chk {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: 'Chakra Petch', sans-serif;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: #cbd5e1;
  margin: 4px 0 22px;
  cursor: pointer;
}

.chk input { width: 15px; height: 15px; accent-color: #ff2a6d; }

.launch-btn {
  width: 100%;
  height: 52px;
  border: none;
  background: linear-gradient(90deg, #ff2a6d, #e11d48 55%, #00f0ff);
  color: #ffffff;
  font-family: 'Chakra Petch', sans-serif;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.16em;
  clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%);
  cursor: pointer;
  transition: filter 0.2s, transform 0.15s;
}

.launch-btn:hover { filter: brightness(1.12); transform: translateY(-1px); }

.platforms {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 18px;
}

.plat {
  height: 38px;
  border: 1px solid rgba(148, 163, 184, 0.3);
  background: rgba(255, 255, 255, 0.03);
  color: #cbd5e1;
  font-family: 'Chakra Petch', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}

.plat:hover { border-color: #00f0ff; color: #00f0ff; }

.hud-log {
  margin-top: 16px;
  padding: 10px 14px;
  border-left: 3px solid #00f0ff;
  background: rgba(0, 240, 255, 0.09);
  color: #a5f3fc;
  font-family: 'Chakra Petch', sans-serif;
  font-size: 12px;
  letter-spacing: 0.06em;
}

.hidden { display: none; }

@media (max-width: 440px) {
  .hud-body { padding: 24px 20px; }
  h1 { font-size: 25px; }
}`;

const js = `const form = document.getElementById('loginForm');
const gamertag = document.getElementById('gamertag');
const password = document.getElementById('password');
const userErr = document.getElementById('userErr');
const pwErr = document.getElementById('pwErr');
const togglePw = document.getElementById('togglePw');
const hudLog = document.getElementById('hudLog');

function log(msg) {
  hudLog.textContent = '[SYS] ' + msg;
  hudLog.classList.remove('hidden');
}

togglePw.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  togglePw.textContent = show ? 'MASK' : 'VIEW';
  togglePw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  log('ACCOUNT RECOVERY IS VISUAL ONLY IN DEMO MODE.');
});

document.querySelectorAll('.plat').forEach((btn) => {
  btn.addEventListener('click', () => {
    log(btn.dataset.plat.toUpperCase() + ' LINK PREVIEW TRIGGERED.');
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  userErr.textContent = '';
  pwErr.textContent = '';
  hudLog.classList.add('hidden');

  let ok = true;
  if (gamertag.value.trim().length < 3) {
    userErr.textContent = 'Enter a valid gamertag or email.';
    ok = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'Access pass requires 6+ characters.';
    ok = false;
  }
  if (!ok) return;
  log('SQUAD SYNC COMPLETE — DEMO VALIDATION PASSED.');
  form.reset();
});`;

export const gamingTemplate = {
  id: 'gaming',
  number: 12,
  name: 'Nexus Arena',
  categoryId: 'gaming',
  description: 'Esports sci-fi HUD card with chamfered clip-path corners, neon cyan/crimson accents, hex mesh, and server ping indicator.',
  palette: ['#070914', '#00F0FF', '#FF2A6D'],
  previewBackdrop: 'linear-gradient(135deg, #070914, #141a35)',
  featured: false,
  addedDate: '2026-12-16',
  tags: ['Esports', 'Neon', 'HUD', 'Sci-Fi'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Nexus Arena',
      category: 'Gaming Login',
      description: 'Futuristic esports launcher sign-in interface with HUD telemetry bar and slanted CTA button.',
      features: [
        'Chamfered polygon clip-path container geometry',
        'Electric cyan & crimson neon dual lighting',
        'Geometric hex background texture (pure CSS)',
        'Live ping telemetry badge & platform buttons',
        'Slanted action CTA & demo HUD status console',
      ],
      fonts: ['Chakra Petch', 'Rajdhani'],
    }),
  },
};
