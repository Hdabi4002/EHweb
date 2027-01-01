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
  $$('[data-close]').forEach(el => el.addEventListener('click', () => closeModal(el.dataset.close === 'buy' ? 'buyModal' : 'testimonialModal')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal('buyModal'); closeModal('testimonialModal'); } });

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

  // Static-site testimonial fallback: saved locally on this browser only.
  const testimonialBox = $('.testimonial-boxes');
  function renderTestimonials() {
    let entries = [];
    try { entries = JSON.parse(localStorage.getItem('earthherbal_testimonials') || '[]'); } catch (_) { entries = []; }
    testimonialBox.innerHTML = '';
    if (!entries.length) { const p = document.createElement('p'); p.className = 'testimonial-empty'; p.textContent = 'No testimonials have been published yet.'; testimonialBox.append(p); return; }
    entries.slice().reverse().forEach(item => {
      const card = document.createElement('article'); card.className = 'testimonial-box';
      const p = document.createElement('p'); p.textContent = `“${item.text}”`;
      const h = document.createElement('h4'); h.textContent = `— ${item.name || 'Anonymous'}`;
      card.append(p, h); testimonialBox.append(card);
    });
  }
  $('#addTestimonial').addEventListener('click', () => openModal('testimonialModal'));
  $('#testimonialForm').addEventListener('submit', e => {
    e.preventDefault();
    const item = { name: $('#tName').value.trim(), text: $('#tText').value.trim(), createdAt: Date.now() };
    if (!item.text) return;
    try {
      const all = JSON.parse(localStorage.getItem('earthherbal_testimonials') || '[]');
      all.push(item); localStorage.setItem('earthherbal_testimonials', JSON.stringify(all));
      renderTestimonials(); closeModal('testimonialModal'); e.target.reset(); notify('Thank you. Your testimonial is saved on this device.');
    } catch (_) { notify('Could not save the testimonial in this browser.'); }
  });
  renderTestimonials();
})();
