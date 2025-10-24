const form = document.getElementById('signupForm');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const email = document.getElementById('email');
const strengthBar = document.querySelector('.strength-bar');
const toast = document.getElementById('toast');

// Toast function
function showToast(message) {
  toast.textContent = message;
  toast.style.opacity = 1;
  toast.style.transform = 'translateX(-50%) translateY(0)';
  setTimeout(() => {
    toast.style.opacity = 0;
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 3000);
}

// Password strength check
password.addEventListener('input', () => {
  const val = password.value;
  let strength = 0;

  if (val.length >= 6) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[@$!%*?&]/.test(val)) strength++;

  switch (strength) {
    case 0:
    case 1:
      strengthBar.style.width = '25%';
      strengthBar.style.background = '#ff4d4d';
      break;
    case 2:
      strengthBar.style.width = '50%';
      strengthBar.style.background = '#ffb84d';
      break;
    case 3:
      strengthBar.style.width = '75%';
      strengthBar.style.background = '#fff44d';
      break;
    case 4:
      strengthBar.style.width = '100%';
      strengthBar.style.background = '#00bfa6';
      break;
  }
});

// Real-time email validation
email.addEventListener('input', () => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email.value)) {
    email.style.borderColor = '#ff4d4d';
  } else {
    email.style.borderColor = '#00bfa6';
  }
});

// Form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const terms = document.getElementById('terms').checked;

  if (!fullName || !email.value || !password.value || !confirmPassword.value) {
    showToast("Please fill in all fields.");
    return;
  }

  if (password.value !== confirmPassword.value) {
    showToast("Passwords do not match!");
    return;
  }

  if (!terms) {
    showToast("You must agree to the Terms & Conditions.");
    return;
  }

  showToast("Account Created Successfully!");
  form.reset();
  strengthBar.style.width = '0%';
});
