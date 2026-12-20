import { buildReadme } from '../shared.js';

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Solar Drift — Gradient Login</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="stage">
    <section class="card">
      <div class="top-bar" aria-hidden="true"></div>
      <div class="inner">
        <div class="badge">SOLAR DRIFT</div>
        <h1>Color your way in.</h1>
        <p class="lead">Sign in to your creative campaign dashboard.</p>

        <form id="loginForm" novalidate>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" type="email" placeholder="hello@solardrift.io" autocomplete="email" />
            <span class="err" id="emailErr"></span>
          </div>

          <div class="field">
            <div class="label-row">
              <label for="password">Password</label>
              <button type="button" class="forgot" id="forgotBtn">Forgot password?</button>
            </div>
            <div class="pw-wrap">
              <input id="password" type="password" placeholder="At least 6 characters" autocomplete="current-password" />
              <button type="button" class="pw-eye" id="togglePw" aria-label="Show password">Show</button>
            </div>
            <span class="err" id="pwErr"></span>
          </div>

          <label class="remember">
            <input type="checkbox" id="remember" />
            <span>Keep me signed in</span>
          </label>

          <button type="submit" class="grad-btn">Continue to Studio →</button>

          <div class="or-row"><span>or sign in with</span></div>

          <div class="social-pills">
            <button type="button" class="pill" data-provider="Google">Google</button>
            <button type="button" class="pill" data-provider="Figma">Figma</button>
          </div>
        </form>

        <div id="msg" class="msg hidden" role="status"></div>
      </div>
    </section>
  </main>
  <script src="script.js"></script>
</body>
</html>`;

const css = `* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  min-height: 100vh;
  font-family: 'Sora', system-ui, sans-serif;
  background: linear-gradient(125deg, #ff6b6b 0%, #f97316 26%, #ec4899 58%, #6d28d9 100%);
  background-size: 200% 200%;
  animation: shiftGrad 14s ease infinite;
  display: grid;
  place-items: center;
  padding: 24px;
}

@keyframes shiftGrad {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.stage { width: 100%; max-width: 430px; }

.card {
  background: rgba(255, 255, 255, 0.96);
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 32px 80px -16px rgba(45, 10, 75, 0.45);
}

.top-bar {
  height: 7px;
  background: linear-gradient(90deg, #ff6b6b, #f97316, #ec4899, #7c3aed);
}

.inner { padding: 34px 34px 32px; }

.badge {
  display: inline-block;
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.16em;
  padding: 5px 11px;
  border-radius: 999px;
  background: linear-gradient(90deg, #fff1eb, #fce7f3);
  color: #be185d;
  margin-bottom: 16px;
}

h1 {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.03em;
  background: linear-gradient(95deg, #ea580c, #db2777, #6d28d9);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.lead {
  margin-top: 6px;
  font-size: 13.5px;
  color: #6b7280;
  margin-bottom: 26px;
}

.field { margin-bottom: 16px; }

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

label {
  display: block;
  font-size: 12.5px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 6px;
}

.forgot {
  border: none;
  background: none;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  color: #db2777;
  cursor: pointer;
  margin-bottom: 6px;
}

.pw-wrap { position: relative; }

input[type="email"],
input[type="password"],
input[type="text"] {
  width: 100%;
  height: 46px;
  border-radius: 13px;
  border: 2px solid #f1f0f5;
  background: #fafafa;
  padding: 0 14px;
  font-family: inherit;
  font-size: 14px;
  color: #111827;
  outline: none;
  transition: border-color 0.2s, background 0.2s;
}

.pw-wrap input { padding-right: 60px; }

input:focus {
  background: #fff;
  border-color: #ec4899;
}

.pw-eye {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #7c3aed;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.err {
  display: block;
  min-height: 15px;
  margin-top: 4px;
  font-size: 11.5px;
  color: #dc2626;
  font-weight: 600;
}

.remember {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: #4b5563;
  margin: 2px 0 20px;
  cursor: pointer;
}

.remember input {
  width: 16px;
  height: 16px;
  accent-color: #ec4899;
}

.grad-btn {
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(95deg, #f97316, #ec4899, #7c3aed);
  color: #fff;
  font-family: inherit;
  font-size: 14.5px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 12px 28px -8px rgba(236, 72, 153, 0.55);
  transition: transform 0.16s, filter 0.2s;
}

.grad-btn:hover { filter: brightness(1.06); transform: translateY(-1px); }

.or-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 22px 0 14px;
  font-size: 11.5px;
  color: #9ca3af;
}

.or-row::before, .or-row::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #ecebf2;
}

.social-pills {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.pill {
  height: 42px;
  border-radius: 12px;
  border: 1.5px solid #e5e7eb;
  background: #fff;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  color: #374151;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}

.pill:hover { border-color: #ec4899; color: #db2777; }

.msg {
  margin-top: 16px;
  padding: 11px 14px;
  border-radius: 12px;
  font-size: 12.5px;
  font-weight: 600;
  background: linear-gradient(90deg, #fff7ed, #fdf2f8);
  color: #9d174d;
  border: 1px solid #fbcfe8;
}

.hidden { display: none; }

@media (max-width: 440px) {
  .inner { padding: 26px 22px; }
  h1 { font-size: 24px; }
}`;

const js = `const form = document.getElementById('loginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');
const emailErr = document.getElementById('emailErr');
const pwErr = document.getElementById('pwErr');
const togglePw = document.getElementById('togglePw');
const msg = document.getElementById('msg');

function showMsg(text) {
  msg.textContent = text;
  msg.classList.remove('hidden');
}

togglePw.addEventListener('click', () => {
  const show = password.type === 'password';
  password.type = show ? 'text' : 'password';
  togglePw.textContent = show ? 'Hide' : 'Show';
  togglePw.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});

document.getElementById('forgotBtn').addEventListener('click', () => {
  showMsg('Demo only — reset links are disabled in preview.');
});

document.querySelectorAll('.pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    showMsg(btn.dataset.provider + ' SSO preview button clicked.');
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  emailErr.textContent = '';
  pwErr.textContent = '';
  msg.classList.add('hidden');

  let ok = true;
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())) {
    emailErr.textContent = 'Please provide a valid email.';
    ok = false;
  }
  if (password.value.length < 6) {
    pwErr.textContent = 'Enter at least 6 characters.';
    ok = false;
  }
  if (!ok) return;
  showMsg('Demo sign-in complete — zero data transmitted.');
  form.reset();
});`;

export const gradientTemplate = {
  id: 'gradient',
  number: 5,
  name: 'Solar Drift',
  categoryId: 'gradient',
  description: 'Animated sunset coral-to-violet backdrop paired with a crisp white card, gradient headline, and luminous CTA.',
  palette: ['#FF6B6B', '#EC4899', '#6D28D9'],
  previewBackdrop: 'linear-gradient(125deg, #FF6B6B, #EC4899, #6D28D9)',
  featured: false,
  addedDate: '2026-12-08',
  tags: ['Sunset', 'Animated BG', 'Vibrant', 'Card'],
  files: {
    html,
    css,
    js,
    readme: buildReadme({
      name: 'Solar Drift',
      category: 'Gradient Login',
      description: 'Energetic sunset gradient login page with smooth animated backdrop and gradient-clipped heading.',
      features: [
        'Slowly shifting multi-stop CSS gradient background',
        'High-contrast floating white card with spectrum top bar',
        'Gradient-clipped display typography',
        'Interactive password toggle & validation notice',
        'Mobile-optimized rounded card spacing',
      ],
      fonts: ['Sora'],
    }),
  },
};
