/* ============================================================================
   Royal Spice — Table Reservation Booking & Local Storage History
   ============================================================================ */
(function () {
  'use strict';

  const RESERVATIONS_KEY = 'royalSpiceReservations';

  function getReservations() {
    try {
      const raw = localStorage.getItem(RESERVATIONS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveReservations(list) {
    localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(list));
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return '';
    const d = new Date(isoDate + 'T00:00:00');
    if (isNaN(d.getTime())) return isoDate;
    return d.toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  function initReservationPage() {
    const form = document.getElementById('reservationForm');
    const listContainer = document.getElementById('savedReservationsList');
    const confirmCard = document.getElementById('reservationConfirmation');
    const dateField = document.getElementById('resDate');

    if (!form) return;

    // Set minimum date to today
    if (dateField) {
      const now = new Date();
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      const todayIso = yyyy + '-' + mm + '-' + dd;
      dateField.min = todayIso;
      if (!dateField.value) dateField.value = todayIso;
    }

    function renderSavedBookings() {
      if (!listContainer) return;
      const list = getReservations();
      listContainer.innerHTML = '';

      if (!list.length) {
        listContainer.innerHTML =
          '<p class="small text-muted-rs mb-0">You have no saved reservations yet. Submit the form to reserve your table.</p>';
        return;
      }

      list.forEach(function (booking) {
        const card = document.createElement('div');
        card.className = 'rs-booking-item';
        card.innerHTML =
          '<div>' +
          '  <div class="text-ivory fw-semibold">' + booking.name + ' · ' + booking.guests + ' Guest' + (booking.guests > 1 ? 's' : '') + '</div>' +
          '  <div class="small text-gold">' + formatDisplayDate(booking.date) + ' at ' + booking.time + '</div>' +
          '  <div class="small text-muted-rs">Ref: ' + booking.ref + (booking.seating ? ' · ' + booking.seating : '') + '</div>' +
          '</div>' +
          '<button type="button" class="btn-rs-outline btn-rs-sm" data-cancel-booking="' + booking.ref + '">Cancel</button>';

        card.querySelector('[data-cancel-booking]').addEventListener('click', function () {
          const updated = getReservations().filter(function (b) {
            return b.ref !== booking.ref;
          });
          saveReservations(updated);
          renderSavedBookings();
          if (window.RoyalSpice) {
            window.RoyalSpice.showToast('Reservation ' + booking.ref + ' has been cancelled.');
          }
        });

        listContainer.appendChild(card);
      });
    }

    form.addEventListener('submit', function (evt) {
      evt.preventDefault();

      const nameField = document.getElementById('resName');
      const emailField = document.getElementById('resEmail');
      const phoneField = document.getElementById('resPhone');
      const timeField = document.getElementById('resTime');
      const guestsField = document.getElementById('resGuests');
      const seatingField = document.getElementById('resSeating');
      const requestsField = document.getElementById('resRequests');

      let valid = true;
      if (window.RSValidation) {
        valid = window.RSValidation.validateName(nameField, 'full name') && valid;
        valid = window.RSValidation.validateEmail(emailField) && valid;
        valid = window.RSValidation.validatePhone(phoneField) && valid;
        valid = window.RSValidation.validateFutureDate(dateField) && valid;
        valid = window.RSValidation.validateRequired(timeField, 'Please choose a dining time.') && valid;
        valid = window.RSValidation.validateGuestCount(guestsField) && valid;
      }

      if (!valid) {
        if (window.RoyalSpice) {
          window.RoyalSpice.showToast('Please review the highlighted reservation details.', 'error');
        }
        return;
      }

      const booking = {
        ref: 'TBL-' + Math.floor(10000 + Math.random() * 90000),
        name: nameField.value.trim(),
        email: emailField.value.trim(),
        phone: phoneField.value.trim(),
        date: dateField.value,
        time: timeField.value,
        guests: Number(guestsField.value),
        seating: seatingField ? seatingField.value : 'Main Dining Hall',
        requests: requestsField ? requestsField.value.trim() : '',
        createdAt: new Date().toISOString(),
      };

      const existing = getReservations();
      existing.unshift(booking);
      saveReservations(existing.slice(0, 12));

      if (confirmCard) {
        confirmCard.classList.remove('d-none');
        confirmCard.querySelector('[data-res-ref]').textContent = booking.ref;
        confirmCard.querySelector('[data-res-name]').textContent = booking.name;
        confirmCard.querySelector('[data-res-when]').textContent =
          formatDisplayDate(booking.date) + ' at ' + booking.time;
        confirmCard.querySelector('[data-res-guests]').textContent =
          booking.guests + ' Guest' + (booking.guests > 1 ? 's' : '');
        confirmCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      form.reset();
      if (dateField) dateField.value = booking.date;
      renderSavedBookings();
      if (window.RoyalSpice) {
        window.RoyalSpice.showToast('Table confirmed! Reference ' + booking.ref + '.', 'success');
      }
    });

    renderSavedBookings();
  }

  document.addEventListener('DOMContentLoaded', initReservationPage);
})();
