/* ============================================================================
   Royal Spice — Core UI Utilities & Global Interactions
   ============================================================================ */
(function () {
  'use strict';

  const CART_KEY = 'royalSpiceCart';
  const PROMO_KEY = 'royalSpiceActivePromo';

  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartBadges();
  }

  function getCartCount() {
    return getCart().reduce(function (sum, item) {
      return sum + (Number(item.quantity) || 0);
    }, 0);
  }

  function formatCurrency(value) {
    const num = Number(value) || 0;
    return '$' + num.toFixed(2);
  }

  function updateCartBadges() {
    const count = getCartCount();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = String(count);
      el.setAttribute('aria-label', count + ' items in cart');
    });
  }

  function showToast(message, type) {
    const variant = type === 'error' ? 'is-error' : type === 'success' ? 'is-success' : '';
    let container = document.querySelector('.rs-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'rs-toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    const iconClass =
      type === 'error'
        ? 'fa-solid fa-circle-exclamation'
        : type === 'success'
        ? 'fa-solid fa-circle-check'
        : 'fa-solid fa-bell';

    const toast = document.createElement('div');
    toast.className = 'rs-toast ' + variant;
    toast.setAttribute('role', 'status');

    const icon = document.createElement('i');
    icon.className = iconClass;
    icon.setAttribute('aria-hidden', 'true');

    const text = document.createElement('div');
    text.textContent = message;

    toast.appendChild(icon);
    toast.appendChild(text);
    container.appendChild(toast);

    requestAnimationFrame(function () {
      toast.classList.add('is-visible');
    });

    window.setTimeout(function () {
      toast.classList.remove('is-visible');
      window.setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 280);
    }, 3200);
  }

  function initPreloader() {
    const preloader = document.querySelector('.rs-preloader');
    if (!preloader) return;
    const hide = function () {
      preloader.classList.add('is-hidden');
      window.setTimeout(function () {
        if (preloader.parentNode) {
          preloader.parentNode.removeChild(preloader);
        }
      }, 420);
    };
    if (document.readyState === 'complete') {
      window.setTimeout(hide, 180);
    } else {
      window.addEventListener('load', function () {
        window.setTimeout(hide, 180);
      });
      window.setTimeout(hide, 900);
    }
  }

  function initNavbarState() {
    const navbar = document.querySelector('.rs-navbar');
    if (!navbar) return;
    const onScroll = function () {
      navbar.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.rs-nav-links .nav-link').forEach(function (link) {
      const href = (link.getAttribute('href') || '').toLowerCase();
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  function initBackToTop() {
    let btn = document.querySelector('.rs-back-top');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rs-back-top';
      btn.setAttribute('aria-label', 'Back to top');
      btn.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
      document.body.appendChild(btn);
    }

    const toggle = function () {
      btn.classList.toggle('is-visible', window.scrollY > 360);
    };

    window.addEventListener('scroll', toggle, { passive: true });
    toggle();

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initScrollReveal() {
    const nodes = document.querySelectorAll('.rs-reveal');
    if (!nodes.length) return;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) {
        n.classList.add('is-revealed');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  function initPageTransitions() {
    document.querySelectorAll('a[href]').forEach(function (link) {
      const href = link.getAttribute('href') || '';
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('http') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        link.hasAttribute('download') ||
        link.getAttribute('target') === '_blank'
      ) {
        return;
      }

      link.addEventListener('click', function (evt) {
        if (evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey) return;
        const target = href.split('#')[0];
        const current = window.location.pathname.split('/').pop() || 'index.html';
        if (!target || target === current) return;
        evt.preventDefault();
        document.body.classList.add('page-leaving');
        window.setTimeout(function () {
          window.location.href = href;
        }, 160);
      });
    });

    window.addEventListener('pageshow', function () {
      document.body.classList.remove('page-leaving');
    });
  }

  function initQuickSearch() {
    const triggers = document.querySelectorAll('[data-open-search]');
    if (!triggers.length) return;

    let overlay = document.getElementById('rsSearchOverlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'rsSearchOverlay';
      overlay.className = 'rs-search-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Search Royal Spice Menu');
      overlay.innerHTML =
        '<div class="rs-search-modal">' +
        '  <div class="d-flex justify-content-between align-items-center mb-3">' +
        '    <h3 class="h4 mb-0">Search the Royal Menu</h3>' +
        '    <button type="button" class="rs-icon-btn" id="rsSearchClose" aria-label="Close search"><i class="fa-solid fa-xmark"></i></button>' +
        '  </div>' +
        '  <form id="rsQuickSearchForm" class="d-flex gap-2 mb-3">' +
        '    <div class="rs-search-wrap flex-grow-1">' +
        '      <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>' +
        '      <input type="search" id="rsQuickSearchInput" class="rs-input" placeholder="Search biryani, paneer, tandoori, gulab jamun..." autocomplete="off">' +
        '    </div>' +
        '    <button type="submit" class="btn-rs-gold">Search</button>' +
        '  </form>' +
        '  <div id="rsQuickSearchResults" class="d-flex flex-column gap-2"></div>' +
        '</div>';
      document.body.appendChild(overlay);
    }

    const input = document.getElementById('rsQuickSearchInput');
    const resultsBox = document.getElementById('rsQuickSearchResults');
    const closeBtn = document.getElementById('rsSearchClose');
    const form = document.getElementById('rsQuickSearchForm');

    const close = function () {
      overlay.classList.remove('is-open');
    };

    const renderMatches = function (query) {
      const q = (query || '').trim().toLowerCase();
      resultsBox.innerHTML = '';
      if (!window.RoyalSpiceMenuData || !q) {
        resultsBox.innerHTML =
          '<p class="small text-muted-rs mb-0">Popular searches: ' +
          '<a href="menu.html?q=Biryani">Biryani</a> · ' +
          '<a href="menu.html?q=Butter">Butter Chicken</a> · ' +
          '<a href="menu.html?q=Tandoori">Tandoori</a> · ' +
          '<a href="menu.html?q=Paneer">Paneer</a> · ' +
          '<a href="menu.html?q=Gulab">Gulab Jamun</a>' +
          '</p>';
        return;
      }

      const matches = window.RoyalSpiceMenuData.filter(function (item) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }).slice(0, 5);

      if (!matches.length) {
        resultsBox.innerHTML = '<p class="small text-muted-rs mb-0">No dishes matched "' + q.replace(/[<>&"']/g, '') + '".</p>';
        return;
      }

      matches.forEach(function (dish) {
        const row = document.createElement('a');
        row.href = 'menu.html?q=' + encodeURIComponent(dish.name);
        row.className = 'd-flex justify-content-between align-items-center p-2 rounded border text-decoration-none';
        row.style.borderColor = 'rgba(212,175,95,0.2)';
        row.style.background = 'rgba(8,14,28,0.55)';
        row.innerHTML =
          '<div>' +
          '  <div class="text-ivory fw-semibold small">' + dish.name + '</div>' +
          '  <div class="text-muted-rs" style="font-size:0.78rem">' + dish.category + '</div>' +
          '</div>' +
          '<div class="text-gold fw-semibold tabular-nums small">' + formatCurrency(dish.price) + '</div>';
        resultsBox.appendChild(row);
      });
    };

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        overlay.classList.add('is-open');
        renderMatches(input.value);
        window.setTimeout(function () {
          input.focus();
        }, 120);
      });
    });

    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', function (evt) {
      if (evt.target === overlay) close();
    });
    document.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape' && overlay.classList.contains('is-open')) {
        close();
      }
    });

    input.addEventListener('input', function () {
      renderMatches(input.value);
    });

    form.addEventListener('submit', function (evt) {
      evt.preventDefault();
      const q = input.value.trim();
      window.location.href = q ? 'menu.html?q=' + encodeURIComponent(q) : 'menu.html';
    });
  }

  function initGallery() {
    const tiles = document.querySelectorAll('[data-gallery-item]');
    const filterButtons = document.querySelectorAll('[data-gallery-filter]');
    const lightbox = document.getElementById('rsGalleryLightbox');

    if (filterButtons.length && tiles.length) {
      filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const cat = btn.getAttribute('data-gallery-filter');
          filterButtons.forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          tiles.forEach(function (tile) {
            const tileCat = tile.getAttribute('data-category');
            const wrapper = tile.closest('[data-gallery-col]') || tile;
            const visible = cat === 'All' || tileCat === cat;
            wrapper.classList.toggle('d-none', !visible);
          });
        });
      });
    }

    if (lightbox && tiles.length) {
      const img = document.getElementById('rsLightboxImg');
      const title = document.getElementById('rsLightboxTitle');
      const caption = document.getElementById('rsLightboxCaption');
      const closeBtn = document.getElementById('rsLightboxClose');

      const close = function () {
        lightbox.classList.remove('is-open');
      };

      tiles.forEach(function (tile) {
        const openTile = function () {
          img.src = tile.getAttribute('data-image') || '';
          img.alt = tile.getAttribute('data-title') || 'Royal Spice dish';
          title.textContent = tile.getAttribute('data-title') || '';
          caption.textContent = tile.getAttribute('data-caption') || '';
          lightbox.classList.add('is-open');
        };
        tile.addEventListener('click', openTile);
        tile.addEventListener('keydown', function (evt) {
          if (evt.key === 'Enter' || evt.key === ' ') {
            evt.preventDefault();
            openTile();
          }
        });
      });

      if (closeBtn) closeBtn.addEventListener('click', close);
      lightbox.addEventListener('click', function (evt) {
        if (evt.target === lightbox) close();
      });
      document.addEventListener('keydown', function (evt) {
        if (evt.key === 'Escape' && lightbox.classList.contains('is-open')) close();
      });
    }
  }

  function initPromoButtons() {
    document.querySelectorAll('[data-copy-promo]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const code = btn.getAttribute('data-copy-promo') || '';
        if (!code) return;
        localStorage.setItem(PROMO_KEY, code);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(function () {});
        }
        showToast('Promo code ' + code + ' saved and ready for checkout.', 'success');
      });
    });
  }

  function initImageFallbacks() {
    document.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = 'true';
        const fallback = document.createElement('div');
        fallback.className = 'rs-img-fallback';
        fallback.textContent = img.getAttribute('alt') || 'Royal Spice';
        img.replaceWith(fallback);
      });
    });
  }

  window.RoyalSpice = {
    CART_KEY: CART_KEY,
    PROMO_KEY: PROMO_KEY,
    getCart: getCart,
    saveCart: saveCart,
    getCartCount: getCartCount,
    updateCartBadges: updateCartBadges,
    formatCurrency: formatCurrency,
    showToast: showToast,
  };

  window.addEventListener('storage', function (evt) {
    if (evt.key === CART_KEY) {
      updateCartBadges();
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    initPreloader();
    initNavbarState();
    updateCartBadges();
    initBackToTop();
    initScrollReveal();
    initPageTransitions();
    initQuickSearch();
    initGallery();
    initPromoButtons();
    initImageFallbacks();

    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });
})();
