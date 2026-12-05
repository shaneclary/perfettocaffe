// Perfetto Caffe: small progressive enhancements. Everything works without this file.
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Open / closed status, in Pacific time ----------------------------
  const dataEl = document.getElementById('hours-data');
  if (dataEl) {
    try {
      const { tz, hours, closures } = JSON.parse(dataEl.textContent);
      const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
      const byDay = Object.fromEntries(hours.map((h) => [h.day, h]));
      const closed = new Set((closures || []).map((c) => c.date));
      const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
      const fmt = (t) => {
        const [h, m] = t.split(':').map(Number);
        const h12 = h % 12 === 0 ? 12 : h % 12;
        return `${h12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h >= 12 ? 'PM' : 'AM'}`;
      };

      // Wall-clock date/time in the shop's time zone, `offsetDays` from now.
      const zoned = (offsetDays = 0) => {
        const d = new Date(Date.now() + offsetDays * 864e5);
        const parts = Object.fromEntries(
          new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
            .formatToParts(d)
            .map((p) => [p.type, p.value]),
        );
        return { day: parts.weekday, iso: `${parts.year}-${parts.month}-${parts.day}`, min: Number(parts.hour) * 60 + Number(parts.minute) };
      };
      const isOpenDay = (z) => byDay[z.day] && !byDay[z.day].closed && !closed.has(z.iso);

      const now = zoned(0);
      let state = 'closed';
      let text;
      const today = byDay[now.day];
      if (isOpenDay(now) && now.min >= toMin(today.opens) && now.min < toMin(today.closes)) {
        state = 'open';
        text = `Open now until ${fmt(today.closes)}`;
      } else if (isOpenDay(now) && now.min < toMin(today.opens)) {
        text = `Closed now. Opens today at ${fmt(today.opens)}`;
      } else {
        for (let i = 1; i <= 21; i++) {
          const z = zoned(i);
          if (isOpenDay(z)) {
            text = `Closed now. Opens ${i === 1 ? 'tomorrow' : z.day} at ${fmt(byDay[z.day].opens)}`;
            break;
          }
        }
      }
      if (closed.has(now.iso)) {
        const note = closures.find((c) => c.date === now.iso)?.note;
        if (note) text = `${note}. ${text || ''}`.trim();
      }
      if (text) {
        document.querySelectorAll('[data-open-status]').forEach((el) => {
          el.dataset.state = state;
          const t = el.querySelector('[data-open-text]');
          if (t) t.textContent = text;
        });
      }
      document.querySelectorAll(`[data-hours-table] tr[data-day="${now.day}"]`).forEach((tr) => tr.classList.add('is-today'));
    } catch (e) {
      /* keep the server-rendered hours */
    }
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
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        set(false);
        toggle.focus();
      }
    });
  }

  // ---- Menu map: pins and list highlight each other ---------------------
  document.querySelectorAll('.menu-map').forEach((section) => {
    const pins = [...section.querySelectorAll('.pin')];
    const rows = [...section.querySelectorAll('.map-list > li')];
    const activate = (place) => {
      pins.forEach((p) => p.classList.toggle('is-active', p.dataset.place === place));
      rows.forEach((r) => r.classList.toggle('is-active', r.dataset.place === place));
    };
    [...pins, ...rows].forEach((el) => {
      el.addEventListener('mouseenter', () => activate(el.dataset.place));
      el.addEventListener('focusin', () => activate(el.dataset.place));
    });
    section.addEventListener('mouseleave', () => activate(null));
    pins.forEach((p) =>
      p.addEventListener('click', (e) => {
        const row = section.querySelector(p.getAttribute('href'));
        if (!row) return;
        e.preventDefault();
        activate(p.dataset.place);
        row.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        const link = row.querySelector('a');
        if (link) link.focus({ preventScroll: true });
      }),
    );

    // One orchestrated moment: pins drop in north to south the first time the map is seen.
    if (!reduceMotion && 'IntersectionObserver' in window) {
      const r = section.getBoundingClientRect();
      if (r.top > window.innerHeight) {
        section.classList.add('is-waiting');
        pins.forEach((p, i) => (p.style.transitionDelay = `${i * 70}ms`));
        const io = new IntersectionObserver(
          (entries) => {
            if (entries.some((en) => en.isIntersecting)) {
              section.classList.remove('is-waiting');
              io.disconnect();
              setTimeout(() => pins.forEach((p) => (p.style.transitionDelay = '')), 1600);
            }
          },
          { threshold: 0.25 },
        );
        io.observe(section.querySelector('.italy'));
      }
    }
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
