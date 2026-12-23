/* ============================================================================
   Royal Spice — Form Validation Utilities
   ============================================================================ */
(function () {
  'use strict';

  function setError(field, message) {
    if (!field) return false;
    field.classList.add('is-invalid');
    const errorEl = field.parentElement
      ? field.parentElement.querySelector('.rs-error-text')
      : null;
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.style.display = 'block';
    }
    return false;
  }

  function clearError(field) {
    if (!field) return true;
    field.classList.remove('is-invalid');
    const errorEl = field.parentElement
      ? field.parentElement.querySelector('.rs-error-text')
      : null;
    if (errorEl) {
      errorEl.style.display = 'none';
    }
    return true;
  }

  function validateName(field, label) {
    const val = (field.value || '').trim();
    if (val.length < 2) {
      return setError(field, 'Please enter a valid ' + (label || 'name') + ' (at least 2 characters).');
    }
    return clearError(field);
  }

  function validateEmail(field) {
    const val = (field.value || '').trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(val)) {
      return setError(field, 'Please enter a valid email address.');
    }
    return clearError(field);
  }

  function validatePhone(field) {
    const val = (field.value || '').replace(/[^\d+]/g, '');
    if (val.length < 8 || val.length > 15) {
      return setError(field, 'Please enter a valid phone number (8 to 15 digits).');
    }
    return clearError(field);
  }

  function validateRequired(field, message) {
    const val = (field.value || '').trim();
    if (!val) {
      return setError(field, message || 'This field is required.');
    }
    return clearError(field);
  }

  function validateFutureDate(field) {
    const val = (field.value || '').trim();
    if (!val) {
      return setError(field, 'Please select a reservation date.');
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(val + 'T00:00:00');
    if (isNaN(chosen.getTime()) || chosen < today) {
      return setError(field, 'Please choose today or a future date.');
    }
    return clearError(field);
  }

  function validateGuestCount(field) {
    const count = Number(field.value);
    if (!Number.isFinite(count) || count < 1 || count > 20) {
      return setError(field, 'Guest count must be between 1 and 20.');
    }
    return clearError(field);
  }

  function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const nameField = document.getElementById('contactName');
    const emailField = document.getElementById('contactEmail');
    const phoneField = document.getElementById('contactPhone');
    const subjectField = document.getElementById('contactSubject');
    const messageField = document.getElementById('contactMessage');
    const successBox = document.getElementById('contactSuccess');

    [nameField, emailField, phoneField, subjectField, messageField].forEach(function (field) {
      if (!field) return;
      field.addEventListener('input', function () {
        clearError(field);
      });
    });

    form.addEventListener('submit', function (evt) {
      evt.preventDefault();
      let valid = true;
      valid = validateName(nameField, 'full name') && valid;
      valid = validateEmail(emailField) && valid;
      if (phoneField && phoneField.value.trim()) {
        valid = validatePhone(phoneField) && valid;
      }
      valid = validateRequired(subjectField, 'Please enter a subject.') && valid;
      if ((messageField.value || '').trim().length < 10) {
        valid = setError(messageField, 'Please write a message of at least 10 characters.') && valid;
      } else {
        clearError(messageField);
      }

      if (!valid) {
        if (window.RoyalSpice) {
          window.RoyalSpice.showToast('Please check the highlighted fields and try again.', 'error');
        }
        return;
      }

      const messages = JSON.parse(localStorage.getItem('royalSpiceInquiries') || '[]');
      messages.unshift({
        id: 'INQ-' + Date.now().toString().slice(-6),
        name: nameField.value.trim(),
        email: emailField.value.trim(),
        phone: phoneField ? phoneField.value.trim() : '',
        subject: subjectField.value.trim(),
        message: messageField.value.trim(),
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('royalSpiceInquiries', JSON.stringify(messages.slice(0, 12)));

      if (successBox) {
        successBox.classList.remove('d-none');
        successBox.querySelector('[data-inquiry-name]').textContent = nameField.value.trim();
      }
      form.reset();
      if (window.RoyalSpice) {
        window.RoyalSpice.showToast('Thank you for writing to Royal Spice. We will respond shortly.', 'success');
      }
    });
  }

  window.RSValidation = {
    setError: setError,
    clearError: clearError,
    validateName: validateName,
    validateEmail: validateEmail,
    validatePhone: validatePhone,
    validateRequired: validateRequired,
    validateFutureDate: validateFutureDate,
    validateGuestCount: validateGuestCount,
  };

  document.addEventListener('DOMContentLoaded', initContactForm);
})();
