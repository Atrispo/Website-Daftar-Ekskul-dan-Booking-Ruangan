(function () {
  const searchBox = document.querySelector('.search-box');
  if (!searchBox) return;

  const input = searchBox.querySelector('input');
  if (!input) return;

  const userRole = sessionStorage.getItem('userRole') || 'murid';

  const FEATURES = [
    { title: 'Beranda', desc: 'Halaman utama dashboard', url: 'beranda.html', tag: 'Menu' },
    { title: 'Daftar Ekstrakurikuler', desc: 'Lihat daftar ekskul sekolah', url: 'ekskul.html', tag: 'Ekskul' },
    { title: 'Daftar Ruang Fasilitas', desc: 'Booking ruangan sekolah (Guru)', url: 'ruangan.html', tag: 'Ruangan', guruOnly: true },
    { title: 'Cek Ketersediaan Ruangan', desc: 'Lihat jadwal pemakaian ruangan', url: 'ketersediaan-ruangan.html', tag: 'Ruangan', guruOnly: true },
    { title: 'Form Booking Ruangan', desc: 'Ajukan peminjaman ruangan', url: 'form-booking.html', tag: 'Ruangan', guruOnly: true },
    { title: 'Profil Saya', desc: 'Informasi akun & keluar', url: 'profil.html', tag: 'Akun' }
  ];

  // Inject CSS dropdown otomatis
  const style = document.createElement('style');
  style.textContent = `
    .search-box { position: relative; }
    .search-dropdown {
      position: absolute;
      top: calc(100% + 8px);
      left: 0;
      right: 0;
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 14px;
      box-shadow: 0 14px 32px rgba(15, 23, 42, 0.14);
      padding: 6px;
      display: none;
      max-height: 280px;
      overflow-y: auto;
      z-index: 90;
    }
    .search-dropdown.open { display: block; }
    .search-item {
      width: 100%;
      border: none;
      background: transparent;
      padding: 10px 12px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      text-align: left;
      cursor: pointer;
      font-family: inherit;
      transition: background-color 0.15s ease;
    }
    .search-item:hover { background: #EFF6FF; }
    .search-item strong { display: block; font-size: 13.5px; color: #0B4F8A; }
    .search-item span { display: block; font-size: 11.5px; color: #64748B; margin-top: 2px; }
    .search-tag {
      font-size: 11px;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 999px;
      background: #E0F2FE;
      color: #0369A1;
      flex-shrink: 0;
    }
    .search-empty {
      padding: 12px;
      text-align: center;
      font-size: 12.5px;
      color: #64748B;
    }
  `;
  document.head.appendChild(style);

  const dropdown = document.createElement('div');
  dropdown.className = 'search-dropdown';
  searchBox.appendChild(dropdown);

  function renderList(query) {
    const q = (query || '').trim().toLowerCase();
    const matches = FEATURES.filter(
      (f) => f.title.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      dropdown.innerHTML = '<div class="search-empty">Fitur tidak ditemukan.</div>';
      return;
    }

    dropdown.innerHTML = matches
      .map(
        (f, i) => `
        <button type="button" class="search-item" data-idx="${i}">
          <div>
            <strong>${f.title}</strong>
            <span>${f.desc}</span>
          </div>
          <em class="search-tag">${f.tag}</em>
        </button>
      `
      )
      .join('');

    dropdown.querySelectorAll('.search-item').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const chosen = matches[idx];
        dropdown.classList.remove('open');

        if (chosen.guruOnly && userRole !== 'guru') {
          const denyOverlay = document.getElementById('denyOverlay');
          const denyTitle = document.getElementById('denyTitle');
          if (denyTitle) denyTitle.textContent = 'Maaf Murid tidak dapat booking ruangan';
          if (denyOverlay) {
            denyOverlay.classList.add('open');
          } else {
            window.location.href = 'beranda.html';
          }
          return;
        }

        window.location.href = chosen.url;
      });
    });
  }

  input.addEventListener('focus', () => {
    renderList(input.value);
    dropdown.classList.add('open');
  });

  input.addEventListener('input', () => {
    renderList(input.value);
    dropdown.classList.add('open');
  });

  document.addEventListener('click', (e) => {
    if (!searchBox.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });
})();