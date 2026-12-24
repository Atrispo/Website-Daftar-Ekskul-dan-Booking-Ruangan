const userRole = sessionStorage.getItem('userRole') || 'guru';
const selectedRoom = sessionStorage.getItem('selectedRoom') || '';

const sidebarName = document.getElementById('sidebarName') || document.querySelector('.user-meta strong');
if (sidebarName) sidebarName.textContent = sessionStorage.getItem('userName') || 'Eric Gunawan';

const bookingForm = document.getElementById('bookingForm');
const borrowerName = document.getElementById('borrowerName');
const startDate = document.getElementById('startDate');
const startTime = document.getElementById('startTime');
const endDate = document.getElementById('endDate');
const endTime = document.getElementById('endTime');
const roomName = document.getElementById('roomName');
const purpose = document.getElementById('purpose');
const bookingError = document.getElementById('bookingError');
const bookingSuccess = document.getElementById('bookingSuccess');
const modalSukses = document.getElementById('modalSuksesBooking');

if (selectedRoom) {
  roomName.value = selectedRoom;
}

function getMinBookingDate() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + 6);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

const minDateStr = getMinBookingDate();
startDate.min = minDateStr;
endDate.min = minDateStr;

startDate.addEventListener('change', () => {
  endDate.min = startDate.value && startDate.value > minDateStr ? startDate.value : minDateStr;
  if (endDate.value && endDate.value < startDate.value) {
    endDate.value = startDate.value;
  }
});

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  bookingSuccess.classList.remove('visible');

  if (
    !borrowerName.value.trim() ||
    !startDate.value ||
    !startTime.value ||
    !endDate.value ||
    !endTime.value ||
    !roomName.value.trim() ||
    !purpose.value.trim()
  ) {
    bookingError.textContent = 'Semua kolom bertanda * wajib diisi.';
    bookingError.classList.add('visible');
    return;
  }

  if (startDate.value < minDateStr) {
    bookingError.textContent = `Booking hanya bisa dilakukan minimal H-6 (mulai tanggal ${minDateStr}).`;
    bookingError.classList.add('visible');
    return;
  }

  if (endDate.value < startDate.value) {
    bookingError.textContent = 'Tanggal selesai tidak boleh lebih awal dari tanggal mulai.';
    bookingError.classList.add('visible');
    return;
  }

  if (endDate.value === startDate.value && endTime.value <= startTime.value) {
    bookingError.textContent = 'Jam selesai harus lebih lambat dari jam mulai untuk booking di hari yang sama.';
    bookingError.classList.add('visible');
    return;
  }

  bookingError.classList.remove('visible');
  bookingSuccess.textContent = `Booking ruangan ${roomName.value} atas nama ${borrowerName.value.trim()} berhasil dikonfirmasi!`;
  bookingSuccess.classList.add('visible');

  if (modalSukses) {
    modalSukses.classList.add('open');
  }

  bookingForm.reset();
});