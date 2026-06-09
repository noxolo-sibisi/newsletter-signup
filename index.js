const signupCard = document.getElementById('signup-card');
const successCard = document.getElementById('success-card');
const emailInput = document.getElementById('email');
const errorSpan = document.getElementById('error-msg');
const subscribeBtn = document.getElementById('subscribe-btn');
const dismissBtn = document.getElementById('dismiss-btn');
const submittedEmailSpan = document.getElementById('submitted-email');


function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}


function showError(message) {
  errorSpan.style.display = 'block';
  errorSpan.textContent = message;
  emailInput.classList.add('error');
}


function hideError() {
  errorSpan.style.display = 'none';
  errorSpan.textContent = '';
  emailInput.classList.remove('error');
}


subscribeBtn.addEventListener('click', () => {
  const email = emailInput.value.trim();
  
  if (email === '') {
    showError('Email address is required');
    return;
  }
  
  if (!isValidEmail(email)) {
    showError('Valid email required (e.g., name@domain.com)');
    return;
  }
  
  submittedEmailSpan.textContent = email;
  signupCard.style.display = 'none';
  successCard.style.display = 'flex';
  hideError();
});


dismissBtn.addEventListener('click', () => {
  successCard.style.display = 'none';
  signupCard.style.display = 'flex';
  emailInput.value = '';
  hideError();
});


emailInput.addEventListener('input', () => {
  hideError();
});