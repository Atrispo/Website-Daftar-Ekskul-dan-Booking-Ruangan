const userRole = sessionStorage.getItem('userRole') || 'murid';
const userName = sessionStorage.getItem('userName') || 'Eric Gunawan';
const userEmail = sessionStorage.getItem('userEmail') || 'ericgunawan@maitreyawira-ds.sch.id';

const sidebarName = document.getElementById('sidebarName') || document.querySelector('.user-meta strong');
const sidebarRole = document.getElementById('sidebarRole');
const pageTitle = document.getElementById('pageTitle');
const profileName = document.getElementById('profileName');
const profileClass = document.getElementById('profileClass');
const profileEmail = document.getElementById('profileEmail');
const row3Label = document.getElementById('row3Label');
const profileBirth = document.getElementById('profileBirth');
const profileAbout = document.getElementById('profileAbout');

const navRuangan = document.getElementById('navRuangan');
const denyOverlay = document.getElementById('denyOverlay');

const logoutBtn = document.getElementById('logoutBtn');
const logoutOverlay = document.getElementById('logoutOverlay');
const btnLogoutNo = document.getElementById('btnLogoutNo');
const btnLogoutYes = document.getElementById('btnLogoutYes');

if (sidebarName) sidebarName.textContent = userName;
if (profileName) profileName.textContent = userName;
if (profileEmail) profileEmail.textContent = userEmail;

if (userRole === 'guru') {
  sidebarRole.textContent = 'Guru';
  pageTitle.textContent = 'Profil Guru';
  profileClass.textContent = 'Guru Matematika';
  if (row3Label) row3Label.textContent = 'Mengajar';
  if (profileBirth) profileBirth.textContent = 'Matematika';
  profileAbout.textContent = 'Guru yang berdedikasi dan selalu mendukung siswa untuk meraih prestasi';
} else {
  sidebarRole.textContent = 'Kelas 10';
  pageTitle.textContent = 'Profil Murid';
  profileClass.textContent = 'Kelas 10A';
}

logoutBtn.addEventListener('click', () => {
  logoutOverlay.classList.add('open');
});

btnLogoutNo.addEventListener('click', () => {
  logoutOverlay.classList.remove('open');
});

btnLogoutYes.addEventListener('click', () => {
  sessionStorage.clear();
  window.location.href = 'login.html';
});

navRuangan.addEventListener('click', (e) => {
  e.preventDefault();
  if (userRole !== 'guru') {
    denyOverlay.classList.add('open');
    return;
  }
  window.location.href = 'ruangan.html';
});