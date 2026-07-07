// ====================================================
// BARRA DE PROGRESSO
// ====================================================
document.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  document.getElementById('progress-bar').style.width = Math.min(progress, 100) + '%';
});

// ====================================================
// ANIMAÇÃO DOS CARDS
// ====================================================
const cards = document.querySelectorAll('.timeline-card');

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const card = entry.target;
      const delay = parseInt(card.getAttribute('data-delay')) || 0;
      setTimeout(() => {
        card.classList.add('visible');
      }, delay);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
});

cards.forEach(card => cardObserver.observe(card));

// ====================================================
// LINHA DO TEMPO
// ====================================================
const timelineLine = document.getElementById('timelineLine');

function updateTimelineLine() {
  const visibleCards = Array.from(cards).filter(card => card.classList.contains('visible'));
  if (visibleCards.length === 0) return;
  
  const lastCard = visibleCards[visibleCards.length - 1];
  const container = document.querySelector('.timeline-container');
  const containerRect = container.getBoundingClientRect();
  const cardRect = lastCard.getBoundingClientRect();
  
  // Calcula a posição relativa do card no container
  const cardOffset = lastCard.offsetTop + lastCard.offsetHeight / 2;
  const containerHeight = container.scrollHeight;
  const progress = Math.min((cardOffset) / containerHeight, 1);
  
  timelineLine.style.height = Math.max(0, progress * 100) + '%';
}

// Atualiza a linha quando cards aparecem
const lineObserver = new MutationObserver(() => {
  updateTimelineLine();
});

cards.forEach(card => {
  lineObserver.observe(card, { attributes: true, attributeFilter: ['class'] });
});

// Atualiza a linha no scroll também
document.addEventListener('scroll', updateTimelineLine);

// ====================================================
// EFEITO PARALLAX NO HERO
// ====================================================
const heroBg = document.querySelector('#hero');
document.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (heroBg) {
    heroBg.style.backgroundPosition = `center ${scrollY * 0.05}px`;
  }
});

// ====================================================
// SCROLL SUAVE PARA O BOTÃO
// ====================================================
document.querySelector('.btn-jornada')?.addEventListener('click', (e) => {
  e.preventDefault();
  const target = document.querySelector('#timeline');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// ====================================================
// INICIALIZAÇÃO
// ====================================================
window.addEventListener('load', () => {
  // Dispara o observer para cards já visíveis
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const delay = parseInt(card.getAttribute('data-delay')) || 0;
      setTimeout(() => {
        card.classList.add('visible');
      }, delay);
    }
  });
  
  // Atualiza a linha após um tempo
  setTimeout(updateTimelineLine, 300);
});

// Atualiza a linha quando a janela é redimensionada
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(updateTimelineLine, 200);
});