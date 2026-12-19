const body = document.body;
const video = document.querySelector('#heroVideo');
const soundToggle = document.querySelector('.sound-toggle');
const ambientAudio = document.querySelector('#ambientAudio');

soundToggle.addEventListener('click', () => {
  if (ambientAudio.paused) {
    ambientAudio.volume = 0.32;
    ambientAudio.play().then(() => {
      body.classList.add('ambient-active');
      soundToggle.setAttribute('aria-pressed', 'true');
      soundToggle.querySelector('.sound-label').textContent = 'Sound on';
    }).catch(() => {});
  } else {
    ambientAudio.pause();
    body.classList.remove('ambient-active');
    soundToggle.setAttribute('aria-pressed', 'false');
    soundToggle.querySelector('.sound-label').textContent = 'Sound off';
  }
});

const canvas = document.querySelector('#particleField');
const ctx = canvas.getContext('2d');
const particles = [];

function resizeCanvas() {
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function seedParticles() {
  const count = window.matchMedia('(max-width: 620px)').matches ? 36 : 74;
  for (let index = 0; index < count; index += 1) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.7 + .3,
      speed: Math.random() * .22 + .05,
      drift: (Math.random() - .5) * .16,
      alpha: Math.random() * .55 + .12,
      phase: Math.random() * Math.PI * 2
    });
  }
}

function animateParticles(time = 0) {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach(particle => {
    particle.y -= particle.speed;
    particle.x += particle.drift + Math.sin(time * .0005 + particle.phase) * .08;
    if (particle.y < -10) particle.y = window.innerHeight + 10;
    if (particle.x < -10) particle.x = window.innerWidth + 10;
    if (particle.x > window.innerWidth + 10) particle.x = -10;
    const opacity = particle.alpha * (.72 + Math.sin(time * .0012 + particle.phase) * .28);
    ctx.beginPath();
    ctx.fillStyle = `rgba(146,246,228,${opacity})`;
    ctx.shadowColor = 'rgba(146,246,228,.8)';
    ctx.shadowBlur = particle.r * 8;
    ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    ctx.fill();
  });
  window.requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
seedParticles();
animateParticles();
