/* ==========================================================================
   TechNova — Form Validation (Newsletter & Contact Form)
   ========================================================================== */

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  const input = document.getElementById('newsletterEmail');
  const feedback = document.getElementById('newsletterFeedback');
  if (!form || !input || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = input.value.trim();

    if (!isValidEmail(email)) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.className = 'form-feedback form-feedback--error';
      input.focus();
      return;
    }

    feedback.textContent = 'Subscribed to demo updates! (Frontend simulation only — no email stored.)';
    feedback.className = 'form-feedback form-feedback--success';
    input.value = '';
    if (typeof window.showToast === 'function') {
      window.showToast('Demo newsletter subscription validated!', 'success');
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('contactFeedback');
  if (!form || !feedback) return;

  const nameEl = document.getElementById('contactName');
  const emailEl = document.getElementById('contactEmail');
  const phoneEl = document.getElementById('contactPhone');
  const subjectEl = document.getElementById('contactSubject');
  const messageEl = document.getElementById('contactMessage');

  const clearErrors = () => {
    [nameEl, emailEl, phoneEl, subjectEl, messageEl].forEach((el) => {
      el?.classList.remove('is-invalid');
    });
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const errors = [];
    if (nameEl.value.trim().length < 2) {
      nameEl.classList.add('is-invalid');
      errors.push('full name');
    }
    if (!isValidEmail(emailEl.value)) {
      emailEl.classList.add('is-invalid');
      errors.push('valid email');
    }
    if (!isValidPhone(phoneEl.value)) {
      phoneEl.classList.add('is-invalid');
      errors.push('valid phone number');
    }
    if (subjectEl.value.trim().length < 3) {
      subjectEl.classList.add('is-invalid');
      errors.push('subject');
    }
    if (messageEl.value.trim().length < 10) {
      messageEl.classList.add('is-invalid');
      errors.push('message (min 10 characters)');
    }

    if (errors.length > 0) {
      feedback.textContent = `Please provide a valid ${errors.join(', ')}.`;
      feedback.className = 'form-feedback form-feedback--error';
      return;
    }

    feedback.textContent = 'Form validated! Note: This is a frontend demo, so no message was sent to a backend server.';
    feedback.className = 'form-feedback form-feedback--success';
    form.reset();
    if (typeof window.showToast === 'function') {
      window.showToast('Demo inquiry validated locally.', 'success');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNewsletterForm();
  initContactForm();
});
