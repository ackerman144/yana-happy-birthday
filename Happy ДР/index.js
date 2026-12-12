const openBtn = document.getElementById('openBtn');
const partyBtn = document.getElementById('partyBtn');
const screenStart = document.getElementById('screen-start');
const screenMain = document.getElementById('screen-main');

openBtn.addEventListener('click', () => {
  screenStart.classList.remove('active');
  screenMain.classList.add('active');
  burst(80);
});

partyBtn.addEventListener('click', () => {
  burst(200);
  setTimeout(() => burst(150), 300);
  setTimeout(() => burst(150), 600);
  partyBtn.textContent = 'Ещё! 🔥';
});

const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

const COLORS = ['#ff006e', '#ffbe0b', '#3a86ff', '#8338ec', '#06d6a0', '#ff70a6'];

function burst(count) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -20,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 3 + 2,
      size: Math.random() * 8 + 5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      shape: Math.random() > 0.5 ? 'circle' : 'rect',
      life: 1
    });
  }
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.vx *= 0.99;
    p.rot += p.vr;
    p.life -= 0.004;

    ctx.save();
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
    }
    ctx.restore();

    if (p.y > canvas.height + 50 || p.life <= 0) particles.splice(i, 1);
  }
  requestAnimationFrame(loop);
}
loop();