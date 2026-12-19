const otpBoxes = Array.from(document.querySelectorAll('.otp-box'));
const otpForm = document.getElementById('otpForm');
const otpError = document.getElementById('otpError');
const otpStatus = document.getElementById('otpStatus');
const resendBtn = document.getElementById('resendBtn');

let countdownSeconds = 180; // 03:00
let timerId = null;

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function startCountdown() {
  clearInterval(timerId);
  countdownSeconds = 180;
  resendBtn.disabled = true;
  resendBtn.textContent = `Kirim Ulang (${formatTime(countdownSeconds)})`;

  timerId = setInterval(() => {
    countdownSeconds -= 1;
    if (countdownSeconds <= 0) {
      clearInterval(timerId);
      resendBtn.disabled = false;
      resendBtn.textContent = 'Kirim Ulang';
    } else {
      resendBtn.textContent = `Kirim Ulang (${formatTime(countdownSeconds)})`;
    }
  }, 1000);
}

function clearOtpError() {
  otpError.textContent = '';
  otpError.classList.remove('visible');
  otpBoxes.forEach((box) => box.classList.remove('invalid'));
}

otpBoxes.forEach((box, idx) => {
  box.addEventListener('input', (e) => {
    clearOtpError();
    const digits = e.target.value.replace(/\D/g, '');
    e.target.value = digits.slice(0, 1);

    if (e.target.value && idx < otpBoxes.length - 1) {
      otpBoxes[idx + 1].focus();
    }
  });

  box.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !box.value && idx > 0) {
      otpBoxes[idx - 1].focus();
    }
  });

  box.addEventListener('paste', (e) => {
    e.preventDefault();
    clearOtpError();
    const pasted = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 4);
    pasted.split('').forEach((char, i) => {
      if (otpBoxes[i]) otpBoxes[i].value = char;
    });
    const nextIdx = Math.min(pasted.length, otpBoxes.length - 1);
    otpBoxes[nextIdx].focus();
  });
});

otpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const code = otpBoxes.map((b) => b.value).join('');

  if (code.length < 4) {
    otpBoxes.forEach((b) => {
      if (!b.value) b.classList.add('invalid');
    });
    otpError.textContent = 'Masukkan 4 digit kode OTP.';
    otpError.classList.add('visible');
    return;
  }

  clearOtpError();
  window.location.href = 'password-baru.html';
});

resendBtn.addEventListener('click', () => {
  if (resendBtn.disabled) return;
  otpBoxes.forEach((b) => (b.value = ''));
  otpBoxes[0].focus();
  clearOtpError();
  otpStatus.textContent = 'Kode OTP baru telah dikirim ulang ke email Anda.';
  otpStatus.classList.add('visible');
  startCountdown();
});

startCountdown();