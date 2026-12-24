(() => {
  'use strict';

  const MEDIA = {
    players: {
      donk: 'images/donk.jpg',
      s1mple: 'images/s1mple.jpg',
      kyousuke: 'images/kyousuke.jpg',
      m0nesy: 'images/m0nesy.jpg'
    },
    products: {
      'logitech g pro x superlight 2': 'images/Logitech G PRO X Superlight 2.png',
      'zowie ec2-dw': 'images/ZOWIE EC2-DW.png',
      'wooting 80he+': 'images/Wooting 80HE+.jpg',
      'logitech g pro x tkl rapid': 'images/logitech g pro x tkl rapid.png',
      'hyperx cloud iii': 'images/HyperX Cloud III.png',
      'logitech g pro x 2 lightspeed': 'images/Logitech G PRO X 2 Lightspeed.png',
      'zowie xl2566k': 'images/ZOWIE XL2566K.png',
      'artisan zero soft xxl': 'images/Artisan Zero Soft XXL.png'
    }
  };

  function swapExt(src, ext) {
    if (!src) return '';
    const clean = src.split('?')[0];
    return clean.replace(/\.(avif|png|jpg|jpeg|webp)$/i, `.${ext}`);
  }

  function applyProductImages() {
    document.querySelectorAll('.product-card').forEach((card) => {
      const img = card.querySelector('.product-media img, img');
      if (!img) return;

      const title = (card.querySelector('.product-name')?.textContent || '')
        .trim()
        .toLowerCase();
      const mapped = MEDIA.products[title];
      const currentAttr = img.getAttribute('src') || '';
      const primarySrc = mapped || currentAttr;

      img.removeAttribute('loading');
      img.dataset.fallbackStep = '0';

      if (primarySrc && img.getAttribute('src') !== primarySrc) {
        img.src = primarySrc;
      }

      img.onerror = () => {
        const step = Number(img.dataset.fallbackStep || '0');
        const current = img.getAttribute('src') || '';

        if (step === 0 && mapped) {
          img.dataset.fallbackStep = '1';
          const altExt = mapped.toLowerCase().endsWith('.png')
            ? swapExt(mapped, 'jpg')
            : swapExt(mapped, 'png');
          if (altExt && altExt !== current) {
            img.src = altExt;
            return;
          }
        }

        if (step <= 1) {
          img.dataset.fallbackStep = '2';
          const encoded = encodeURI(current);
          if (encoded !== current) {
            img.src = encoded;
            return;
          }
        }

        if (step <= 2 && currentAttr) {
          img.dataset.fallbackStep = '3';
          const pngAttr = swapExt(currentAttr, 'png');
          if (pngAttr !== current) {
            img.src = pngAttr;
          }
        }
      };
    });
  }

  applyProductImages();

  document.querySelectorAll('[data-player]').forEach((card) => {
    const key = (card.dataset.player || '').toLowerCase();
    const img = card.querySelector('[data-player-img]');
    if (key && img && MEDIA.players[key]) {
      img.src = MEDIA.players[key];
    }
  });

  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const menuIcon = document.getElementById('menu-icon');
  const backToTop = document.getElementById('back-to-top');

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 10);
    backToTop?.classList.toggle('is-visible', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setMenu = (open) => {
    if (!menuToggle || !navMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    navMenu.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    if (menuIcon) menuIcon.setAttribute('href', open ? '#i-close' : '#i-menu');
  };

  menuToggle?.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('click', (e) => {
    if (menuToggle?.getAttribute('aria-expanded') === 'true' && !header?.contains(e.target)) {
      setMenu(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) setMenu(false);
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const filterButtons = [...document.querySelectorAll('.filter-btn[data-filter]')];
  const productCards = [...document.querySelectorAll('.product-card[data-category]')];

  const applyFilter = (filter) => {
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    productCards.forEach((card) => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter);
    });
    const count = document.getElementById('shown-count');
    if (count) count.textContent = String(productCards.filter((c) => !c.classList.contains('is-hidden')).length);
  };

  filterButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.classList.contains('is-active')));
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
  });

  const needSelect = document.getElementById('need-select');
  const orderForm = document.getElementById('order-form');
  const formNote = document.getElementById('form-note');

  function prefillNeed(value) {
    if (!needSelect) return;
    if (![...needSelect.options].some((o) => o.value === value)) {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = value;
      needSelect.appendChild(opt);
    }
    needSelect.value = value;
  }

  document.querySelectorAll('[data-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.pick || 'Подбор сетапа';
      prefillNeed(value);
      document.getElementById('order')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (formNote) {
        formNote.textContent = `Выбрано: ${value}.`;
        formNote.className = 'form-note';
      }
    });
  });

  const modal = document.getElementById('player-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalSub = document.getElementById('modal-sub');
  const modalRoleText = document.getElementById('modal-role-text');
  const modalSetup = document.getElementById('modal-setup');
  const modalTotal = document.getElementById('modal-total');
  const modalNote = document.getElementById('modal-note');
  const modalOrderBtn = document.getElementById('modal-order-btn');

  const players = {
    donk: {
      name: 'donk',
      real: 'Данил Крышковец — Team Spirit',
      role: 'Rifler',
      note: 'Примерные цены для справки.',
      setup: [
        { type: 'Мышь', name: 'ZOWIE (прототип)', price: 'нет в наличии' },
        { type: 'Клавиатура', name: 'Wooting 80HE+', price: '122 700 ₸' },
        { type: 'Коврик', name: 'SteelSeries QcK Large', price: '16 700 ₸' },
        { type: 'Наушники', name: 'HyperX Cloud II', price: '44 600 ₸' },
        { type: 'Монитор', name: 'BenQ ZOWIE XL2586X+', price: '502 100 ₸' }
      ],
      total: '686 100 ₸'
    },
    s1mple: {
      name: 's1mple',
      real: 'Александр Костылев',
      role: 'AWPer',
      note: 'Примерные цены для справки.',
      setup: [
        { type: 'Мышь', name: 'Logitech G Pro X Superlight 2', price: '69 700 ₸' },
        { type: 'Клавиатура', name: 'Logitech G Pro X TKL', price: '111 500 ₸' },
        { type: 'Коврик', name: 'SteelSeries QcK Performance Speed', price: '25 100 ₸' },
        { type: 'Наушники', name: 'Logitech G Pro X 2 Lightspeed', price: '117 100 ₸' },
        { type: 'Монитор', name: 'ZOWIE XL2546K', price: '306 800 ₸' }
      ],
      total: '630 200 ₸'
    },
    kyousuke: {
      name: 'kyousuke',
      real: 'Максим Лукин',
      role: 'Rifler',
      note: 'Примерные цены для справки.',
      setup: [
        { type: 'Мышь', name: 'Logitech G Pro X Superlight 2', price: '69 700 ₸' },
        { type: 'Клавиатура', name: 'Wooting 80HE', price: '150 600 ₸' },
        { type: 'Коврик', name: 'SteelSeries QcK Heavy', price: '19 500 ₸' },
        { type: 'Наушники', name: 'HyperX Cloud II', price: '44 600 ₸' },
        { type: 'Монитор', name: 'ZOWIE XL2546K', price: '306 800 ₸' }
      ],
      total: '591 200 ₸'
    },
    m0nesy: {
      name: 'm0NESY',
      real: 'Илья Осипов',
      role: 'AWPer',
      note: 'Примерные цены для справки.',
      setup: [
        { type: 'Мышь', name: 'Logitech G Pro X Superlight 2', price: '69 700 ₸' },
        { type: 'Клавиатура', name: 'Logitech G Pro X TKL', price: '111 500 ₸' },
        { type: 'Коврик', name: 'SteelSeries QcK Heavy', price: '19 500 ₸' },
        { type: 'Наушники', name: 'Logitech G Pro X + G333', price: '78 100 ₸' },
        { type: 'Монитор', name: 'BenQ ZOWIE XL2586X+', price: '502 100 ₸' }
      ],
      total: '780 900 ₸'
    }
  };

  let lastFocus = null;
  let currentPlayer = null;

  function openPlayerModal(rawKey) {
    const key = String(rawKey || '').toLowerCase();
    const p = players[key];
    if (!p || !modal || !modalSetup) return;
    currentPlayer = key;

    if (modalImg) {
      const cardImg = document.querySelector(`[data-player="${rawKey}"] [data-player-img]`);
      const src = MEDIA.players[key] || cardImg?.getAttribute('src') || '';
      modalImg.removeAttribute('loading');
      modalImg.onerror = () => {
        if (cardImg && cardImg.currentSrc && modalImg.src !== cardImg.currentSrc) {
          modalImg.src = cardImg.currentSrc;
        }
      };
      modalImg.src = src;
      modalImg.alt = `Сетап ${p.name}`;
    }

    if (modalTitle) modalTitle.textContent = p.name;
    if (modalSub) modalSub.textContent = p.real;
    if (modalRoleText) modalRoleText.textContent = p.role;
    if (modalTotal) modalTotal.textContent = p.total;
    if (modalNote) modalNote.textContent = p.note;

    modalSetup.innerHTML = '';
    p.setup.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'setup-item';
      row.innerHTML = `
        <div class="setup-item-left">
          <span class="setup-type">${item.type}</span>
          <span class="setup-name">${item.name}</span>
        </div>
        <span class="setup-price">${item.price}</span>
      `;
      modalSetup.appendChild(row);
    });

    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('modal-close')?.focus();
  }

  function closePlayerModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus?.focus?.();
  }

  document.querySelectorAll('[data-player]').forEach((btn) => {
    btn.addEventListener('click', () => openPlayerModal(btn.dataset.player));
  });

  document.getElementById('modal-backdrop')?.addEventListener('click', closePlayerModal);
  document.getElementById('modal-close')?.addEventListener('click', closePlayerModal);
  document.getElementById('modal-close-btn')?.addEventListener('click', closePlayerModal);

  modalOrderBtn?.addEventListener('click', () => {
    if (currentPlayer && players[currentPlayer]) {
      prefillNeed(`Сетап ${players[currentPlayer].name}`);
      if (formNote) {
        formNote.textContent = `Выбран сетап ${players[currentPlayer].name}.`;
        formNote.className = 'form-note';
      }
    }
    closePlayerModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal?.classList.contains('is-open')) closePlayerModal();
    else setMenu(false);
  });

  orderForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(orderForm);
    const name = String(data.get('name') || '').trim();
    const contact = String(data.get('contact') || '').trim();
    const need = String(data.get('need') || '').trim();

    if (!name || !contact) {
      if (formNote) {
        formNote.textContent = 'Укажи имя и контакт.';
        formNote.className = 'form-note is-error';
      }
      return;
    }

    const validContact =
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact) ||
      /^@[A-Za-z0-9_]{5,32}$/.test(contact) ||
      /^\+?[\d\s()-]{10,18}$/.test(contact);
    if (!validContact) {
      if (formNote) {
        formNote.textContent = 'Проверь контакт: почта, @username или телефон.';
        formNote.className = 'form-note is-error';
      }
      return;
    }

    if (formNote) {
      formNote.textContent = `Заявка сохранена (${name}, ${need}).`;
      formNote.className = 'form-note is-success';
    }
    orderForm.reset();
    prefillNeed(need);
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
