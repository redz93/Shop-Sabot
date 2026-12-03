(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let isOpen = false;
  const setOpen = (v) => {
    isOpen = v;
    const d = $('[data-drawer]'), b = $('[data-veil]');
    if (d) { d.classList.toggle('open', v); d.setAttribute('aria-hidden', String(!v)); }
    if (b) b.classList.toggle('open', v);
    document.body.style.overflow = v ? 'hidden' : '';
  };
  const fmt = (c) => new Intl.NumberFormat(document.documentElement.lang || 'fr', { style: 'currency', currency: Shop.currency }).format(c / 100);

  async function refresh() {
    try {
      const r = await fetch(Shop.root + '?sections=cart-drawer');
      const j = await r.json();
      const doc = new DOMParser().parseFromString(j['cart-drawer'], 'text/html');
      const src = $('[data-cart-drawer]', doc), dst = $('[data-cart-drawer]');
      if (src && dst) {
        dst.innerHTML = src.innerHTML; setOpen(isOpen);
        const n = +($('[data-count]', dst)?.dataset.count || 0);
        $$('[data-cart-count]').forEach((e) => { e.textContent = n; e.hidden = !n; });
      }
    } catch (e) {}
  }

  function showMedia(id) {
    $$('[data-media-main]').forEach((e) => { e.hidden = e.dataset.mediaMain != id; e.classList.remove('z'); });
    $$('[data-thumb]').forEach((e) => e.setAttribute('aria-pressed', String(e.dataset.thumb == id)));
  }

  document.addEventListener('click', async (e) => {
    const t = e.target;
    if (t.closest('[data-open-cart]') && $('[data-drawer]') && !document.body.classList.contains('t-cart')) {
      e.preventDefault(); await refresh(); setOpen(true); return;
    }
    if (t.closest('[data-close]') || t.matches('[data-veil]')) { setOpen(false); return; }
    const ln = t.closest('[data-line]');
    if (ln) {
      await fetch(Shop.change + '.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ line: +ln.dataset.line, quantity: +ln.dataset.qty }) });
      await refresh(); return;
    }
    if (t.closest('[data-burger]')) { $('#nav').classList.toggle('open'); return; }
    const st = t.closest('[data-qty-step]');
    if (st) { const i = $('input', st.parentElement); i.value = Math.max(+i.min || 1, (+i.value || 1) + +st.dataset.qtyStep); return; }
    const th = t.closest('[data-thumb]'); if (th) { showMedia(th.dataset.thumb); return; }
    const z = t.closest('.zoom'); if (z) z.classList.toggle('z');
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  const pf = $('[data-product-form]');
  if (pf) {
    const vars = JSON.parse($('[data-variants]').textContent);
    const btn = $('[data-add]', pf), err = $('[data-err]', pf);
    const update = () => {
      const radios = $$('input[type=radio]:checked', pf);
      const sel = radios.map((i) => i.value);
      const v = radios.length ? vars.find((x) => x.options.join('|') === sel.join('|')) : vars[0];
      radios.forEach((r, i) => { const l = $(`[data-optval="${i}"]`); if (l) l.textContent = r.value; });
      if (!v) { btn.disabled = true; btn.textContent = btn.dataset.unavailable; return; }
      pf.elements.id.value = v.id;
      $('[data-price]').innerHTML = (v.compare_at_price > v.price ? `<s style="color:var(--mute)">${fmt(v.compare_at_price)}</s> ` : '') + fmt(v.price);
      btn.disabled = !v.available;
      btn.textContent = v.available ? btn.dataset.add : btn.dataset.sold;
      if (v.featured_media) showMedia(v.featured_media.id);
      history.replaceState(null, '', '?variant=' + v.id);
    };
    pf.addEventListener('change', (e) => { if (e.target.type === 'radio') update(); });
    pf.addEventListener('submit', async (e) => {
      e.preventDefault(); btn.disabled = true; err.textContent = '';
      try {
        const r = await fetch(Shop.add + '.js', { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(pf) });
        if (!r.ok) { const j = await r.json(); throw new Error(j.description || j.message); }
        await refresh(); setOpen(true);
      } catch (x) { err.textContent = x.message || 'Une erreur est survenue.'; }
      btn.disabled = false;
    });
  }
})();
