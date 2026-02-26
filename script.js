const tones = [
  {
    name: 'Vintage Sunshine',
    vibe: 'clean and airy with glassy highs that bloom over the rhythm.',
    colors: ['#f9d976', '#f39f86', '#ed6c5c'],
  },
  {
    name: 'Midnight Overdrive',
    vibe: 'warm mids, a touch of grit, perfect for late-night solos.',
    colors: ['#2f2c7a', '#181a2d', '#8c6cf6'],
  },
  {
    name: 'Seafoam Shimmer',
    vibe: 'reverb-soaked shimmer with shimmering highs and punchy lows.',
    colors: ['#4dd0e1', '#0e2f44', '#a0f0f7'],
  },
];

const toneName = document.getElementById('tone-name');
const tonePalette = document.getElementById('tone-palette');
const toneButton = document.getElementById('tone-button');
const hero = document.querySelector('.hero');
let currentTone = 0;

function renderTone(index) {
  const tone = tones[index];
  toneName.textContent = tone.name;
  tonePalette.innerHTML = tone.colors
    .map(
      (color) =>
        `<span class="tone-chip" style="background:${color};color:#02030b;filter:saturate(150%);">${color}</span>`
    )
    .join('');
  hero.style.setProperty('--hero-hue', tone.colors[0]);
  hero.style.backgroundImage = `linear-gradient(135deg, ${tone.colors[0]}20, transparent 65%)`;
  toneButton.setAttribute('aria-label', `Switch tone (currently ${tone.name})`);
  toneButton.textContent = `Switch tone · ${tone.vibe.split(' ').slice(0, 5).join(' ')}...`;
}

toneButton.addEventListener('click', () => {
  currentTone = (currentTone + 1) % tones.length;
  renderTone(currentTone);
});

renderTone(currentTone);
