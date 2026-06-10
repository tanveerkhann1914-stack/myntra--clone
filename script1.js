/* =========================================
   MYNTRA CLONE — script.js
   ========================================= */

/* ────────────────────────────────────────
   1. HERO AUTO SLIDER
   Auto-advances every 4 seconds.
   Transition: 750ms cubic-bezier ease.
   ──────────────────────────────────────── */
(function () {
    const track = document.getElementById('sliderTrack');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (!track || slides.length === 0) return;

    let current = 0;
    let autoTimer = null;
    const TOTAL = slides.length;
    const AUTO_DELAY = 4000;  // ms between auto-advances

    function goTo(index) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (index + TOTAL) % TOTAL;
        slides[current].classList.add('active');
        dots[current].classList.add('active');
        track.style.transform = `translateX(-${current * 100}%)`;
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    function startAuto() {
        stopAuto();
        autoTimer = setInterval(next, AUTO_DELAY);
    }
    function stopAuto() {
        if (autoTimer) clearInterval(autoTimer);
    }

    nextBtn.addEventListener('click', () => { next(); startAuto(); });
    prevBtn.addEventListener('click', () => { prev(); startAuto(); });

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goTo(parseInt(dot.dataset.index, 10));
            startAuto();
        });
    });

    // Pause on hover
    const heroSection = document.querySelector('.hero');
    heroSection.addEventListener('mouseenter', stopAuto);
    heroSection.addEventListener('mouseleave', startAuto);

    // Touch / swipe support
    let touchStartX = 0;
    heroSection.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    heroSection.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? next() : prev();
            startAuto();
        }
    }, { passive: true });

    // Keyboard arrows
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { next(); startAuto(); }
        if (e.key === 'ArrowLeft') { prev(); startAuto(); }
    });

    startAuto();
})();


/* ────────────────────────────────────────
   2. PRODUCT ROW SCROLL BUTTONS
   Scrolls 700px per click.
   ──────────────────────────────────────── */
(function () {
    const SCROLL_AMOUNT = 700;

    document.querySelectorAll('.scroll-arrow').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const container = document.getElementById(targetId);
            if (!container) return;
            const dir = btn.classList.contains('right') ? 1 : -1;
            container.scrollBy({ left: dir * SCROLL_AMOUNT, behavior: 'smooth' });
        });
    });
})();


/* ────────────────────────────────────────
   3. NAVBAR SCROLL SHADOW
   ──────────────────────────────────────── */
(function () {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
})();


/* ────────────────────────────────────────
   4. WISHLIST HEART TOGGLE
   ──────────────────────────────────────── */
(function () {
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            btn.classList.toggle('active');
            const isActive = btn.classList.contains('active');
            const icon = btn.querySelector('i');
            icon.style.color = isActive ? '#ff3f6c' : '';
            btn.style.transform = 'scale(1.35)';
            setTimeout(() => { btn.style.transform = 'scale(1)'; }, 200);
        });
    });
})();


/* ────────────────────────────────────────
   5. SEARCH PLACEHOLDER ROTATION
   Cycles through search hint phrases.
   ──────────────────────────────────────── */
(function () {
    const input = document.querySelector('.nav-search input');
    if (!input) return;

    const hints = [
        'Search for products, brands and more',
        'Try "Kurta for women"',
        'Try "Nike sneakers"',
        'Try "Summer dresses"',
        'Try "Men\'s formal shirts"',
        'Try "Kids party wear"',
        'Try "Levis jeans"',
    ];

    let idx = 0;
    setInterval(() => {
        if (document.activeElement === input) return;
        idx = (idx + 1) % hints.length;
        input.setAttribute('placeholder', hints[idx]);
    }, 2500);
})();


/* ────────────────────────────────────────
   6. SCROLL FADE-IN ANIMATION
   Cards fade + slide up as they enter
   the viewport (IntersectionObserver).
   ──────────────────────────────────────── */
(function () {
    const style = document.createElement('style');
    style.textContent = `
    .product-card,
    .cat-item,
    .brand-item,
    .deal-banner {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.5s ease, transform 0.5s ease;
    }
    .product-card.visible,
    .cat-item.visible,
    .brand-item.visible,
    .deal-banner.visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
    document.head.appendChild(style);

    const targets = document.querySelectorAll(
        '.product-card, .cat-item, .brand-item, .deal-banner'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, (i % 8) * 70);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    targets.forEach(el => observer.observe(el));
})();


/* ────────────────────────────────────────
   7. BAG BADGE BUMP
   Clicking the bag animates the counter.
   ──────────────────────────────────────── */
(function () {
    const bagBtn = document.querySelector('.badge-wrap');
    const badgeEl = document.querySelector('.badge-count');
    if (!bagBtn || !badgeEl) return;

    let count = parseInt(badgeEl.textContent, 10) || 0;

    const style = document.createElement('style');
    style.textContent = `.badge-count { transition: transform 0.2s ease; }`;
    document.head.appendChild(style);

    bagBtn.addEventListener('click', e => {
        e.preventDefault();
        count++;
        badgeEl.textContent = count > 9 ? '9+' : count;
        badgeEl.style.transform = 'scale(1.7)';
        setTimeout(() => { badgeEl.style.transform = 'scale(1)'; }, 250);
    });
})();


/* ────────────────────────────────────────
   8. QUICK VIEW TOAST
   Clicking "Quick View" shows a bottom
   toast with the product name.
   ──────────────────────────────────────── */
(function () {
    const toast = document.createElement('div');
    toast.id = 'qv-toast';
    Object.assign(toast.style, {
        position: 'fixed',
        bottom: '28px',
        left: '50%',
        transform: 'translateX(-50%) translateY(80px)',
        background: '#1a1a1a',
        color: '#fff',
        padding: '12px 28px',
        borderRadius: '4px',
        fontSize: '13px',
        fontWeight: '600',
        boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
        zIndex: '9999',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.35s',
        opacity: '0',
        pointerEvents: 'none',
        fontFamily: "'Assistant', sans-serif",
        letterSpacing: '0.3px',
        whiteSpace: 'nowrap',
    });
    document.body.appendChild(toast);

    let timer;

    function showToast(msg) {
        toast.textContent = msg;
        toast.style.transform = 'translateX(-50%) translateY(0)';
        toast.style.opacity = '1';
        clearTimeout(timer);
        timer = setTimeout(() => {
            toast.style.transform = 'translateX(-50%) translateY(80px)';
            toast.style.opacity = '0';
        }, 2400);
    }

    document.querySelectorAll('.quick-view').forEach(qv => {
        qv.addEventListener('click', e => {
            e.stopPropagation();
            const card = qv.closest('.product-card');
            const brand = card?.querySelector('.brand')?.textContent?.trim() || '';
            const name = card?.querySelector('.name')?.textContent?.trim() || '';
            showToast(`👁  ${brand} — ${name}`);
        });
    });
})();