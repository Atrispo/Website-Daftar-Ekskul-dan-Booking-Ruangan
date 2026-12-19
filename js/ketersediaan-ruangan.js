const SCHEDULE_DATA = {
  15: [
    { room: 'GrandHall', time: '08.00-10.00' },
    { room: 'Fortunate Hall', time: '08.00-10.00' },
    { room: 'Music Studio', time: '08.00-10.00' }
  ],
  16: [
    { room: 'Lapangan Futsal', time: '14.00-16.00' },
    { room: 'Science Lab', time: '10.00-12.00' }
  ]
};

const userRole = sessionStorage.getItem('userRole') || 'guru';
const sidebarName = document.getElementById('sidebarName') || document.querySelector('.user-meta strong');
if (sidebarName) sidebarName.textContent = sessionStorage.getItem('userName') || 'Eric Gunawan';
const calendarDays = document.getElementById('calendarDays');
const scheduleList = document.getElementById('scheduleList');


let selectedDay = 15; // Desember 2026 dimulai hari Selasa (index 2)

function renderCalendar() {
  const blanks = Array(2).fill('<span></span>').join('');
  const days = Array.from({ length: 31 }, (_, i) => {
    const d = i + 1;
    const isSun = (i + 2) % 7 === 0;
    const isSelected = d === selectedDay;
    return `<button type="button" class="day-btn ${isSun ? 'sun' : ''} ${isSelected ? 'selected' : ''}" data-day="${d}">${d}</button>`;
  }).join('');
  calendarDays.innerHTML = blanks + days;
}

function renderSchedule() {
  const slots = SCHEDULE_DATA[selectedDay] || [
    { room: 'Semua Ruangan Tersedia', time: '07.00-17.00' }
  ];
  scheduleList.innerHTML = slots
    .map((s) => `<div class="schedule-slot"><strong>${s.room}</strong><span>${s.time}</span></div>`)
    .join('');
}

calendarDays.addEventListener('click', (e) => {
  const btn = e.target.closest('.day-btn');
  if (!btn) return;
  selectedDay = Number(btn.dataset.day);
  renderCalendar();
  renderSchedule();
});



renderCalendar();
renderSchedule();