(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const menu = $('.menu-toggle');
  const nav = $('#primary-nav');
  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  $$('#primary-nav a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false');
  }));
  $('#year').textContent = new Date().getFullYear();

  // Medicine search works with all medicine cards retained from the supplied ZIP.
  const search = $('#medicineSearch'), cards = $$('#medicine-grid .medicine-item');
  const count = $('#medicineCount'), noResults = $('#noMedicines');
  function filterMedicines() {
    const q = (search.value || '').trim().toLowerCase(); let visible = 0;
    cards.forEach(card => {
      const match = card.textContent.toLowerCase().includes(q);
      card.hidden = !match; if (match) visible++;
    });
    count.textContent = `${visible} ${visible === 1 ? 'item' : 'items'}`;
    noResults.hidden = visible !== 0;
  }
  search?.addEventListener('input', filterMedicines);
  $('#clearSearch')?.addEventListener('click', () => { search.value = ''; filterMedicines(); search.focus(); });
  filterMedicines();

  const toast = $('#toast'); let toastTimer;
  function notify(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 3600); }
  function openModal(id) { const modal = $('#' + id); modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; const focus = $('input,textarea,button', modal); focus?.focus(); }
  function closeModal(id) { const modal = $('#' + id); modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $$('[data-close]').forEach(el => {
  el.addEventListener('click', () => {
    if (el.dataset.close === 'buy') closeModal('buyModal');
  });
});
  document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal('buyModal');
  }
});

  document.addEventListener('click', e => {
    const buy = e.target.closest('.buy-btn');
    if (buy) { $('#medicineName').value = buy.dataset.medicine || buy.closest('.medicine-item')?.querySelector('h4')?.textContent || ''; openModal('buyModal'); }
  });
  $('#buyForm').addEventListener('submit', e => {
    e.preventDefault();
    const data = {
      medicine: $('#medicineName').value.trim(), name: $('#buyerName').value.trim(),
      phone: $('#buyerContact').value.trim(), message: $('#buyerMessage').value.trim()
    };
    const subject = encodeURIComponent(`Medicine enquiry: ${data.medicine}`);
    const body = encodeURIComponent(`Medicine: ${data.medicine}\nName: ${data.name}\nPhone: ${data.phone}\nMessage: ${data.message || '—'}`);
    closeModal('buyModal');
    window.location.href = `mailto:earthherbal96@gmail.com?subject=${subject}&body=${body}`;
    notify('Your email app should open with the enquiry. Please review and send it.');
    e.target.reset();
  });

  // Permanent testimonials
  const testimonialBox = $('.testimonial-boxes');

  const permanentTestimonials = [
    {
      name: 'Ayesha Khan',
      text: 'I had a very positive experience at Earth Herbal. The staff was welcoming and helpful.'
    },
    {
      name: 'Mohammad Arif',
      text: 'The team was polite and professional. I appreciated their attention and guidance.'
    },
    {
      name: 'Fatima Siddiqui',
      text: 'Everything was explained clearly, and I felt comfortable throughout my visit.'
    },
    {
      name: 'Abdul Rahman',
      text: 'I appreciate the professional service and friendly environment at Earth Herbal.'
    }
  ];

  if (testimonialBox) {
    testimonialBox.innerHTML = '';

    permanentTestimonials.forEach(item => {
      const card = document.createElement('article');
      card.className = 'testimonial-box';

      const p = document.createElement('p');
      p.textContent = `“${item.text}”`;

      const h = document.createElement('h4');
      h.textContent = `— ${item.name}`;

      card.append(p, h);
      testimonialBox.append(card);
    });
  }
})();
