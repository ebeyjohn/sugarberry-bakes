/* ==========================================================================
   Sugar Berry — Interactive Behaviors
   - Sticky header shadow & mobile nav drawer
   - Cake gallery filtering
   - Accessible lightbox viewer with keyboard navigation
   - Live WhatsApp order message builder + copy-to-clipboard
   - Subtle scroll reveals & toast feedback
   ========================================================================== */

(() => {
  const PHONE = '919656971346';
  const DISPLAY_PHONE = '9656971346';

  const cakes = [
    {
      src: 'assets/cake-fairy-butterfly.jpg',
      alt: 'Pink ombre fairy butterfly 1st birthday cake for Naksha',
      tag: '1st Birthday · Fairy',
      title: 'Pink Fairy & Butterfly',
      styleValue: 'Pink Fairy & Butterfly 1st Birthday Cake',
      desc: 'Soft pink ombre buttercream finish accented with gold-trimmed pink butterflies, pearls, blush spheres, and an adorable fairy topper.'
    },
    {
      src: 'assets/cake-blue-ombre.jpg',
      alt: 'Blue ombre first birthday cake with handmade doll topper and matching cupcakes for Arvi',
      tag: '1st Birthday · Cupcake Set',
      title: 'Blue Ombre & Cupcakes',
      styleValue: 'Blue Ombre Cake & Matching Cupcakes',
      desc: 'Smooth sky-blue ombre textured cake paired with a handcrafted fondant figure, gold acrylic name, and matching swirled cupcakes.'
    },
    {
      src: 'assets/cake-floral-bow.jpg',
      alt: 'White first birthday cake with handmade fondant girl, pink bows, daisies, and gold crown 1',
      tag: '1st Birthday · Floral',
      title: 'Pretty Bows & Blossoms',
      styleValue: 'Pretty Bows & Blossoms Floral Cake',
      desc: 'Clean white frosted cake dotted with tiny hand-sculpted pink fondant bows, blooming flowers, pearls, and a golden crown "1" topper.'
    },
    {
      src: 'assets/cake-safari-tier.jpg',
      alt: 'Two-tier jungle safari birthday cake with lion, elephant, giraffe, zebra, tiger, and monkey for Yohan',
      tag: 'Two-Tier · Jungle',
      title: 'Little Safari Two-Tier',
      styleValue: 'Little Safari Two-Tier Cake',
      desc: 'A cheerful two-tier celebration cake finished in crisp white and bright jungle green, complete with cute animal friends and fondant leaves.'
    },
    {
      src: 'assets/cake-dino.jpg',
      alt: 'Dinosaur 4th birthday cake with green grass piping and friendly dino toppers for Rithwik',
      tag: 'Kids Theme · Dino',
      title: 'Friendly Dino Adventure',
      styleValue: 'Friendly Dino Adventure Cake',
      desc: 'Playful dinosaur birthday cake with hand-piped green grass, tiny sugar pearls, palm tree, and smiling baby dino toppers.'
    },
    {
      src: 'assets/cake-safari-jeep.jpg',
      alt: 'Safari jeep 3rd birthday cake with lion, monkey, giraffe, tiger, elephant, and zebra for Patrick',
      tag: 'Kids Theme · Safari',
      title: 'Safari Jeep Crew',
      styleValue: 'Safari Jeep Crew Cake',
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
        showToast('Could not copy automatically — please select and copy.');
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

  // --- Gallery Filters ---
  const filterChips = document.querySelectorAll('.filter-chip');
  const cakeCards = document.querySelectorAll('.cake-card');

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      filterChips.forEach(c => {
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

  // --- Interactive Order Message Builder ---
  const customerName = document.getElementById('customerName');
  const eventDate = document.getElementById('eventDate');
  const cakeStyle = document.getElementById('cakeStyle');
  const cakeMessage = document.getElementById('cakeMessage');
  const flavorNotes = document.getElementById('flavorNotes');
  const sizePills = document.querySelectorAll('.size-pill');
  const ticketPreview = document.getElementById('ticketPreview');
  const whatsappSendBtn = document.getElementById('whatsappSendBtn');
  const copyOrderBtn = document.getElementById('copyOrderBtn');
  const copyPhoneBtn = document.getElementById('copyPhoneBtn');

  let selectedSize = '1 kg';

  // Default min date to today for convenience
  const today = new Date();
  const isoToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
  eventDate.min = isoToday;

  function formatDate(val) {
    if (!val) return '';
    const d = new Date(val + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function buildOrderMessage() {
    const lines = ['Hi Sugar Berry! I would love to order a homemade cake.'];
    if (customerName.value.trim()) lines.push(`Name: ${customerName.value.trim()}`);
    lines.push(`Style: ${cakeStyle.value}`);
    lines.push(`Size: ${selectedSize}`);
    if (eventDate.value) lines.push(`Date: ${formatDate(eventDate.value)}`);
    if (cakeMessage.value.trim()) lines.push(`Message on cake: "${cakeMessage.value.trim()}"`);
    if (flavorNotes.value.trim()) lines.push(`Notes: ${flavorNotes.value.trim()}`);
    lines.push('Could you please share availability and pricing? Thank you!');
    return lines.join('\n');
  }

  function updateOrderPreview() {
    const msg = buildOrderMessage();
    ticketPreview.textContent = msg;
    whatsappSendBtn.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  }

  sizePills.forEach(pill => {
    pill.addEventListener('click', () => {
      sizePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      selectedSize = pill.dataset.size;
      updateOrderPreview();
    });
  });

  [customerName, eventDate, cakeStyle, cakeMessage, flavorNotes].forEach(el => {
    el.addEventListener('input', updateOrderPreview);
    el.addEventListener('change', updateOrderPreview);
  });

  // Clicking "Request Similar Cake" inside the Lightbox pre-fills the Order Builder!
  lbOrderBtn.addEventListener('click', () => {
    const cake = cakes[currentIdx];
    cakeStyle.value = cake.styleValue;
    if (cake.styleValue.includes('Two-Tier')) {
      sizePills.forEach(p => p.classList.toggle('active', p.dataset.size === 'Two-Tier'));
      selectedSize = 'Two-Tier';
    }
    updateOrderPreview();
    closeLightbox();
    document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    showToast(`Selected "${cake.title}" for your order note!`);
  });

  copyOrderBtn.addEventListener('click', () => {
    copyText(buildOrderMessage(), 'Order note copied! Paste it in Instagram DM or WhatsApp.');
  });

  copyPhoneBtn.addEventListener('click', () => {
    copyText(DISPLAY_PHONE, 'Phone number 9656971346 copied!');
  });

  updateOrderPreview();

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
