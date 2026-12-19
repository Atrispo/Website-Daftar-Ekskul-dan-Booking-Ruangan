const EKSKUL_LIST = [
  { id: 'futsal', name: 'Futsal', members: 30, category: 'olahraga', img: '../images/bola.png' },
  { id: 'basket', name: 'Basket', members: 30, category: 'olahraga', img: '../images/basket.png' },
  { id: 'science', name: 'Science', members: 15, category: 'akademik', img: '../images/science.png' },
  { id: 'piano', name: 'Piano', members: 10, category: 'seni', img: '../images/piano.png' },
  { id: 'mandarin', name: 'Mandarin Club', members: 10, category: 'akademik', img: '../images/mandarin.png' },
  { id: 'english', name: 'English Club', members: 10, category: 'akademik', img: '../images/english.png' },
  { id: 'dance', name: 'Dance Club', members: 30, category: 'seni', img: '../images/dance.png' },
  { id: 'gitar', name: 'Gitar', members: 15, category: 'seni', img: '../images/gitar.png' }
];

const userRole = sessionStorage.getItem('userRole') || 'murid';

const sidebarName = document.getElementById('sidebarName') || document.querySelector('.user-meta strong');
if (sidebarName) sidebarName.textContent = sessionStorage.getItem('userName') || 'Eric Gunawan';

const sidebarRole = document.getElementById('sidebarRole');
const topSearchInput = document.getElementById('topSearchInput');
const ekskulSearchInput = document.getElementById('ekskulSearchInput');
const categoryFilter = document.getElementById('categoryFilter');
const ekskulGrid = document.getElementById('ekskulGrid');
const emptyState = document.getElementById('emptyState');
const navRuangan = document.getElementById('navRuangan');
const navProfil = document.getElementById('navProfil');
const denyOverlay = document.getElementById('denyOverlay');
const denyTitle = document.getElementById('denyTitle');

sidebarRole.textContent = userRole === 'guru' ? 'Guru' : 'Kelas 10';

function renderEkskul() {
  const query = (ekskulSearchInput.value || topSearchInput.value).trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = EKSKUL_LIST.filter((item) => {
    const matchesQuery = item.name.toLowerCase().includes(query);
    const matchesCat = category === 'all' || item.category === category;
    return matchesQuery && matchesCat;
  });

  if (filtered.length === 0) {
    ekskulGrid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  ekskulGrid.innerHTML = filtered
    .map((item) => `
      <article class="ekskul-card">
        <div class="ekskul-thumb">
          <img src="${item.img}" alt="${item.name}" />
        </div>
        <div>
          <h2 class="ekskul-title">${item.name}</h2>
          <p class="ekskul-members">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
            <span>${item.members} Peserta</span>
          </p>
          <button type="button" class="btn-daftar" data-id="${item.id}">
            Daftar Sekarang
          </button>
        </div>
      </article>
    `)
    .join('');
}

ekskulGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-daftar');
  if (!btn) return;

  if (userRole === 'guru') {
    if (denyTitle) denyTitle.textContent = 'Maaf Guru tidak dapat mendaftar ekskul';
    if (denyOverlay) denyOverlay.classList.add('open');
    return;
  }

  const item = EKSKUL_LIST.find((x) => x.id === btn.dataset.id);
  sessionStorage.setItem('selectedEkskul', JSON.stringify(item));
  window.location.href = 'daftar-ekskul.html';
});

ekskulSearchInput.addEventListener('input', renderEkskul);
topSearchInput.addEventListener('input', renderEkskul);
categoryFilter.addEventListener('change', renderEkskul);

navRuangan.addEventListener('click', (e) => {
  e.preventDefault();
  if (userRole !== 'guru') {
    if (denyTitle) denyTitle.textContent = 'Maaf Murid tidak dapat booking ruangan';
    if (denyOverlay) denyOverlay.classList.add('open');
    return;
  }
  window.location.href = 'ruangan.html';
});

navProfil.addEventListener('click', (e) => {
  e.preventDefault();
  window.location.href = 'profil.html';
});

renderEkskul();