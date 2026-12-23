/* ============================================================================
   Royal Spice — Online Ordering Cart & Checkout (Local Storage)
   ============================================================================ */
(function () {
  'use strict';

  const ORDERS_KEY = 'royalSpiceOrders';
  const PROMO_CODES = {
    ROYAL20: { percent: 20, label: '20% off your royal feast' },
    FEAST15: { percent: 15, label: '15% off dinner orders' },
    WELCOME10: { percent: 10, label: '10% welcome discount' },
  };
  const TAX_RATE = 0.08;
  const FREE_DELIVERY_THRESHOLD = 50;
  const DELIVERY_FEE = 4.5;

  function getOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function calculateTotals(items, promoCode) {
    const subtotal = items.reduce(function (sum, item) {
      return sum + (Number(item.price) || 0) * (Number(item.quantity) || 0);
    }, 0);

    const promo = promoCode ? PROMO_CODES[promoCode.toUpperCase()] : null;
    const discount = promo ? subtotal * (promo.percent / 100) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const tax = afterDiscount * TAX_RATE;
    const delivery = afterDiscount === 0 || afterDiscount >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = afterDiscount + tax + delivery;

    return {
      subtotal: subtotal,
      discount: discount,
      promo: promo,
      tax: tax,
      delivery: delivery,
      total: total,
    };
  }

  function initCartPage() {
    const itemsContainer = document.getElementById('cartItemsContainer');
    const emptyState = document.getElementById('cartEmptyState');
    const cartLayout = document.getElementById('cartActiveLayout');
    const subtotalEl = document.getElementById('summarySubtotal');
    const discountRow = document.getElementById('summaryDiscountRow');
    const discountEl = document.getElementById('summaryDiscount');
    const taxEl = document.getElementById('summaryTax');
    const deliveryEl = document.getElementById('summaryDelivery');
    const totalEl = document.getElementById('summaryTotal');
    const freeDeliveryHint = document.getElementById('freeDeliveryHint');
    const promoInput = document.getElementById('promoCodeInput');
    const applyPromoBtn = document.getElementById('applyPromoBtn');
    const promoStatus = document.getElementById('promoStatusText');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const checkoutForm = document.getElementById('checkoutForm');
    const confirmationPanel = document.getElementById('orderConfirmationPanel');
    const recentOrdersWrap = document.getElementById('recentOrdersList');

    if (!itemsContainer || !window.RoyalSpice) return;

    let activePromo = localStorage.getItem(window.RoyalSpice.PROMO_KEY) || '';
    if (promoInput && activePromo) {
      promoInput.value = activePromo;
    }

    function renderRecentOrders() {
      if (!recentOrdersWrap) return;
      const orders = getOrders();
      if (!orders.length) {
        recentOrdersWrap.innerHTML = '<p class="small text-muted-rs mb-0">No previous orders saved in this browser yet.</p>';
        return;
      }
      recentOrdersWrap.innerHTML = '';
      orders.slice(0, 4).forEach(function (order) {
        const card = document.createElement('div');
        card.className = 'rs-booking-item';
        card.innerHTML =
          '<div>' +
          '  <div class="text-ivory fw-semibold">' + order.orderId + ' · ' + order.customerName + '</div>' +
          '  <div class="small text-muted-rs">' + order.itemCount + ' item(s) · ' + order.fulfillment + ' · ' + order.dateLabel + '</div>' +
          '</div>' +
          '<div class="text-gold fw-bold tabular-nums">' + window.RoyalSpice.formatCurrency(order.total) + '</div>';
        recentOrdersWrap.appendChild(card);
      });
    }

    function renderCart() {
      const items = window.RoyalSpice.getCart();
      const hasItems = items.length > 0;

      if (emptyState) emptyState.classList.toggle('d-none', hasItems);
      if (cartLayout) cartLayout.classList.toggle('d-none', !hasItems);

      itemsContainer.innerHTML = '';

      if (hasItems) {
        items.forEach(function (item) {
          const row = document.createElement('div');
          row.className = 'rs-cart-item';
          row.innerHTML =
            '<img src="' + item.image + '" alt="' + item.name + '" class="rs-cart-thumb" />' +
            '<div class="rs-cart-info">' +
            '  <div class="text-gold small">' + item.category + '</div>' +
            '  <div class="font-display fs-4 text-ivory lh-sm">' + item.name + '</div>' +
            '  <div class="small text-muted-rs tabular-nums">' + window.RoyalSpice.formatCurrency(item.price) + ' each</div>' +
            '</div>' +
            '<div class="rs-cart-qty">' +
            '  <div class="rs-qty-control" role="group" aria-label="Quantity for ' + item.name + '">' +
            '    <button type="button" class="rs-qty-btn" data-qty-dec="' + item.id + '" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>' +
            '    <span class="rs-qty-val">' + item.quantity + '</span>' +
            '    <button type="button" class="rs-qty-btn" data-qty-inc="' + item.id + '" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>' +
            '  </div>' +
            '</div>' +
            '<div class="rs-cart-line-price rs-price tabular-nums">' + window.RoyalSpice.formatCurrency(item.price * item.quantity) + '</div>' +
            '<button type="button" class="rs-icon-btn rs-cart-remove" data-remove-item="' + item.id + '" aria-label="Remove ' + item.name + '">' +
            '  <i class="fa-regular fa-trash-can"></i>' +
            '</button>';

          itemsContainer.appendChild(row);
        });

        itemsContainer.querySelectorAll('[data-qty-dec]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const id = btn.getAttribute('data-qty-dec');
            const cart = window.RoyalSpice.getCart();
            const target = cart.find(function (c) { return c.id === id; });
            if (!target) return;
            target.quantity -= 1;
            const next = target.quantity <= 0 ? cart.filter(function (c) { return c.id !== id; }) : cart;
            window.RoyalSpice.saveCart(next);
            renderCart();
          });
        });

        itemsContainer.querySelectorAll('[data-qty-inc]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const id = btn.getAttribute('data-qty-inc');
            const cart = window.RoyalSpice.getCart();
            const target = cart.find(function (c) { return c.id === id; });
            if (!target) return;
            target.quantity += 1;
            window.RoyalSpice.saveCart(cart);
            renderCart();
          });
        });

        itemsContainer.querySelectorAll('[data-remove-item]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const id = btn.getAttribute('data-remove-item');
            const cart = window.RoyalSpice.getCart().filter(function (c) { return c.id !== id; });
            window.RoyalSpice.saveCart(cart);
            window.RoyalSpice.showToast('Item removed from cart.');
            renderCart();
          });
        });
      }

      const totals = calculateTotals(items, activePromo);
      if (subtotalEl) subtotalEl.textContent = window.RoyalSpice.formatCurrency(totals.subtotal);
      if (taxEl) taxEl.textContent = window.RoyalSpice.formatCurrency(totals.tax);
      if (deliveryEl) {
        deliveryEl.textContent = totals.delivery === 0 ? 'Free' : window.RoyalSpice.formatCurrency(totals.delivery);
      }
      if (totalEl) totalEl.textContent = window.RoyalSpice.formatCurrency(totals.total);

      if (discountRow && discountEl) {
        discountRow.classList.toggle('d-none', totals.discount <= 0);
        discountEl.textContent = '-' + window.RoyalSpice.formatCurrency(totals.discount);
      }

      if (promoStatus) {
        if (totals.promo) {
          promoStatus.textContent = 'Applied ' + activePromo.toUpperCase() + ': ' + totals.promo.label + '.';
          promoStatus.style.color = '#6dd4a5';
        } else if (activePromo) {
          promoStatus.textContent = 'Code not recognized. Try ROYAL20, FEAST15, or WELCOME10.';
          promoStatus.style.color = '#f29494';
        } else {
          promoStatus.textContent = 'Available codes: ROYAL20, FEAST15, WELCOME10';
          promoStatus.style.color = '';
        }
      }

      if (freeDeliveryHint) {
        const afterDisc = Math.max(0, totals.subtotal - totals.discount);
        if (afterDisc >= FREE_DELIVERY_THRESHOLD) {
          freeDeliveryHint.textContent = 'Your order qualifies for complimentary royal delivery.';
        } else {
          const remaining = FREE_DELIVERY_THRESHOLD - afterDisc;
          freeDeliveryHint.textContent = 'Add ' + window.RoyalSpice.formatCurrency(remaining) + ' more for free delivery.';
        }
      }
    }

    if (applyPromoBtn && promoInput) {
      applyPromoBtn.addEventListener('click', function () {
        const code = promoInput.value.trim().toUpperCase();
        activePromo = code;
        if (PROMO_CODES[code]) {
          localStorage.setItem(window.RoyalSpice.PROMO_KEY, code);
          window.RoyalSpice.showToast('Promo code ' + code + ' applied.', 'success');
        } else if (code) {
          localStorage.removeItem(window.RoyalSpice.PROMO_KEY);
          window.RoyalSpice.showToast('Invalid promo code. Try ROYAL20.', 'error');
        } else {
          localStorage.removeItem(window.RoyalSpice.PROMO_KEY);
        }
        renderCart();
      });
    }

    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', function () {
        window.RoyalSpice.saveCart([]);
        window.RoyalSpice.showToast('Shopping cart cleared.');
        renderCart();
      });
    }

    if (checkoutForm) {
      checkoutForm.addEventListener('submit', function (evt) {
        evt.preventDefault();
        const items = window.RoyalSpice.getCart();
        if (!items.length) {
          window.RoyalSpice.showToast('Your cart is empty. Add dishes from the menu first.', 'error');
          return;
        }

        const nameField = document.getElementById('checkoutName');
        const emailField = document.getElementById('checkoutEmail');
        const phoneField = document.getElementById('checkoutPhone');
        const addressField = document.getElementById('checkoutAddress');
        const fulfillmentField = document.getElementById('checkoutFulfillment');
        const paymentField = document.getElementById('checkoutPayment');
        const notesField = document.getElementById('checkoutNotes');

        let valid = true;
        if (window.RSValidation) {
          valid = window.RSValidation.validateName(nameField, 'full name') && valid;
          valid = window.RSValidation.validateEmail(emailField) && valid;
          valid = window.RSValidation.validatePhone(phoneField) && valid;
          if (fulfillmentField.value === 'Delivery') {
            valid = window.RSValidation.validateRequired(addressField, 'Please enter your delivery address.') && valid;
          } else {
            window.RSValidation.clearError(addressField);
          }
        }

        if (!valid) {
          window.RoyalSpice.showToast('Please complete all required checkout fields.', 'error');
          return;
        }

        const totals = calculateTotals(items, activePromo);
        const orderId = 'RS-' + Math.floor(100000 + Math.random() * 900000);
        const orderRecord = {
          orderId: orderId,
          customerName: nameField.value.trim(),
          email: emailField.value.trim(),
          phone: phoneField.value.trim(),
          address: addressField.value.trim() || 'In-Restaurant Pickup',
          fulfillment: fulfillmentField.value,
          payment: paymentField.value,
          notes: notesField ? notesField.value.trim() : '',
          items: items,
          itemCount: items.reduce(function (s, i) { return s + i.quantity; }, 0),
          total: totals.total,
          dateLabel: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
        };

        const existingOrders = getOrders();
        existingOrders.unshift(orderRecord);
        localStorage.setItem(ORDERS_KEY, JSON.stringify(existingOrders.slice(0, 10)));

        window.RoyalSpice.saveCart([]);
        localStorage.removeItem(window.RoyalSpice.PROMO_KEY);
        activePromo = '';
        checkoutForm.reset();

        if (confirmationPanel) {
          confirmationPanel.classList.remove('d-none');
          confirmationPanel.querySelector('[data-order-id]').textContent = orderRecord.orderId;
          confirmationPanel.querySelector('[data-order-name]').textContent = orderRecord.customerName;
          confirmationPanel.querySelector('[data-order-total]').textContent = window.RoyalSpice.formatCurrency(orderRecord.total);
          confirmationPanel.querySelector('[data-order-mode]').textContent = orderRecord.fulfillment;
          confirmationPanel.querySelector('[data-order-eta]').textContent =
            orderRecord.fulfillment === 'Delivery' ? '35–45 minutes' : '20–25 minutes';
          confirmationPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        renderCart();
        renderRecentOrders();
        window.RoyalSpice.showToast('Order ' + orderRecord.orderId + ' confirmed!', 'success');
      });
    }

    renderCart();
    renderRecentOrders();
  }

  document.addEventListener('DOMContentLoaded', initCartPage);
})();
