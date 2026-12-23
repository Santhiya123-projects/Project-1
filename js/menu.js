/* ============================================================================
   Royal Spice — Complete Menu Catalog, Search, Filters & Add to Cart
   ============================================================================ */
(function () {
  'use strict';

  const MENU_ITEMS = [
    // Starters
    {
      id: 'st-01',
      name: 'Royal Tandoori Platter',
      category: 'Starters',
      price: 22.00,
      image: 'assets/images/tandoori-platter.jpg',
      description: 'Charcoal-grilled chicken tikka, lamb seekh kebabs, and saffron paneer served with mint chutney and pickled shallots.',
      dietary: 'Chef Signature',
      popular: true,
      special: true,
    },
    {
      id: 'st-02',
      name: 'Saffron Paneer Tikka',
      category: 'Starters',
      price: 15.50,
      image: 'assets/images/tandoori-platter.jpg',
      description: 'Cottage cheese cubes marinated in hung curd, Kashmiri saffron, and smoked cumin, blistered in a clay oven.',
      dietary: 'Vegetarian',
      popular: false,
      special: false,
    },
    {
      id: 'st-03',
      name: 'Awadhi Seekh Kebab',
      category: 'Starters',
      price: 17.00,
      image: 'assets/images/tandoori-platter.jpg',
      description: 'Hand-minced spiced lamb skewers scented with rose water, mace, and roasted cardamom, brushed with ghee.',
      dietary: 'Mild Spice',
      popular: false,
      special: false,
    },
    {
      id: 'st-04',
      name: 'Murgh Malai Kebab',
      category: 'Starters',
      price: 16.50,
      image: 'assets/images/tandoori-platter.jpg',
      description: 'Silky chicken supreme medallions steeped in cream, green cardamom, and aged white cheddar.',
      dietary: 'Mild',
      popular: false,
      special: false,
    },

    // Vegetarian
    {
      id: 'vg-01',
      name: 'Dal Bukhara Royal',
      category: 'Vegetarian',
      price: 16.00,
      image: 'assets/images/royal-vegetarian.jpg',
      description: 'Whole black urad lentils simmered overnight for 18 hours over dying embers with cultured butter and tomato puree.',
      dietary: 'Vegetarian',
      popular: true,
      special: false,
    },
    {
      id: 'vg-02',
      name: 'Emerald Palak Paneer',
      category: 'Vegetarian',
      price: 17.50,
      image: 'assets/images/royal-vegetarian.jpg',
      description: 'Velvety baby spinach puree finished with browned garlic, fenugreek leaves, and warm house-pressed paneer.',
      dietary: 'Vegetarian',
      popular: false,
      special: true,
    },
    {
      id: 'vg-03',
      name: 'Shahi Malai Kofta',
      category: 'Vegetarian',
      price: 18.00,
      image: 'assets/images/royal-vegetarian.jpg',
      description: 'Golden paneer and pistachio dumplings nestled in a fragrant cashew, cardamom, and saffron cream gravy.',
      dietary: 'Vegetarian',
      popular: false,
      special: false,
    },
    {
      id: 'vg-04',
      name: 'Navratan Royal Korma',
      category: 'Vegetarian',
      price: 17.00,
      image: 'assets/images/royal-vegetarian.jpg',
      description: 'Nine seasonal vegetables, golden raisins, and toasted almonds folded into a delicate saffron-infused sauce.',
      dietary: 'Vegetarian',
      popular: false,
      special: false,
    },

    // Non-Vegetarian
    {
      id: 'nv-01',
      name: 'Murgh Makhani (Butter Chicken)',
      category: 'Non-Vegetarian',
      price: 21.50,
      image: 'assets/images/butter-chicken.jpg',
      description: 'Tandoor-charred chicken thighs simmered in a rich vine-ripened tomato, cashew butter, and kasuri methi velvet sauce.',
      dietary: 'House Favorite',
      popular: true,
      special: true,
    },
    {
      id: 'nv-02',
      name: 'Kashmiri Rogan Josh',
      category: 'Non-Vegetarian',
      price: 24.50,
      image: 'assets/images/butter-chicken.jpg',
      description: 'Slow-braised lamb shoulder infused with Kashmiri red chili, fennel seed, dry ginger, and aromatic alkanet root.',
      dietary: 'Medium Spice',
      popular: true,
      special: false,
    },
    {
      id: 'nv-03',
      name: 'Nizami Prawn Masala',
      category: 'Non-Vegetarian',
      price: 26.00,
      image: 'assets/images/butter-chicken.jpg',
      description: 'Jumbo tiger prawns gently simmered in toasted coconut, tamarind reduction, curry leaves, and shallots.',
      dietary: 'Coastal Special',
      popular: false,
      special: false,
    },
    {
      id: 'nv-04',
      name: 'Smoked Chicken Tikka Masala',
      category: 'Non-Vegetarian',
      price: 21.00,
      image: 'assets/images/butter-chicken.jpg',
      description: 'Fire-roasted chicken cubes folded into spiced tomato onion masala with charred bell pepper and cream.',
      dietary: 'Medium Spice',
      popular: false,
      special: false,
    },

    // Biryani
    {
      id: 'br-01',
      name: 'Hyderabadi Dum Biryani',
      category: 'Biryani',
      price: 23.00,
      image: 'assets/images/biryani.jpg',
      description: 'Aged basmati rice sealed in a copper handi with saffron, caramelized shallots, fresh mint, and tender spiced lamb.',
      dietary: 'Signature Dum',
      popular: true,
      special: true,
    },
    {
      id: 'br-02',
      name: 'Lucknowi Chicken Biryani',
      category: 'Biryani',
      price: 20.50,
      image: 'assets/images/biryani.jpg',
      description: 'Delicate Awadhi-style layered chicken biryani perfumed with kewra essence, toasted saffron, and cardamom raita.',
      dietary: 'Mild Aromatic',
      popular: false,
      special: false,
    },
    {
      id: 'br-03',
      name: 'Subz Zafrani Biryani',
      category: 'Biryani',
      price: 18.50,
      image: 'assets/images/biryani.jpg',
      description: 'Heirloom vegetables, saffron paneer, and roasted cashews steamed under pastry dough with fragrant basmati.',
      dietary: 'Vegetarian',
      popular: false,
      special: false,
    },
    {
      id: 'br-04',
      name: 'Royal Prawn Dum Biryani',
      category: 'Biryani',
      price: 26.50,
      image: 'assets/images/biryani.jpg',
      description: 'Succulent marinated tiger prawns layered with golden birista onions, mint, and long-grain Himalayan basmati.',
      dietary: 'Seafood',
      popular: false,
      special: false,
    },

    // Chinese
    {
      id: 'ch-01',
      name: 'Chili Garlic Crispy Paneer',
      category: 'Chinese',
      price: 16.50,
      image: 'assets/images/tandoori-platter.jpg',
      description: 'Wok-tossed golden cottage cheese glazed in roasted garlic, bell peppers, spring onions, and fiery chili soy reduction.',
      dietary: 'Vegetarian',
      popular: false,
      special: false,
    },
    {
      id: 'ch-02',
      name: 'Szechuan Imperial Chicken',
      category: 'Chinese',
      price: 18.50,
      image: 'assets/images/butter-chicken.jpg',
      description: 'Crisp chicken medallions flash-fried with Szechuan peppercorns, toasted sesame, and sweet soy glaze.',
      dietary: 'Spicy',
      popular: false,
      special: false,
    },
    {
      id: 'ch-03',
      name: 'Truffle Hakka Noodles',
      category: 'Chinese',
      price: 15.00,
      image: 'assets/images/royal-vegetarian.jpg',
      description: 'Hand-pulled wok noodles tossed with shiitake mushrooms, charred bok choy, crispy shallots, and white sesame oil.',
      dietary: 'Vegetarian',
      popular: false,
      special: false,
    },
    {
      id: 'ch-04',
      name: 'Burnt Garlic Fried Rice',
      category: 'Chinese',
      price: 14.50,
      image: 'assets/images/biryani.jpg',
      description: 'Steamed jasmine rice wok-seared with golden crispy garlic, scallions, snow peas, and soy-pepper seasoning.',
      dietary: 'Vegetarian',
      popular: false,
      special: false,
    },

    // Desserts
    {
      id: 'ds-01',
      name: 'Gold Leaf Saffron Gulab Jamun',
      category: 'Desserts',
      price: 10.50,
      image: 'assets/images/dessert-elixir.jpg',
      description: 'Warm khoya milk dumplings steeped in rose-cardamom nectar, topped with crushed pistachios and 24k edible gold leaf.',
      dietary: 'Vegetarian',
      popular: true,
      special: true,
    },
    {
      id: 'ds-02',
      name: 'Pistachio Shahi Rasmalai',
      category: 'Desserts',
      price: 11.00,
      image: 'assets/images/dessert-elixir.jpg',
      description: 'Cloud-soft cottage cheese discs chilled in reduced saffron milk with slivered Iranian pistachios and rose petals.',
      dietary: 'Vegetarian',
      popular: false,
      special: false,
    },
    {
      id: 'ds-03',
      name: 'Cardamom Kulfi Royale',
      category: 'Desserts',
      price: 9.50,
      image: 'assets/images/dessert-elixir.jpg',
      description: 'Dense slow-caramelized milk kulfi paired with vermicelli falooda pearls and delicate rose syrup drizzle.',
      dietary: 'Gluten Free',
      popular: false,
      special: false,
    },
    {
      id: 'ds-04',
      name: 'Warm Dark Chocolate Chai Tart',
      category: 'Desserts',
      price: 12.00,
      image: 'assets/images/dessert-elixir.jpg',
      description: 'Single-origin dark chocolate ganache infused with masala chai spices in a buttery crisp pastry shell.',
      dietary: 'Chef Special',
      popular: false,
      special: false,
    },

    // Beverages
    {
      id: 'bv-01',
      name: 'Alphonso Mango Saffron Lassi',
      category: 'Beverages',
      price: 8.50,
      image: 'assets/images/dessert-elixir.jpg',
      description: 'Chilled churned yogurt blended with ripe Alphonso mango pulp, Kashmiri saffron strands, and crushed green pistachios.',
      dietary: 'Chilled Classic',
      popular: false,
      special: true,
    },
    {
      id: 'bv-02',
      name: 'Royal Rose & Cardamom Spritz',
      category: 'Beverages',
      price: 9.00,
      image: 'assets/images/dessert-elixir.jpg',
      description: 'Sparkling botanical mocktail combining Damask rose reduction, bruised cardamom, fresh lime, and chilled soda.',
      dietary: 'Zero Proof',
      popular: false,
      special: false,
    },
    {
      id: 'bv-03',
      name: 'Imperial Masala Chai',
      category: 'Beverages',
      price: 6.50,
      image: 'assets/images/dessert-elixir.jpg',
      description: 'Strong Assam black tea simmered with whole green cardamom, cinnamon bark, fresh ginger, and velvety milk.',
      dietary: 'Served Hot',
      popular: false,
      special: false,
    },
    {
      id: 'bv-04',
      name: 'Smoked Mint Nimbu Pani',
      category: 'Beverages',
      price: 7.00,
      image: 'assets/images/dessert-elixir.jpg',
      description: 'Refreshed Himalayan limeade muddled with garden mint, roasted cumin salt, and crushed ice.',
      dietary: 'Refreshing',
      popular: false,
      special: false,
    },
  ];

  const COMBO_OFFERS = [
    {
      id: 'combo-royal-feast',
      name: 'Royal Feast for Two',
      category: 'Combo Offer',
      price: 49.00,
      originalPrice: 64.00,
      image: 'assets/images/hero-banquet.jpg',
      description: 'Includes Royal Tandoori Platter, Murgh Makhani, Hyderabadi Dum Biryani, and two Saffron Gulab Jamuns.',
      dietary: 'Save $15.00',
    },
    {
      id: 'combo-veg-maharaja',
      name: 'Maharaja Vegetarian Thali',
      category: 'Combo Offer',
      price: 38.00,
      originalPrice: 48.00,
      image: 'assets/images/royal-vegetarian.jpg',
      description: 'Dal Bukhara Royal, Emerald Palak Paneer, Subz Zafrani Biryani, and two Mango Saffron Lassis.',
      dietary: 'Save $10.00',
    },
    {
      id: 'combo-biryani-night',
      name: 'Weekend Dum Handi Night',
      category: 'Combo Offer',
      price: 42.00,
      originalPrice: 52.00,
      image: 'assets/images/biryani.jpg',
      description: 'Family copper handi of Hyderabadi Dum Biryani with raita, Awadhi Seekh Kebabs, and Rose Spritz.',
      dietary: 'Save $10.00',
    },
  ];

  const CATEGORIES = [
    'All',
    'Starters',
    'Vegetarian',
    'Non-Vegetarian',
    'Biryani',
    'Chinese',
    'Desserts',
    'Beverages',
  ];

  window.RoyalSpiceMenuData = MENU_ITEMS;

  function addItemToCart(item) {
    if (!window.RoyalSpice || !item) return;
    const cart = window.RoyalSpice.getCart();
    const existing = cart.find(function (c) {
      return c.id === item.id;
    });
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        category: item.category,
        price: item.price,
        image: item.image,
        quantity: 1,
      });
    }
    window.RoyalSpice.saveCart(cart);
    window.RoyalSpice.showToast(item.name + ' added to your order.', 'success');
  }

  function findMenuItemById(id) {
    return (
      MENU_ITEMS.find(function (m) {
        return m.id === id;
      }) ||
      COMBO_OFFERS.find(function (c) {
        return c.id === id;
      }) ||
      null
    );
  }

  function createDishCardCol(item, colClass) {
    const col = document.createElement('div');
    col.className = colClass || 'col-md-6 col-lg-4';

    const oldPriceHtml = item.originalPrice
      ? '<span class="rs-price-old tabular-nums">' + window.RoyalSpice.formatCurrency(item.originalPrice) + '</span>'
      : '';

    col.innerHTML =
      '<article class="rs-card">' +
      '  <div class="rs-card-media">' +
      '    <img src="' + item.image + '" alt="' + item.name + '" loading="lazy" />' +
      '  </div>' +
      '  <div class="rs-card-body">' +
      '    <div class="rs-card-meta">' +
      '      <span>' + item.category + '</span>' +
      '      <span aria-hidden="true">·</span>' +
      '      <span>' + (item.dietary || 'House Special') + '</span>' +
      '    </div>' +
      '    <h3 class="rs-card-title">' + item.name + '</h3>' +
      '    <p class="rs-card-desc">' + item.description + '</p>' +
      '    <div class="rs-card-footer">' +
      '      <div class="rs-price tabular-nums">' + oldPriceHtml + window.RoyalSpice.formatCurrency(item.price) + '</div>' +
      '      <button type="button" class="btn-rs-gold btn-rs-sm" data-add-to-cart="' + item.id + '">' +
      '        <i class="fa-solid fa-plus" aria-hidden="true"></i> Add to Cart' +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '</article>';

    const addBtn = col.querySelector('[data-add-to-cart]');
    addBtn.addEventListener('click', function () {
      addItemToCart(item);
      const original = addBtn.innerHTML;
      addBtn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Added';
      window.setTimeout(function () {
        addBtn.innerHTML = original;
      }, 900);
    });

    const img = col.querySelector('img');
    img.addEventListener('error', function () {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = 'true';
      const fallback = document.createElement('div');
      fallback.className = 'rs-img-fallback';
      fallback.textContent = item.name;
      img.replaceWith(fallback);
    });

    return col;
  }

  function initHomeSections() {
    const popularGrid = document.getElementById('popularDishesGrid');
    if (popularGrid) {
      MENU_ITEMS.filter(function (item) {
        return item.popular;
      })
        .slice(0, 6)
        .forEach(function (dish) {
          popularGrid.appendChild(createDishCardCol(dish, 'col-md-6 col-lg-4'));
        });
    }

    const specialsGrid = document.getElementById('todaysSpecialsGrid');
    if (specialsGrid) {
      MENU_ITEMS.filter(function (item) {
        return item.special;
      })
        .slice(0, 3)
        .forEach(function (dish) {
          specialsGrid.appendChild(createDishCardCol(dish, 'col-md-6 col-lg-4'));
        });
    }
  }

  function initOffersPage() {
    const comboGrid = document.getElementById('comboOffersGrid');
    if (comboGrid) {
      COMBO_OFFERS.forEach(function (offer) {
        comboGrid.appendChild(createDishCardCol(offer, 'col-md-6 col-lg-4'));
      });
    }

    const promoGrid = document.getElementById('promoFoodGrid');
    if (promoGrid) {
      MENU_ITEMS.filter(function (i) {
        return i.special;
      })
        .slice(0, 3)
        .forEach(function (dish) {
          const discounted = Object.assign({}, dish, {
            originalPrice: dish.price,
            price: Number((dish.price * 0.85).toFixed(2)),
            dietary: '15% Off Today',
          });
          promoGrid.appendChild(createDishCardCol(discounted, 'col-md-6 col-lg-4'));
        });
    }
  }

  function initMenuPage() {
    const grid = document.getElementById('menuGrid');
    const filterContainer = document.getElementById('menuCategoryFilters');
    const searchInput = document.getElementById('menuSearchInput');
    const sortSelect = document.getElementById('menuSortSelect');
    const countLabel = document.getElementById('menuResultCount');

    if (!grid || !filterContainer) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get('category') || 'All';
    if (CATEGORIES.indexOf(activeCategory) === -1) {
      activeCategory = 'All';
    }
    let searchQuery = (params.get('q') || '').trim();
    if (searchInput && searchQuery) {
      searchInput.value = searchQuery;
    }

    function renderFilters() {
      filterContainer.innerHTML = '';
      CATEGORIES.forEach(function (cat) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'rs-filter-btn' + (activeCategory === cat ? ' active' : '');
        btn.textContent = cat;
        btn.setAttribute('aria-pressed', activeCategory === cat ? 'true' : 'false');
        btn.addEventListener('click', function () {
          activeCategory = cat;
          renderFilters();
          renderMenu();
        });
        filterContainer.appendChild(btn);
      });
    }

    function renderMenu() {
      const q = searchQuery.toLowerCase();
      let filtered = MENU_ITEMS.filter(function (item) {
        const matchCat = activeCategory === 'All' || item.category === activeCategory;
        const matchQuery =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q);
        return matchCat && matchQuery;
      });

      const sortVal = sortSelect ? sortSelect.value : 'featured';
      if (sortVal === 'price-asc') {
        filtered = filtered.slice().sort(function (a, b) { return a.price - b.price; });
      } else if (sortVal === 'price-desc') {
        filtered = filtered.slice().sort(function (a, b) { return b.price - a.price; });
      } else if (sortVal === 'name') {
        filtered = filtered.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
      }

      grid.innerHTML = '';
      if (countLabel) {
        countLabel.textContent =
          filtered.length + (filtered.length === 1 ? ' dish shown' : ' dishes shown');
      }

      if (!filtered.length) {
        const emptyCol = document.createElement('div');
        emptyCol.className = 'col-12';
        emptyCol.innerHTML =
          '<div class="rs-empty-state">' +
          '  <i class="fa-solid fa-utensils" aria-hidden="true"></i>' +
          '  <h3 class="h4 mb-2">No dishes matched your filter</h3>' +
          '  <p class="text-muted-rs mb-3">Try clearing your search term or selecting another menu category.</p>' +
          '  <button type="button" class="btn-rs-outline btn-rs-sm" id="resetMenuFilters">Reset Filters</button>' +
          '</div>';
        grid.appendChild(emptyCol);
        document.getElementById('resetMenuFilters').addEventListener('click', function () {
          activeCategory = 'All';
          searchQuery = '';
          if (searchInput) searchInput.value = '';
          if (sortSelect) sortSelect.value = 'featured';
          renderFilters();
          renderMenu();
        });
        return;
      }

      filtered.forEach(function (dish) {
        grid.appendChild(createDishCardCol(dish, 'col-md-6 col-xl-4'));
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value.trim();
        renderMenu();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', renderMenu);
    }

    renderFilters();
    renderMenu();
  }

  function bindStaticAddButtons() {
    document.querySelectorAll('[data-add-static]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-add-static');
        const found = findMenuItemById(id);
        if (found) addItemToCart(found);
      });
    });
  }

  window.RoyalSpiceMenu = {
    addItemToCart: addItemToCart,
    findMenuItemById: findMenuItemById,
    combos: COMBO_OFFERS,
  };

  document.addEventListener('DOMContentLoaded', function () {
    initHomeSections();
    initMenuPage();
    initOffersPage();
    bindStaticAddButtons();
  });
})();
