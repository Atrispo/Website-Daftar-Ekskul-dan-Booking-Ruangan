const userRole = sessionStorage.getItem('userRole') || 'murid';
const userName = sessionStorage.getItem('userName') || 'Eric Gunawan';
const heroName = document.getElementById('heroName');
const sidebarName = document.getElementById('sidebarName') || document.querySelector('.user-meta strong');

if (heroName) heroName.textContent = `${userName}!`;
if (sidebarName) sidebarName.textContent = userName;

const sidebarRole = document.getElementById('sidebarRole');
const searchInput = document.getElementById('searchInput');
const featureCards = document.querySelectorAll('.feature-card');
const infoToast = document.getElementById('infoToast');

const navEkskul = document.getElementById('navEkskul');
const navRuangan = document.getElementById('navRuangan');
const navProfil = document.getElementById('navProfil');

const cardEkskul = document.getElementById('cardEkskul');
const cardRuangan = document.getElementById('cardRuangan');
const cardProfil = document.getElementById('cardProfil');
const notifBtn = document.getElementById('notifBtn');
const denyOverlay = document.getElementById('denyOverlay');
const btnBackBeranda = document.getElementById('btnBackBeranda');

if (userRole === 'guru') {
  sidebarRole.textContent = 'Guru';
} else {
  sidebarRole.textContent = 'Kelas 10';
}

function showToast(message, isWarning = false) {
  infoToast.textContent = message;
  infoToast.classList.toggle('warning', isWarning);
  infoToast.classList.add('visible');
}

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim().toLowerCase();
  featureCards.forEach((card) => {
    const label = card.dataset.label || '';
    card.classList.toggle('dimmed', query !== '' && !label.includes(query));
  });
});

function handleEkskul() {
  showToast('Membuka halaman Daftar Ekskul...');
  // Nanti arahkan ke: window.location.href = 'ekskul.html';
}

function handleRuangan() {
  if (userRole !== 'guru') {
    denyOverlay.classList.add('open');
    return;
  }
  window.location.href = 'ruangan.html';
}

btnBackBeranda.addEventListener('click', () => {
  denyOverlay.classList.remove('open');
});

function handleEkskul() {
  window.location.href = 'ekskul.html';
}

function handleProfil() {
  window.location.href = 'profil.html';
}


navEkskul.addEventListener('click', (e) => {
  e.preventDefault();
  handleEkskul();
});

navRuangan.addEventListener('click', (e) => {
  e.preventDefault();
  handleRuangan();
});

navProfil.addEventListener('click', (e) => {
  e.preventDefault();
  handleProfil();
});

cardEkskul.addEventListener('click', handleEkskul);
cardRuangan.addEventListener('click', handleRuangan);
cardProfil.addEventListener('click', handleProfil);

notifBtn.addEventListener('click', () => {
  showToast('Belum ada notifikasi baru.');
});