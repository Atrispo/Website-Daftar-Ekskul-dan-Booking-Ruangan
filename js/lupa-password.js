const SCHOOL_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@maitreyawira-ds\.sch\.id$/i;

const forgotForm = document.getElementById('forgotForm');
const resetEmailInput = document.getElementById('resetEmailInput');
const resetError = document.getElementById('resetError');

function showError(message) {
  resetEmailInput.classList.add('invalid');
  resetError.textContent = message;
  resetError.classList.add('visible');
}

function clearError() {
  resetEmailInput.classList.remove('invalid');
  resetError.textContent = '';
  resetError.classList.remove('visible');
}

resetEmailInput.addEventListener('input', clearError);

forgotForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = resetEmailInput.value.trim();

  if (!email) {
    showError('Email sekolah wajib diisi.');
    return;
  }

  if (!SCHOOL_EMAIL_REGEX.test(email)) {
    showError('Gunakan email resmi yang berakhiran @maitreyawira-ds.sch.id.');
    return;
  }

  clearError();
  sessionStorage.setItem('resetEmail', email);
  window.location.href = 'otp.html';
});