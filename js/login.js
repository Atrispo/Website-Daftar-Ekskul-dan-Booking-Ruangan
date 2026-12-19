const ROLE_CONFIG = {
  murid: {
    subtitle: 'Masuk ke akun Anda untuk melanjutkan ke layanan pendaftaran ekskul dan booking ruangan',
  },
  guru: {
    subtitle: 'Masuk ke akun Anda untuk melanjutkan ke layanan pendaftaran ekskul dan booking ruangan',
  }
};

const SCHOOL_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@maitreyawira-ds\.sch\.id$/i;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

let activeRole = 'murid';

const roleButtons = document.querySelectorAll('.role-btn');
const roleSubtitle = document.getElementById('roleSubtitle');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const statusBanner = document.getElementById('statusBanner');
const loginForm = document.getElementById('loginForm');

roleButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeRole = btn.dataset.role;
    roleButtons.forEach((b) => {
      const isSelected = b.dataset.role === activeRole;
      b.classList.toggle('active', isSelected);
      b.setAttribute('aria-selected', String(isSelected));
    });
    roleSubtitle.innerHTML = ROLE_CONFIG[activeRole].subtitle;
    statusBanner.classList.remove('visible');
  });
});

function showError(inputEl, errorEl, message) {
  inputEl.classList.add('invalid');
  errorEl.textContent = message;
  errorEl.classList.add('visible');
}

function clearError(inputEl, errorEl) {
  inputEl.classList.remove('invalid');
  errorEl.textContent = '';
  errorEl.classList.remove('visible');
}

emailInput.addEventListener('input', () => clearError(emailInput, emailError));
passwordInput.addEventListener('input', () => clearError(passwordInput, passwordError));

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email) {
    showError(emailInput, emailError, 'Email sekolah wajib diisi.');
    isValid = false;
  } else if (!SCHOOL_EMAIL_REGEX.test(email)) {
    showError(
      emailInput,
      emailError,
      'Gunakan email resmi yang berakhiran @maitreyawira-ds.sch.id.'
    );
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  if (!password) {
    showError(passwordInput, passwordError, 'Password wajib diisi.');
    isValid = false;
  } else if (!PASSWORD_REGEX.test(password)) {
    showError(
      passwordInput,
      passwordError,
      'Password minimal 8 karakter, mengandung huruf besar, huruf kecil, dan angka.'
    );
    isValid = false;
  } else {
    clearError(passwordInput, passwordError);
  }

  if (!isValid) return;

  const rawName = email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\d+/g, '').trim();
  const displayName = rawName
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ') || 'Pengguna';

  sessionStorage.setItem('userRole', activeRole);
  sessionStorage.setItem('userEmail', email);
  sessionStorage.setItem('userName', displayName);
  window.location.href = 'beranda.html';
});

