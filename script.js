// ============================
// FLOATING SVG PETALS
// ============================
function createPetals() {
  const container = document.getElementById('petalsContainer');
  const petalCount = window.innerWidth < 500 ? 18 : 28;

  const petalColors = [
    { fill: '#e8a0b0', opacity: 0.5 },
    { fill: '#f0c0c8', opacity: 0.45 },
    { fill: '#d4889a', opacity: 0.4 },
    { fill: '#f5d5dc', opacity: 0.5 },
    { fill: '#c8d8a0', opacity: 0.35 },
    { fill: '#e0b0c0', opacity: 0.45 },
  ];

  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';

    const color = petalColors[Math.floor(Math.random() * petalColors.length)];
    const size = Math.random() * 14 + 10;
    const type = Math.floor(Math.random() * 3);

    let svgContent;
    if (type === 0) {
      // Rose petal shape
      svgContent = `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none">
        <ellipse cx="10" cy="10" rx="8" ry="10" fill="${color.fill}" opacity="${color.opacity}" transform="rotate(${Math.random()*60-30} 10 10)"/>
      </svg>`;
    } else if (type === 1) {
      // Small flower
      svgContent = `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="4" fill="${color.fill}" opacity="${color.opacity}"/>
        <circle cx="10" cy="5" r="3" fill="${color.fill}" opacity="${color.opacity * 0.7}"/>
        <circle cx="14" cy="8" r="3" fill="${color.fill}" opacity="${color.opacity * 0.7}"/>
        <circle cx="13" cy="13" r="3" fill="${color.fill}" opacity="${color.opacity * 0.7}"/>
        <circle cx="7" cy="13" r="3" fill="${color.fill}" opacity="${color.opacity * 0.7}"/>
        <circle cx="6" cy="8" r="3" fill="${color.fill}" opacity="${color.opacity * 0.7}"/>
      </svg>`;
    } else {
      // Leaf shape
      svgContent = `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none">
        <path d="M10 2 Q18 10, 10 18 Q2 10, 10 2Z" fill="#a8c8a0" opacity="0.35"/>
        <line x1="10" y1="4" x2="10" y2="16" stroke="#88a880" stroke-width="0.5" opacity="0.3"/>
      </svg>`;
    }

    petal.innerHTML = svgContent;
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDuration = (Math.random() * 8 + 12) + 's';
    petal.style.animationDelay = (Math.random() * 18) + 's';
    container.appendChild(petal);
  }
}

// ============================
// ENVELOPE INTRO
// ============================
function initEnvelope() {
  const envelope = document.getElementById('envelopeIntro');
  const letterContainer = document.getElementById('letterContainer');

  function openLetter() {
    envelope.classList.add('hidden');
    setTimeout(() => {
      letterContainer.classList.add('visible');
      envelope.style.display = 'none';
      revealParagraphs();
    }, 400);
  }

  envelope.addEventListener('click', openLetter);
  envelope.addEventListener('touchend', function (e) {
    e.preventDefault();
    openLetter();
  });
  envelope.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLetter();
    }
  });
}

// ============================
// SCROLL REVEAL FOR PARAGRAPHS
// ============================
function revealParagraphs() {
  const elements = document.querySelectorAll('.letter-body p, .floral-divider, .divider-line');

  // Staggered initial reveal
  elements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add('revealed');
    }, 200 + index * 180);
  });

  // IntersectionObserver for scroll-based reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -30px 0px',
    }
  );

  elements.forEach((el) => {
    if (!el.classList.contains('revealed')) {
      observer.observe(el);
    }
  });
}

// ============================
// INITIALIZE
// ============================
document.addEventListener('DOMContentLoaded', () => {
  createPetals();
  initEnvelope();
});
