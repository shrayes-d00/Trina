// Always open the birthday page at the top instead of restoring an old scroll position.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (window.location.hash) {
  history.replaceState(null, '', window.location.pathname + window.location.search);
}
window.addEventListener('pageshow', () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
});

// Smooth reveal as each section enters the viewport.
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach(item => revealObserver.observe(item));

// Reading progress line.
const progress = document.getElementById('progress');
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Photo lightbox.
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = () => lightbox.classList.remove('open');
document.querySelectorAll('.gallery-card').forEach(card => {
  card.addEventListener('click', () => {
    lightboxImage.src = card.dataset.image;
    lightbox.classList.add('open');
  });
});
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

// Birthday wish reveal.
const wishButton = document.getElementById('wishButton');
const wishMessage = document.getElementById('wishMessage');
wishButton.addEventListener('click', () => {
  wishMessage.classList.add('show');
  wishButton.innerHTML = '<span class="button-icon">♥</span> Wish sent <span class="button-arrow">♡</span>';
  wishButton.setAttribute('aria-expanded', 'true');
  burstHearts();
});

// Tiny heart confetti; no audio and no external libraries.
function burstHearts() {
  const symbols = ['♥', '♡', '✦', '✧'];
  for (let i = 0; i < 22; i++) {
    const particle = document.createElement('span');
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.cssText = `
      position:fixed;left:${40 + Math.random() * 20}%;top:65%;
      z-index:120;pointer-events:none;color:${Math.random() > .5 ? '#e7aeb5' : '#f5d8ce'};
      font-size:${12 + Math.random() * 17}px;opacity:1;
      transition:transform 1.5s ease-out,opacity 1.5s ease-out;
    `;
    document.body.appendChild(particle);
    requestAnimationFrame(() => {
      particle.style.transform = `translate(${(Math.random() - .5) * 420}px,${-130 - Math.random() * 300}px) rotate(${Math.random() * 180}deg)`;
      particle.style.opacity = '0';
    });
    setTimeout(() => particle.remove(), 1600);
  }
}


// Soft pastel balloons float in from both outer edges and drift across the page.
(function startBalloons(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'balloon-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);
  const colors = ['#e7b9bd','#d9c3df','#f0d4b4','#c7d9d0','#e8c9b7','#d6c7e8'];
  function addBalloon(){
    const balloon = document.createElement('span');
    balloon.className = 'balloon';
    const fromLeft = Math.random() > .5;
    const size = 24 + Math.random() * 19;
    const color = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.left = fromLeft ? `${-7 - Math.random()*5}vw` : `${102 + Math.random()*5}vw`;
    balloon.style.width = `${size}px`;
    balloon.style.height = `${size*1.28}px`;
    balloon.style.setProperty('--balloon-color', color);
    balloon.style.background = `radial-gradient(circle at 32% 27%, #ffffffaa 0 7%, ${color} 35%, ${color} 100%)`;
    balloon.style.setProperty('--duration', `${12 + Math.random()*8}s`);
    balloon.style.setProperty('--drift', `${fromLeft ? 35 + Math.random()*35 : -35 - Math.random()*35}vw`);
    layer.appendChild(balloon);
    balloon.addEventListener('animationend', () => balloon.remove(), { once:true });
  }
  // Stagger the first few balloons, then keep the effect gentle and uncluttered.
  for(let i=0;i<3;i++) setTimeout(addBalloon, i*1500);
  setInterval(addBalloon, 2600);
})();
