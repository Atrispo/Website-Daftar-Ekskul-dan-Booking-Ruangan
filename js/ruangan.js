const ROOM_LIST = [
  { id: 'lapangan-futsal', name: 'Lapangan Futsal', capacity: 200, img: '../images/bola.png' },
  { id: 'lapangan-basket', name: 'Lapangan Basket', capacity: 200, img: '../images/basket.png' },
  { id: 'science-lab', name: 'Science Lab', capacity: 80, img: '../images/science.png' },
  { id: 'music-studio', name: 'Music Studio', capacity: 60, img: '../images/piano.png' },
  { id: 'classroom', name: 'Classroom', capacity: 28, img: '../images/mandarin.png' },
  { id: 'grandhall', name: 'GrandHall', capacity: 3000, img: '../images/grandhall.png' },
  { id: 'dancing-room', name: 'Dancing Room', capacity: 70, img: '../images/dance.png' },
  { id: 'fortunate-hall', name: 'Fortunate Hall', capacity: 500, img: '../images/fortunatehall.png' }
];

const userRole = sessionStorage.getItem('userRole') || 'guru';
const sidebarName = document.getElementById('sidebarName') || document.querySelector('.user-meta strong');
if (sidebarName) sidebarName.textContent = sessionStorage.getItem('userName') || 'Eric Gunawan';
const roomGrid = document.getElementById('roomGrid');
const emptyState = document.getElementById('emptyState');
const roomSearchInput = document.getElementById('roomSearchInput');
const topSearchInput = document.getElementById('topSearchInput');

function renderRooms() {
  const q = (roomSearchInput.value || topSearchInput.value).trim().toLowerCase();
  const filtered = ROOM_LIST.filter((r) => r.name.toLowerCase().includes(q));

  if (filtered.length === 0) {
    roomGrid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  roomGrid.innerHTML = filtered
    .map((r) => `
      <article class="room-card">
        <div class="room-thumb">
          <img src="${r.img}" alt="${r.name}" />
        </div>
        <div>
          <h2 class="room-title">${r.name}</h2>
          <p class="room-capacity">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
            <span>${r.capacity} Peserta</span>
          </p>
          <button type="button" class="btn-booking" data-name="${r.name}">Booking Sekarang</button>
        </div>
      </article>
    `)
    .join('');
}

roomGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-booking');
  if (!btn) return;
  sessionStorage.setItem('selectedRoom', btn.dataset.name);
  window.location.href = 'form-booking.html';
});

roomSearchInput.addEventListener('input', renderRooms);
topSearchInput.addEventListener('input', renderRooms);



renderRooms();