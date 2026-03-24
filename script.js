// ===========================
// Navbar scroll effect
// ===========================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===========================
// Nav active link highlight
// ===========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[data-section]');

function updateActiveNav() {
  const scrollY = window.scrollY + window.innerHeight / 2;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// ===========================
// Reveal on scroll
// ===========================
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => observer.observe(el));

// ===========================
// Hero particle canvas
// ===========================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const SHAPES = ['triangle', 'square', 'circle'];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

class Particle {
  constructor() {
    this.reset(true);
  }

  reset(initial) {
    this.x      = randomBetween(0, canvas.width);
    this.y      = initial ? randomBetween(0, canvas.height) : canvas.height + 20;
    this.size   = randomBetween(4, 14);
    this.speed  = randomBetween(0.2, 0.6);
    this.drift  = randomBetween(-0.15, 0.15);
    this.alpha  = randomBetween(0.04, 0.14);
    this.rot    = randomBetween(0, Math.PI * 2);
    this.rotSpeed = randomBetween(-0.005, 0.005);
    this.shape  = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  }

  update() {
    this.y   -= this.speed;
    this.x   += this.drift;
    this.rot += this.rotSpeed;
    if (this.y < -20) this.reset(false);
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth   = 0.8;
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);

    if (this.shape === 'triangle') {
      const r = this.size;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.866, r * 0.5);
      ctx.lineTo(-r * 0.866, r * 0.5);
      ctx.closePath();
      ctx.stroke();
    } else if (this.shape === 'square') {
      ctx.beginPath();
      ctx.rect(-this.size, -this.size, this.size * 2, this.size * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }
}

const PARTICLE_COUNT = 60;
const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animate);
}

animate();
