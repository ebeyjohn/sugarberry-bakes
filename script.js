/* ==========================================================================
   SugarBerry Bakes — Interactive Behaviors
   - Sticky header shadow & mobile nav drawer
   - Cake gallery & cake menu category filtering
   - Accessible lightbox viewer with keyboard nav & direct WhatsApp link
   - Copy phone number & subtle scroll reveals
   ========================================================================== */

(() => {
  const PHONE = '918281803693';
  const DISPLAY_PHONE = '8281803693';

  const cakes = [
    {
      src: 'assets/cake-fairy-butterfly.jpg',
      alt: 'Pink ombre fairy butterfly 1st birthday cake for Naksha',
      tag: '1st Birthday · Fairy',
      title: 'Pink Fairy & Butterfly',
      desc: 'Soft pink ombre buttercream finish accented with gold-trimmed pink butterflies, pearls, blush spheres, and an adorable fairy topper.'
    },
    {
      src: 'assets/cake-blue-ombre.jpg',
      alt: 'Blue ombre first birthday cake with handmade doll topper and matching cupcakes for Arvi',
      tag: '1st Birthday · Cupcake Set',
      title: 'Blue Ombre & Cupcakes',
      desc: 'Smooth sky-blue ombre textured cake paired with a handcrafted fondant figure, gold acrylic name, and matching swirled cupcakes.'
    },
    {
      src: 'assets/cake-floral-bow.jpg',
      alt: 'White first birthday cake with handmade fondant girl, pink bows, daisies, and gold crown 1',
      tag: '1st Birthday · Floral',
      title: 'Pretty Bows & Blossoms',
      desc: 'Clean white frosted cake dotted with tiny hand-sculpted pink fondant bows, blooming flowers, pearls, and a golden crown "1" topper.'
    },
    {
      src: 'assets/cake-safari-tier.jpg',
      alt: 'Two-tier jungle safari birthday cake with lion, elephant, giraffe, zebra, tiger, and monkey for Yohan',
      tag: 'Two-Tier · Jungle',
      title: 'Little Safari Two-Tier',
      desc: 'A cheerful two-tier celebration cake finished in crisp white and bright jungle green, complete with cute animal friends and fondant leaves.'
    },
    {
      src: 'assets/cake-dino.jpg',
      alt: 'Dinosaur 4th birthday cake with green grass piping and friendly dino toppers for Rithwik',
      tag: 'Kids Theme · Dino',
      title: 'Friendly Dino Adventure',
      desc: 'Playful dinosaur birthday cake with hand-piped green grass, tiny sugar pearls, palm tree, and smiling baby dino toppers.'
    },
    {
      src: 'assets/cake-safari-jeep.jpg',
      alt: 'Safari jeep 3rd birthday cake with lion, monkey, giraffe, tiger, elephant, and zebra for Patrick',
      tag: 'Kids Theme · Safari',
      title: 'Safari Jeep Crew',
      desc: 'All the favorite safari animals riding together in a jeep, topped with a lion, monkey, fondant leaves, and a sparkling gold number.'
    }
  ];

  // --- Toast helper ---
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
      } catch {
        showToast('Could not copy automatically — please copy manually.');
      }
      document.body.removeChild(ta);
    }
  }

  // --- Sticky Header & Mobile Nav ---
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // --- Compact Showcase Tabs (Flavors & Rates, Cake Photos, Brownies, About Us) ---
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const showcaseSection = document.getElementById('showcase');

  function activateTab(tabName, { scroll = false, scrollTarget = null, focusTab = false } = {}) {
    if (!tabName) return;
    let found = null;
    showcaseTabs.forEach(tab => {
      const active = tab.dataset.tab === tabName;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
      if (active) found = tab;
    });
    if (!found) return;

    tabPanels.forEach(panel => {
      const active = panel.id === `tab-${tabName}`;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });

    if (focusTab) found.focus();
    const targetEl = scrollTarget ? document.getElementById(scrollTarget) : showcaseSection;
    if (scroll && targetEl) {
      requestAnimationFrame(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  showcaseTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab));
    tab.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = showcaseTabs[(idx + 1) % showcaseTabs.length];
        activateTab(next.dataset.tab, { focusTab: true });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = showcaseTabs[(idx - 1 + showcaseTabs.length) % showcaseTabs.length];
        activateTab(prev.dataset.tab, { focusTab: true });
      }
    });
  });

  document.querySelectorAll('[data-tab-jump]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      activateTab(el.dataset.tabJump, {
        scroll: true,
        scrollTarget: el.dataset.scrollTarget || null
      });
    });
  });

  // Support deep links like #menu / #gallery / #brownies
  const initialHash = window.location.hash.replace('#', '');
  if (['menu', 'gallery'].includes(initialHash)) {
    activateTab(initialHash);
  } else if (initialHash === 'brownies' || initialHash === 'brownies-feature') {
    activateTab('gallery', { scroll: true, scrollTarget: 'brownies-feature' });
  } else if (initialHash.startsWith('tab-')) {
    activateTab(initialHash.slice(4));
  }

  // --- Cake Gallery Filters ---
  const galleryChips = document.querySelectorAll('.filter-chip:not(.menu-filter-chip)');
  const cakeCards = document.querySelectorAll('.cake-card');

  galleryChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      galleryChips.forEach(c => {
        const active = c === chip;
        c.classList.toggle('active', active);
        c.setAttribute('aria-selected', String(active));
      });

      cakeCards.forEach(card => {
        const cats = (card.dataset.categories || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // --- Premium Cake Menu Filters ---
  const menuChips = document.querySelectorAll('.menu-filter-chip');
  const menuCards = document.querySelectorAll('.menu-card');

  menuChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.menuFilter;
      menuChips.forEach(c => {
        const active = c === chip;
        c.classList.toggle('active', active);
        c.setAttribute('aria-selected', String(active));
      });

      menuCards.forEach(card => {
        const match = filter === 'all' || card.dataset.menuCat === filter;
        card.classList.toggle('hidden', !match);
        if (filter !== 'all' && match) {
          card.style.gridColumn = 'span 2';
        } else {
          card.style.gridColumn = '';
        }
      });
    });
  });

  // --- Lightbox Modal ---
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbTag = document.getElementById('lightboxTag');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');
  const lbOrderBtn = document.getElementById('lightboxOrderBtn');

  let currentIdx = 0;

  function renderLightbox(index) {
    currentIdx = (index + cakes.length) % cakes.length;
    const cake = cakes[currentIdx];
    lbImg.src = cake.src;
    lbImg.alt = cake.alt;
    lbTag.textContent = cake.tag;
    lbTitle.textContent = cake.title;
    lbDesc.textContent = cake.desc;
    const msg = `Hi SugarBerry Bakes! I'd love to order a cake similar to "${cake.title}". Could you share availability and details?`;
    lbOrderBtn.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  }

  function openLightbox(index) {
    renderLightbox(index);
    lightbox.hidden = false;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.cake-photo-btn').forEach(btn => {
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.index)));
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => renderLightbox(currentIdx - 1));
  lbNext.addEventListener('click', () => renderLightbox(currentIdx + 1));

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentIdx + 1);
  });

  // --- Copy Phone Button ---
  const copyPhoneBtn = document.getElementById('copyPhoneBtn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      copyText(DISPLAY_PHONE, `Phone number ${DISPLAY_PHONE} copied!`);
    });
  }

  // --- Frosting Scroll Progress Ribbon ---
  const progressBar = document.getElementById('frostingProgress');
  if (progressBar) {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // --- Celebratory Sprinkle Confetti Burst ---
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sprinkleColors = ['#cc0e74', '#e6739f', '#f5b3cb', '#f1d4d4', '#ffd166', '#ffffff'];

  function burstSprinkles(originX, originY, count = 24) {
    if (reducedMotion) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'confetti-sprinkle';
      const isRound = i % 4 === 0;
      const w = isRound ? 7 + Math.random() * 4 : 11 + Math.random() * 6;
      const h = isRound ? w : 5 + Math.random() * 2;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      el.style.background = sprinkleColors[i % sprinkleColors.length];
      document.body.appendChild(el);

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = 75 + Math.random() * 135;
      const dx = Math.cos(angle) * speed;
      const dy = Math.sin(angle) * speed - 95;
      const rot = (Math.random() - 0.5) * 540;
      const dur = 950 + Math.random() * 550;

      if (el.animate) {
        el.animate([
          { transform: `translate(${originX}px, ${originY}px) rotate(0deg) scale(1)`, opacity: 1 },
          { transform: `translate(${originX + dx * 0.72}px, ${originY + dy * 0.55}px) rotate(${rot * 0.6}deg) scale(1)`, opacity: 1, offset: 0.45 },
          { transform: `translate(${originX + dx}px, ${originY + dy + 220}px) rotate(${rot}deg) scale(0.45)`, opacity: 0 }
        ], { duration: dur, easing: 'cubic-bezier(0.22, 0.85, 0.36, 1)', fill: 'forwards' }).onfinish = () => el.remove();
      } else {
        el.remove();
      }
    }
  }

  // Interactive Birthday Cake Candle ("Blow out the candle!")
  const wishCakeBtn = document.getElementById('wishCakeBtn');
  const wishCakeHint = document.getElementById('wishCakeHint');
  if (wishCakeBtn) {
    wishCakeBtn.addEventListener('click', () => {
      const blownOut = wishCakeBtn.classList.toggle('blown-out');
      wishCakeBtn.classList.remove('popping');
      void wishCakeBtn.offsetWidth;
      wishCakeBtn.classList.add('popping');

      const rect = wishCakeBtn.getBoundingClientRect();
      burstSprinkles(rect.left + rect.width / 2, rect.top + 28, blownOut ? 32 : 16);
      if (blownOut) {
        if (wishCakeHint) wishCakeHint.textContent = 'Tap to relight the candle';
        showToast('Make a wish! Ready to bake your celebration cake!');
      } else {
        if (wishCakeHint) wishCakeHint.textContent = 'Tap the cake to blow out the candle';
        showToast('Candle relit! Sweet wishes ahead!');
      }
    });
  }

  // Floating Mini Cupcake Sprinkle Button
  const sprinkleFab = document.getElementById('sprinkleFab');
  if (sprinkleFab) {
    sprinkleFab.addEventListener('click', () => {
      const rect = sprinkleFab.getBoundingClientRect();
      burstSprinkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
    });
  }

  // Subtle sprinkle pop when tapping any WhatsApp order button
  document.querySelectorAll('a[href*="wa.me/"]').forEach(link => {
    link.addEventListener('click', () => {
      const rect = link.getBoundingClientRect();
      burstSprinkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 14);
    });
  });

  // --- Subtle Scroll Reveal ---
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }
})();

