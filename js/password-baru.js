const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

const resetPasswordForm = document.getElementById('resetPasswordForm');
const newPasswordInput = document.getElementById('newPasswordInput');
const confirmPasswordInput = document.getElementById('confirmPasswordInput');
const newPasswordError = document.getElementById('newPasswordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');
const resetStatus = document.getElementById('resetStatus');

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

newPasswordInput.addEventListener('input', () => clearError(newPasswordInput, newPasswordError));
confirmPasswordInput.addEventListener('input', () => clearError(confirmPasswordInput, confirmPasswordError));

resetPasswordForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let isValid = true;
  const newPass = newPasswordInput.value;
  const confirmPass = confirmPasswordInput.value;

  if (!newPass) {
    showError(newPasswordInput, newPasswordError, 'Password baru wajib diisi.');
    isValid = false;
  } else if (!PASSWORD_REGEX.test(newPass)) {
    showError(
      newPasswordInput,
      newPasswordError,
      'Password minimal 8 karakter, mengandung huruf besar, huruf kecil, dan angka.'
    );
    isValid = false;
  } else {
    clearError(newPasswordInput, newPasswordError);
  }

  if (!confirmPass) {
    showError(confirmPasswordInput, confirmPasswordError, 'Konfirmasi password wajib diisi.');
    isValid = false;
  } else if (newPass !== confirmPass) {
    showError(confirmPasswordInput, confirmPasswordError, 'Konfirmasi password tidak cocok.');
    isValid = false;
  } else {
    clearError(confirmPasswordInput, confirmPasswordError);
  }

  if (!isValid) return;

  resetStatus.textContent = 'Password baru berhasil disimpan! Mengalihkan ke halaman login...';
  resetStatus.classList.add('visible');

  setTimeout(() => {
    window.location.href = 'login.html';
  }, 1500);
});