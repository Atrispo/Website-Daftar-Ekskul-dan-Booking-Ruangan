const EKSKUL_DATA = {
  futsal: {
    name: 'Futsal',
    categoryLabel: 'Olahraga',
    members: 30,
    desc: 'Ekstrakurikuler futsal untuk mengembangkan bakat dan sportivitas',
    coach: 'Andi Santoso',
    img: '../images/bola.png'
  },
  basket: {
    name: 'Basket',
    categoryLabel: 'Olahraga',
    members: 30,
    desc: 'Ekstrakurikuler basket untuk mengembangkan bakat dan sportivitas',
    coach: 'Andi Budi',
    img: '../images/basket.png'
  },
  science: {
    name: 'Science',
    categoryLabel: 'Akademik',
    members: 15,
    desc: 'Ekstrakurikuler science untuk mengasah logika, eksperimen, dan riset ilmiah',
    coach: 'Budi Pratama',
    img: '../images/science.png'
  },
  piano: {
    name: 'Piano',
    categoryLabel: 'Seni',
    members: 10,
    desc: 'Ekstrakurikuler piano untuk mengembangkan teknik bermain musik dan musikalitas',
    coach: 'Clara Wijaya',
    img: '../images/piano.png'
  },
  mandarin: {
    name: 'Mandarin Club',
    categoryLabel: 'Bahasa',
    members: 5,
    desc: 'Ekstrakurikuler Mandarin Club untuk mengembangkan kemampuan berbahasa Mandarin',
    coach: 'Vito Putera',
    img: '../images/mandarin.png'
  },
  english: {
    name: 'English Club',
    categoryLabel: 'Bahasa',
    members: 5,
    desc: 'Ekstrakurikuler English Club untuk mengembangkan kemampuan berbahasa English',
    coach: 'Mellona',
    img: '../images/english.png'
  },
  dance: {
    name: 'Dance Club',
    categoryLabel: 'Seni',
    members: 30,
    desc: 'Ekstrakurikuler dance untuk melatih ekspresi gerak, kekompakan, dan koreografi',
    coach: 'Siska Amanda',
    img: '../images/dance.png'
  },
  gitar: {
    name: 'Gitar',
    categoryLabel: 'Seni',
    members: 15,
    desc: 'Ekstrakurikuler gitar untuk melatih keterampilan bermain akustik maupun ansambel',
    coach: 'Raka Mahendra',
    img: '../images/gitar.png'
  }
};

const userRole = sessionStorage.getItem('userRole') || 'murid';
const sidebarName = document.getElementById('sidebarName') || document.querySelector('.user-meta strong');
if (sidebarName) sidebarName.textContent = sessionStorage.getItem('userName') || 'Eric Gunawan';
const savedEkskul = JSON.parse(sessionStorage.getItem('selectedEkskul') || 'null');
let currentId = (savedEkskul && savedEkskul.id && EKSKUL_DATA[savedEkskul.id]) ? savedEkskul.id : 'futsal';

const sidebarRole = document.getElementById('sidebarRole');
const ekskulSwitcher = document.getElementById('ekskulSwitcher');
const quickSearch = document.getElementById('quickSearch');
const ekskulImg = document.getElementById('ekskulImg');
const ekskulTitle = document.getElementById('ekskulTitle');
const ekskulBadge = document.getElementById('ekskulBadge');
const ekskulMembers = document.getElementById('ekskulMembers');
const ekskulDesc = document.getElementById('ekskulDesc');
const ekskulCoach = document.getElementById('ekskulCoach');

const registerForm = document.getElementById('registerForm');
const fullNameInput = document.getElementById('fullNameInput');
const classInput = document.getElementById('classInput');
const nameError = document.getElementById('nameError');
const classError = document.getElementById('classError');
const formStatus = document.getElementById('formStatus');
const navRuangan = document.getElementById('navRuangan');
const navProfil = document.getElementById('navProfil');

const confirmOverlay = document.getElementById('confirmOverlay');
const btnConfirmNo = document.getElementById('btnConfirmNo');
const btnConfirmYes = document.getElementById('btnConfirmYes');
const successOverlay = document.getElementById('successOverlay');
const denyOverlay = document.getElementById('denyOverlay');

sidebarRole.textContent = userRole === 'guru' ? 'Guru' : 'Kelas 10';

function renderDetail(id) {
  const data = EKSKUL_DATA[id] || EKSKUL_DATA.futsal;
  currentId = id;
  ekskulSwitcher.value = id;
  ekskulImg.src = data.img;
  ekskulImg.alt = data.name;
  ekskulTitle.textContent = data.name;
  ekskulBadge.textContent = data.categoryLabel;
  ekskulMembers.textContent = `${data.members} Peserta`;
  ekskulDesc.textContent = data.desc;
  ekskulCoach.textContent = data.coach;
  if (formStatus) formStatus.classList.remove('visible');
}

ekskulSwitcher.addEventListener('change', (e) => {
  renderDetail(e.target.value);
});

quickSearch.addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) return;
  const match = Object.keys(EKSKUL_DATA).find((key) =>
    EKSKUL_DATA[key].name.toLowerCase().includes(q)
  );
  if (match) renderDetail(match);
});

function showError(inputEl, errEl, msg) {
  inputEl.classList.add('invalid');
  errEl.textContent = msg;
  errEl.classList.add('visible');
}

function clearError(inputEl, errEl) {
  inputEl.classList.remove('invalid');
  errEl.textContent = '';
  errEl.classList.remove('visible');
}

// Nama hanya boleh huruf & spasi (otomatis hapus angka/simbol)
fullNameInput.addEventListener('input', () => {
  fullNameInput.value = fullNameInput.value.replace(/[^a-zA-Z\s]/g, '');
  clearError(fullNameInput, nameError);
});

// Dropdown kelas menggunakan event 'change'
classInput.addEventListener('change', () => clearError(classInput, classError));

registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;
  const nama = fullNameInput.value.trim();
  const kelas = classInput.value.trim();

  if (!nama) {
    showError(fullNameInput, nameError, 'Nama lengkap wajib diisi.');
    valid = false;
  } else if (!/^[a-zA-Z\s]+$/.test(nama)) {
    showError(fullNameInput, nameError, 'Nama hanya boleh berisi huruf dan spasi.');
    valid = false;
  } else {
    clearError(fullNameInput, nameError);
  }

  if (!kelas) {
    showError(classInput, classError, 'Kelas wajib dipilih.');
    valid = false;
  } else {
    clearError(classInput, classError);
  }

  if (!valid) return;

  if (confirmOverlay) confirmOverlay.classList.add('open');
});

if (btnConfirmNo) {
  btnConfirmNo.addEventListener('click', () => {
    confirmOverlay.classList.remove('open');
  });
}

if (btnConfirmYes) {
  btnConfirmYes.addEventListener('click', () => {
    confirmOverlay.classList.remove('open');
    if (successOverlay) successOverlay.classList.add('open');
    registerForm.reset();
  });
}

navRuangan.addEventListener('click', (e) => {
  e.preventDefault();
  if (userRole !== 'guru') {
    if (denyOverlay) denyOverlay.classList.add('open');
    return;
  }
  window.location.href = 'ruangan.html';
});

if (navProfil) {
  navProfil.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = 'profil.html';
  });
}

renderDetail(currentId);