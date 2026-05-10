// ============================================================
// script.js — Website Bucin 💖
// ============================================================

const pesanSemangat = [
  "Kamu bikin hari jadi lebih berwarna! 🌈",
  "Semangat pagii~ kamu pasti bisa! 💪✨",
  "Jangan lupa sarapan yaaa, sayang! 🍳",
  "Senyum dikit dong, cantik banget! 😊💕",
  "Kamu spesial banget tau gak sih! 💖🌟",
  "Have a wonderful day! 🌸☀️",
  "Support 100% dari sini! 💌",
  "Kamu terhebat yang pernah ada! 🏆💗",
  "Hari ini pasti seru! 🎉",
  "Cantik luar dalam, seriously! 🌺",
];

const pesanKucing = [
  "Nyum nyum, sarapan dulu yuk! 🍳",
  "Hug virtual dari sini~ 🤗",
  "Jangan lupa minum air putih ya! 💧",
  "Kamu terbaik sedunia! 🌍💕",
  "Semangat, semangat! 🔥",
];

const HEARTS = ['💖','💕','💗','💘','💝','🩷','❤️','💞','💓'];

let pesanIdx  = 0;
let kucingIdx = 0;
let totalCinta = 0;

// ── Jam real-time ─────────────────────────────────────────
function updateJam() {
  var now = new Date();
  var j = String(now.getHours()).padStart(2,'0');
  var m = String(now.getMinutes()).padStart(2,'0');
  var d = String(now.getSeconds()).padStart(2,'0');
  var el = document.getElementById('jamDisplay');
  if (el) el.textContent = '⏰ ' + j + ':' + m + ':' + d;
}

// ── Greeting berdasarkan jam ──────────────────────────────
function tampilGreeting() {
  var jam = new Date().getHours();
  var salam, icon, sub;
  if      (jam >= 5  && jam < 11) { salam='Selamat Pagi';   icon='🌅'; sub='Hari yang cerah menunggumu!'; }
  else if (jam >= 11 && jam < 15) { salam='Selamat Siang';  icon='☀️'; sub='Tetap semangat yaaa!'; }
  else if (jam >= 15 && jam < 18) { salam='Selamat Sore';   icon='🌇'; sub='Sudah istirahat belum?'; }
  else                             { salam='Selamat Malam';  icon='🌙'; sub='Jangan lupa istirahat ya!'; }

  var elT = document.getElementById('greetingTitle');
  var elS = document.getElementById('greetingSub');
  if (elT) elT.innerHTML = 'Hai, ' + salam + ' yaa<br>Cantik! ' + icon;
  if (elS) elS.textContent = sub;
}

// ── Kirim Cinta ───────────────────────────────────────────
function kirimCinta() {
  totalCinta += Math.floor(Math.random() * 8) + 5;

  var msgEl = document.getElementById('msgBox');
  if (msgEl) {
    msgEl.textContent = pesanSemangat[pesanIdx % pesanSemangat.length];
    pesanIdx++;
    msgEl.style.transform = 'scale(1.05)';
    setTimeout(function() { msgEl.style.transform = 'scale(1)'; }, 200);
  }

  var ctrEl = document.getElementById('cintaCounter');
  if (ctrEl) ctrEl.textContent = '💌 ' + totalCinta + ' cinta terkirim!';

  for (var i = 0; i < 10; i++) {
    (function(delay) {
      setTimeout(function() { terbanginHati(); }, delay);
    })(i * 85);
  }
}

// ── Klik Mascot ───────────────────────────────────────────
function klikMascot() {
  var msgEl = document.getElementById('msgBox');
  if (msgEl) {
    msgEl.textContent = pesanKucing[kucingIdx % pesanKucing.length];
    kucingIdx++;
  }
  for (var i = 0; i < 6; i++) {
    (function(delay) {
      setTimeout(function() { terbanginHati(); }, delay);
    })(i * 70);
  }
}

// ── Reset ─────────────────────────────────────────────────
function resetCinta() {
  totalCinta = 0; pesanIdx = 0;
  var msgEl = document.getElementById('msgBox');
  if (msgEl) msgEl.textContent = '✨ Klik tombol di bawah untuk kirim semangat pagi!';
  var ctrEl = document.getElementById('cintaCounter');
  if (ctrEl) ctrEl.textContent = '';
  for (var i = 0; i < 8; i++) {
    (function(delay) {
      setTimeout(function() { terbanginHati(); }, delay);
    })(i * 60);
  }
}

// ── Buat Hati Terbang (DOM manipulation) ─────────────────
function terbanginHati() {
  var el = document.createElement('div');
  el.className = 'floating-love';
  el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  el.style.left     = (8 + Math.random() * 84) + '%';
  el.style.bottom   = '60px';
  el.style.fontSize = (13 + Math.random() * 22) + 'px';
  var dur = (1.8 + Math.random() * 1.4).toFixed(2);
  el.style.animationDuration = dur + 's';
  document.body.appendChild(el);
  setTimeout(function() {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, dur * 1000 + 200);
}

// ── Partikel Canvas Background ────────────────────────────
function initParticles() {
  var canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  var particles = [];
  for (var i = 0; i < 38; i++) {
    particles.push(buatPartikel(true));
  }

  function buatPartikel(acak) {
    return {
      x:     Math.random() * window.innerWidth,
      y:     acak ? Math.random() * window.innerHeight : window.innerHeight + 30,
      size:  10 + Math.random() * 18,
      speed: 0.45 + Math.random() * 0.85,
      wave:  Math.random() * Math.PI * 2,
      rot:   Math.random() * Math.PI * 2,
      rspd:  (Math.random() - 0.5) * 0.03,
      sym:   HEARTS[Math.floor(Math.random() * HEARTS.length)],
      alpha: 0.3 + Math.random() * 0.45,
    };
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.wave  += 0.018;
      p.y     -= p.speed;
      p.x     += Math.sin(p.wave) * 0.45;
      p.rot   += p.rspd;
      if (p.y < -40) {
        particles[i] = buatPartikel(false);
        continue;
      }
      ctx.save();
      ctx.globalAlpha  = p.alpha;
      ctx.font         = p.size + 'px serif';
      ctx.textAlign    = 'center';
      ctx.textBaseline = 'middle';
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillText(p.sym, 0, 0);
      ctx.restore();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// ── Auto hati tiap 4 detik ────────────────────────────────
function autoHati() {
  for (var i = 0; i < 3; i++) {
    (function(delay) {
      setTimeout(function() { terbanginHati(); }, delay);
    })(i * 250);
  }
}

// ── Init ─────────────────────────────────────────────────
window.onload = function() {
  tampilGreeting();
  updateJam();
  setInterval(updateJam, 1000);
  setInterval(autoHati, 4000);
  initParticles();
};
