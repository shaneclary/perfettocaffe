// Perfetto Caffe: small progressive enhancements. Everything works without this file.
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* @inject logic.js */


  // ---- Live café hours: Pacific calendar dates, refresh on visibility ----
  const dataEl = document.getElementById('hours-data');
  if (dataEl) {
    const updateHours = () => {
      try {
        const {state,text,day} = computeOpenStatus(JSON.parse(dataEl.textContent));
        document.querySelectorAll('[data-open-status]').forEach(el => {
          el.dataset.state = state;
          const label = el.querySelector('[data-open-text]');
          if (label && label.textContent !== text) label.textContent = text;
        });
        document.querySelectorAll('[data-hours-table] tr[data-day]').forEach(tr => tr.classList.toggle('is-today', tr.dataset.day === day));
      } catch { /* Keep server-rendered opening hours. */ }
    };
    updateHours();
    setInterval(() => { if (!document.hidden) updateHours(); }, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) updateHours(); });
  }

  // ---- Mobile navigation -----------------------------------------------
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    const set = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    doc.classList.add('nav-ready');
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        set(false);
        toggle.focus();
      }
    });
  }

  // ---- Menu discovery: static content remains fully available without JS ----
  const controls = document.querySelector('[data-menu-controls]');
  if (controls) {
    const search = controls.querySelector('#menu-search');
    const vegetarian = controls.querySelector('#menu-vegetarian');
    const results = controls.querySelector('[data-menu-results]');
    const sections = [...document.querySelectorAll('.menu-section')];
    const filter = () => {
      let count=0;
      const active = !!search.value.trim() || vegetarian.checked;
      document.body.classList.toggle('menu-search-active', active);
      sections.forEach(section => {
        let visible=0;
        const list = section.querySelector('.menu-items');
        const items = [...list.querySelectorAll('.menu-item')];
        items.forEach((item, i) => { if (!item.hasAttribute('data-original-order')) item.dataset.originalOrder = String(i); });
        const ranked = items.map(item => ({ item, score: rankMenuItem({name:item.dataset.name, description:item.dataset.description, category:section.querySelector('h2').textContent, tags:(item.dataset.tags||'').split(' ')}, search.value, vegetarian.checked) }));
        ranked.sort((a,b) => b.score-a.score || Number(a.item.dataset.originalOrder)-Number(b.item.dataset.originalOrder));
        ranked.forEach(({item,score}) => { item.hidden = score < 0; if (!item.hidden) visible++; list.append(item); });
        section.hidden=!visible;
        count+=visible;
      });
      results.textContent=count?`${count} matching menu ${count===1?'item':'items'}.`:'No matching items. Try another search or clear the filters.';
    };
    const clear=()=>{search.value=''; vegetarian.checked=false; filter();};
    search.addEventListener('input',filter);
    vegetarian.addEventListener('change',filter);
    controls.querySelector('[data-menu-clear]').addEventListener('click',()=>{clear();search.focus();});
    // Reset before anchor navigation, so the target is never hidden by filters.
    document.addEventListener('click',e=>{
      const a=e.target.closest('a[href]'); if(!a)return;
      const url=new URL(a.getAttribute('href'),location.href);
      if(url.origin!==location.origin || url.pathname!==location.pathname || !url.hash)return;
      if(a.closest('.menu-nav,.menu-subnav,.menu-map')) clear();
    });
    window.addEventListener('hashchange',()=>{
      let id; try { id=decodeURIComponent(location.hash.slice(1)); } catch { return; }
      const target=document.getElementById(id);
      if(target?.closest('[hidden]')) {clear(); target.scrollIntoView();}
    });
    window.addEventListener('beforeprint',()=>{sections.forEach(s=>{s.hidden=false;s.querySelectorAll('.menu-item').forEach(i=>i.hidden=false);});});
    window.addEventListener('afterprint',filter);
    controls.hidden=false;
    filter();
  }

  // Destination selection progressively enhances the complete HTML list.
  document.querySelectorAll('.menu-map').forEach(section => {
    const pins = [...section.querySelectorAll('.pin')];
    const rows = [...section.querySelectorAll('.map-list > li')];
    const picker = section.querySelector('.map-picker');
    const select = picker?.querySelector('select');
    if (!select || !rows.length) return;
    const activate = (place) => {
      if (!rows.some(r => r.dataset.place === place)) return;
      rows.forEach(r => { r.hidden = r.dataset.place !== place; r.classList.toggle('is-active', !r.hidden); });
      pins.forEach(p => p.classList.toggle('is-active', p.dataset.place === place));
      select.value = place;
    };
    const fromHash = () => rows.find(r => '#' + r.id === location.hash)?.dataset.place;
    select.addEventListener('change', () => activate(select.value));
    pins.forEach(pin => pin.addEventListener('click', e => {
      e.preventDefault();
      activate(pin.dataset.place);
      // Move keyboard and touch users to the selected detail, without returning to the map.
      const row = rows.find(r => r.dataset.place === pin.dataset.place);
      row?.querySelector('a')?.focus();
    }));
    window.addEventListener('hashchange', () => { const place = fromHash(); if (place) activate(place); });
    activate(fromHash() || rows[0].dataset.place);
    picker.hidden = false;
    section.classList.add('map-ready');
    window.addEventListener('beforeprint', () => rows.forEach(r => r.hidden = false));
    window.addEventListener('afterprint', () => activate(select.value));
  });

  // ---- Google map loads only when asked (privacy + speed) ---------------
  document.querySelectorAll('[data-map-embed]').forEach((box) => {
    const btn = box.querySelector('[data-map-load]');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = box.dataset.src;
      iframe.title = 'Map showing Perfetto Caffe on El Camino Real in Grover Beach';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      box.replaceChildren(iframe);
      iframe.focus();
    });
  });

  // ---- Guide reading levels (Quick / Everyday / Barista) ----------------
  const levels = document.querySelector('[data-levels]');
  const sw = document.querySelector('[data-level-switch]');
  if (levels && sw) {
    let saved = 'everyday';
    try { saved = localStorage.getItem('perfetto-level') || saved; } catch (e) { /* storage blocked */ }
    const show = (level) => {
      levels.querySelectorAll('[data-level-panel]').forEach((p) => p.classList.toggle('is-active', p.dataset.levelPanel === level));
      sw.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.level === level)));
      try { localStorage.setItem('perfetto-level', level); } catch (e) { /* storage blocked */ }
    };
    levels.classList.add('is-switchable');
    sw.hidden = false;
    sw.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-level]');
      if (b) show(b.dataset.level);
    });
    show(['quick', 'everyday', 'barista'].includes(saved) ? saved : 'everyday');
  }
})();
