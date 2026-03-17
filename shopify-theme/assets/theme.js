/* ============================================================
   DHATU CRAFT EXPORTS — Shopify Theme JS
   Minimal, clean JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ─── Header scroll state ─── */
  const header = document.getElementById('site-header');

  if (header) {
    const onScroll = () => {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ─── Mobile menu ─── */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavClose = document.getElementById('mobile-nav-close');

  const openMobileNav = () => {
    if (mobileNav) {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeMobileNav = () => {
    if (mobileNav) {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileNav);
  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileNav();
  });

  /* ─── Product gallery thumbnails ─── */
  const thumbs = document.querySelectorAll('.product-thumb');
  const mainImg = document.getElementById('main-product-img');

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      thumbs.forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');

      if (mainImg) {
        mainImg.src = thumb.dataset.imgSrc;
        mainImg.alt = thumb.dataset.imgAlt;
      }
    });
  });

  /* ─── Quantity buttons (product page) ─── */
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus  = document.getElementById('qty-plus');
  const qtyField = document.querySelector('.product-page .qty-field');

  if (qtyMinus && qtyPlus && qtyField) {
    qtyMinus.addEventListener('click', () => {
      const val = parseInt(qtyField.value, 10);
      if (val > 1) qtyField.value = val - 1;
    });
    qtyPlus.addEventListener('click', () => {
      const val  = parseInt(qtyField.value, 10);
      const max  = parseInt(qtyField.max, 10) || 999;
      if (val < max) qtyField.value = val + 1;
    });
  }

  /* ─── Cart quantity buttons ─── */
  document.querySelectorAll('.cart-item .qty-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      const field  = btn.closest('.quantity-input').querySelector('.qty-field');
      if (!field) return;

      let val = parseInt(field.value, 10);

      if (action === 'minus') val = Math.max(0, val - 1);
      if (action === 'plus')  val = val + 1;

      field.value = val;
    });
  });

  /* ─── Ajax Add to Cart ─── */
  document.querySelectorAll('.product-card-quickadd').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const variantId = btn.dataset.variantId;
      if (!variantId) return;

      btn.disabled = true;
      btn.textContent = 'Adding…';

      try {
        const res = await fetch('/cart/add.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: variantId, quantity: 1 }),
        });

        if (res.ok) {
          btn.textContent = 'Added!';
          btn.style.background = '#b8932a';

          // Update cart count
          const cartRes = await fetch('/cart.js');
          const cartData = await cartRes.json();
          const countEl = document.getElementById('cart-count');
          if (countEl) countEl.textContent = cartData.item_count;

          setTimeout(() => {
            btn.textContent = 'Add to Cart';
            btn.style.background = '';
            btn.disabled = false;
          }, 2000);
        } else {
          throw new Error('Failed');
        }
      } catch {
        btn.textContent = 'Error';
        btn.disabled = false;
      }
    });
  });

  /* ─── Collection filter (client-side by data-material) ─── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productGrid = document.getElementById('product-grid');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      if (!productGrid) return;

      productGrid.querySelectorAll('.product-card').forEach((card) => {
        if (filter === 'all' || card.dataset.material === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ─── Smooth reveal on scroll ─── */
  const revealEls = document.querySelectorAll(
    '.product-card, .material-item, .section-header, .craftsmanship-inner'
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });

})();
