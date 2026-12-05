/* =====================================================================
   CARAS PARTNER — hareket ve etkileşim
   GSAP / ScrollTrigger / Lenis yüklenmezse site yine eksiksiz çalışır;
   yalnızca hyperzoom ve yumuşak kaydırma devre dışı kalır.
   ===================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const HAS_GSAP = !!(window.gsap && window.ScrollTrigger);
const MOTION = HAS_GSAP && !REDUCED;
if (HAS_GSAP) gsap.registerPlugin(ScrollTrigger);

// Yıldız alanının hızını tüm modüller buradan besler.
const space = { boost: 0, warp: 0 };
let lenis = null;

// ===================== DUYURU ŞERİDİ =====================
(() => {
  const bar = $('#announceBar');
  const closeBtn = $('#announceClose');
  if (!bar || !closeBtn) return;
  if (localStorage.getItem('carasAnnounceDismissed')) { bar.classList.add('hidden'); return; }
  closeBtn.addEventListener('click', () => {
    bar.classList.add('hidden');
    localStorage.setItem('carasAnnounceDismissed', '1');
    if (HAS_GSAP) ScrollTrigger.refresh();
  });
})();

// ===================== GERİ SAYIM (3 günlük döngü, canlı siteyle aynı) =====================
(() => {
  const el = $('#countdownTimer');
  if (!el) return;
  const ANCHOR_MS = new Date('2026-08-10T00:00:00+03:00').getTime();
  const CYCLE_MS = 3 * 24 * 60 * 60 * 1000;
  const pad = (n) => String(n).padStart(2, '0');
  const tick = () => {
    const r = CYCLE_MS - ((Date.now() - ANCHOR_MS) % CYCLE_MS);
    const d = Math.floor(r / 86400000);
    el.textContent = (d > 0 ? d + ' Gün ' : '') + pad(Math.floor((r % 86400000) / 3600000)) + ':' + pad(Math.floor((r % 3600000) / 60000)) + ':' + pad(Math.floor((r % 60000) / 1000));
  };
  tick();
  setInterval(tick, 1000);
})();

// ===================== YILDIZ ALANI (hyperzoom) =====================
(() => {
  // Şablonla üretilen sayfalarda tuval yoksa ekle: tüm site aynı gökyüzünü paylaşır.
  let canvas = $('#space');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.className = 'space'; canvas.id = 'space'; canvas.setAttribute('aria-hidden', 'true');
    const nebula = document.createElement('div');
    nebula.className = 'nebula'; nebula.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas, nebula);
  }
  const ctx = canvas.getContext('2d');
  const COLORS = ['233,245,238', '233,245,238', '233,245,238', '233,245,238', '59,228,119', '200,245,96'];
  let w = 0, h = 0, dpr = 1, stars = [];

  const makeStar = (anyDepth) => ({
    x: (Math.random() * 2 - 1),
    y: (Math.random() * 2 - 1),
    z: anyDepth ? Math.random() * 0.98 + 0.02 : 1,
    c: COLORS[(Math.random() * COLORS.length) | 0],
  });

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = Math.floor(window.innerWidth * dpr);
    h = canvas.height = Math.floor(window.innerHeight * dpr);
    // Arka plan okumayı bölmesin: az sayıda, soluk yıldız.
    const count = Math.min(320, Math.floor((window.innerWidth * window.innerHeight) / (FINE ? 4800 : 6000)));
    stars = Array.from({ length: count }, () => makeStar(true));
  }

  // Kayan yıldızlar: sayfa dururken de gökyüzü hareket etsin.
  const meteors = [];
  let nextMeteor = 1.2;
  function drawMeteors(dt) {
    nextMeteor -= dt;
    if (nextMeteor <= 0 && meteors.length < 3) {
      nextMeteor = 1.4 + Math.random() * 2.8;
      const fromLeft = Math.random() < 0.5;
      meteors.push({
        x: fromLeft ? Math.random() * w * 0.6 : w * (0.4 + Math.random() * 0.6), y: Math.random() * h * 0.45,
        vx: (fromLeft ? 1 : -1) * (700 + Math.random() * 500) * dpr, vy: (260 + Math.random() * 260) * dpr, life: 0, max: 0.7 + Math.random() * 0.5,
      });
    }
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.life += dt; m.x += m.vx * dt; m.y += m.vy * dt;
      if (m.life > m.max) { meteors.splice(i, 1); continue; }
      const a = Math.sin((m.life / m.max) * Math.PI);
      const tx = m.x - m.vx * 0.16, ty = m.y - m.vy * 0.16;
      const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
      g.addColorStop(0, 'rgba(233,245,238,' + a + ')');
      g.addColorStop(0.3, 'rgba(200,245,96,' + a * 0.6 + ')');
      g.addColorStop(1, 'rgba(59,228,119,0)');
      ctx.strokeStyle = g; ctx.lineWidth = 2 * dpr;
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty); ctx.stroke();
    }
  }

  function draw(dt, speed) {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, span = Math.max(w, h) * 0.5;
    const streak = speed > 0.12;
    ctx.lineCap = 'round';
    for (const s of stars) {
      const pz = s.z;
      s.z -= speed * dt;
      if (s.z <= 0.02) { Object.assign(s, makeStar(false)); continue; }
      const x = cx + (s.x / s.z) * span, y = cy + (s.y / s.z) * span;
      if (x < -50 || x > w + 50 || y < -50 || y > h + 50) { Object.assign(s, makeStar(false)); continue; }
      const depth = 1 - s.z;
      const alpha = Math.min(0.75, depth * 0.6 + 0.05) * (0.8 + Math.min(space.warp, 1) * 0.2);
      const size = (depth * 1.3 + 0.35) * dpr;
      if (streak) {
        const tail = Math.min(1, pz + speed * 0.045);
        ctx.strokeStyle = `rgba(${s.c},${alpha})`;
        ctx.lineWidth = size;
        ctx.beginPath();
        ctx.moveTo(cx + (s.x / tail) * span, cy + (s.y / tail) * span);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.fillStyle = `rgba(${s.c},${alpha})`;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
    }
    
  }

  resize();
  window.addEventListener('resize', resize);

  if (REDUCED) { draw(0, 0); return; }

  let last = performance.now(), lastY = window.scrollY, running = true;
  function frame(now) {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const y = window.scrollY;
    const velocity = Math.abs(y - lastY) / Math.max(dt, 0.001); // px/sn
    lastY = y;
    // Kaydırma hızı yıldızları hızlandırmaz; yalnızca bilinçli geçiş anları (hero yakınlaşması, atlayış) hızlandırır.
    const target = space.boost;
    space.warp += (target - space.warp) * 0.09;
    draw(dt, 0.004 + space.warp * 1.3);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) { last = performance.now(); requestAnimationFrame(frame); }
  });
})();

// ===================== YUMUŞAK KAYDIRMA =====================
if (MOTION && FINE && window.Lenis) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('.assistant-messages, .booking-card').forEach((el) => el.setAttribute('data-lenis-prevent', ''));
}

// ===================== HYPERJUMP (sayfa içi bağlantılar) =====================
function hyperjump(target) {
  const flash = $('#jumpFlash');
  if (MOTION) {
    gsap.killTweensOf(space);
    gsap.timeline()
      .to(space, { boost: 1, duration: 0.35, ease: 'power2.in' })
      .to(space, { boost: 0, duration: 1.1, ease: 'power3.out' }, 0.75);
    if (flash) gsap.fromTo(flash, { opacity: 0 }, { opacity: 0.85, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.inOut', delay: 0.15 });
  }
  if (lenis) lenis.scrollTo(target, { offset: -84, duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else {
    const top = target.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top, behavior: REDUCED ? 'auto' : 'smooth' });
  }
}
document.addEventListener('click', (e) => {
  // Ana sayfadayken logo: sayfayı yenilemeden en üste dön.
  const brand = e.target.closest('a.brand');
  if (brand && $('#heroStage')) {
    e.preventDefault();
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
    return;
  }
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute('href');
  if (id.length < 2) return;
  const target = document.getElementById(id.slice(1));
  if (!target) return;
  e.preventDefault();
  hyperjump(target);
  history.replaceState(null, '', id);
});

// ===================== BAŞLIKLAR: kelime kelime açılış =====================
(() => {
  if (REDUCED) return;
  let i = 0;
  const wrapWords = (node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const outer = document.createElement('span'); outer.className = 'w';
          const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
          outer.appendChild(inner); frag.appendChild(outer);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== 'BR') wrapWords(child);
    });
  };
  $$('.section-head h2, .film-head h2, .logos-heading, .cta-banner h2, .contact-info h2, .ref-hero h1, .enterprise-band h3, .blog-hero h1, .article-hero h1, .legal-hero h1, .service-group-head h2').forEach((h) => {
    i = 0;
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    wrapWords(h);
    h.classList.add('split');
    // Görünüme girince açılması için gözlemciye dahil et.
    if (!h.closest('.reveal')) h.classList.add('reveal');
  });
})();

// ===================== SCROLL REVEAL =====================
(() => {
  const els = $$('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in-view')); return; }
  // Aynı ızgaradaki kartlar sırayla gelsin.
  $$('.stat-grid, .feature-grid, .service-grid, .pricing-grid, .principle-list, .faq-list').forEach((grid) => {
    $$(':scope > .reveal', grid).forEach((el, i) => el.style.setProperty('--d', i % 4));
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el) => io.observe(el));
})();

// ===================== HEADER =====================
(() => {
  const header = $('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ===================== MOBİL MENÜ =====================
(() => {
  const burger = $('#burgerBtn');
  const nav = $('#mainNav');
  if (!burger || !nav) return;
  const set = (open) => {
    nav.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  burger.addEventListener('click', () => set(!nav.classList.contains('open')));
  $$('a', nav).forEach((link) => link.addEventListener('click', () => set(false)));
  window.addEventListener('pageshow', () => set(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
})();

// ===================== AÇILIŞ + HERO =====================
(() => {
  const pre = $('#preloader');
  const title = $('.hero-title');

  // Başlığı harflere böl (ekran okuyucu h1'in aria-label'ını okur).
  $$('[data-split]').forEach((el) => {
    el.innerHTML = el.textContent.split('').map((ch) => `<span class="ch">${ch}</span>`).join('');
  });

  if (!MOTION) { if (pre) pre.classList.add('done'); return; }

  const chars = $$('.hero-title .ch, .hero-title .dot');
  const rest = $$('.orbit, .eyebrow, .hero-sub, .hero-actions, .hud, .scroll-hint, .hero-strip');
  if (title) {
    gsap.set(chars, { yPercent: 115, rotate: 6 });
    gsap.set(rest, { opacity: 0, y: 24 });
  }

  const intro = () => {
    if (pre) pre.classList.add('done');
    if (!title) return;
    gsap.fromTo(space, { boost: 1.6 }, { boost: 0, duration: 2, ease: 'power3.out' });
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.to(chars, { yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.035 }, 0.15)
      .to(rest, { opacity: 1, y: 0, duration: 1, stagger: 0.07 }, 0.55)
      .fromTo('.orbit', { scale: 0.4 }, { scale: 1, duration: 1.4, ease: 'elastic.out(1,0.6)' }, 0.55);
  };

  if (!pre) { intro(); return; }
  const fill = $('#preloaderFill'), num = $('#preloaderNum');
  const counter = { v: 0 };
  gsap.to(counter, {
    v: 100, duration: 1.15, ease: 'power2.inOut',
    onUpdate: () => {
      if (fill) fill.style.transform = `scaleX(${counter.v / 100})`;
      if (num) num.textContent = Math.round(counter.v);
    },
    onComplete: intro,
  });
})();

// ===================== HERO HYPERZOOM =====================
(() => {
  const stage = $('#heroStage'), inner = $('#heroInner'), dot = $('#heroDot'), portal = $('#portal');
  if (!MOTION || !stage || !inner) return;

  // Yakınlaşma, "Büyür." kelimesinin noktasına doğru olur.
  const setOrigin = () => {
    if (!dot || window.scrollY > 20) return;
    const a = inner.getBoundingClientRect(), b = dot.getBoundingClientRect();
    inner.style.transformOrigin = `${b.left - a.left + b.width / 2}px ${b.top - a.top + b.height * 0.78}px`;
  };
  setOrigin();
  window.addEventListener('load', setOrigin);
  window.addEventListener('resize', setOrigin);

  const zoom = FINE ? 18 : 8;
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: stage, start: 'top top', end: 'bottom bottom', scrub: 0.5,
      onUpdate: (self) => { space.boost = Math.sin(self.progress * Math.PI) * 0.7; },
      onLeave: () => { space.boost = 0; },
      onLeaveBack: () => { space.boost = 0; },
    },
  });
  tl.to('.hud, .scroll-hint, .hero-strip', { opacity: 0, duration: 0.2, ease: 'none' }, 0)
    .to(inner, { scale: zoom, duration: 1, ease: 'power3.in' }, 0)
    .to(inner, { opacity: 0, duration: 0.3, ease: 'none' }, 0.6);
  if (portal) {
    tl.fromTo(portal, { scale: 0, opacity: 0 }, { scale: 1.2, opacity: 0.9, duration: 0.35, ease: 'power2.in' }, 0.45)
      .to(portal, { scale: 3.4, opacity: 0, duration: 0.2, ease: 'none' }, 0.8);
  }
})();

// ===================== FİLM =====================
(() => {
  const section = $('#film'), frame = $('#filmFrame'), video = $('#filmVideo');
  if (!section || !video) return;
  video.addEventListener('error', () => section.remove());
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !REDUCED) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.35 }).observe(video);
  }
  if (!MOTION) return;
  // Çerçeve yok: film ölçeklenmez, kaydırdıkça yumuşakça belirir.
  gsap.fromTo(frame, { opacity: 0 }, {
    opacity: 1, ease: 'none',
    scrollTrigger: { trigger: frame, start: 'top 95%', end: 'top 45%', scrub: 0.5 },
  });
})();

// ===================== INFINITY ZOOM =====================
// Kaydırma ilerledikçe tünel halkaları ve kelimeler üstel olarak büyüyüp
// kameranın içinden geçer; her kelime bir sonrakinin içinden doğar.
(() => {
  const section = $('#infinity');
  if (!MOTION || !section) return;
  document.documentElement.classList.add('inf-on');
  const rings = $$('.tunnel i', section), words = $$('.inf-word', section), readout = $('#infZoom');
  const N = rings.length, W = words.length;
  const state = { p: 0 };

  const render = () => {
    const p = state.p;
    rings.forEach((ring, i) => {
      const phase = (p * 5 + i / N) % 1;
      const scale = 0.03 * Math.pow(110, phase);
      ring.style.transform = `scale(${scale}) rotate(${i * 13 + p * 160}deg)`;
      ring.style.opacity = Math.sin(phase * Math.PI) * 0.85;
    });
    words.forEach((word, k) => {
      let x = p * W - k;
      if (k === W - 1) x = Math.min(x, 0.5); // son kelime okunur halde kalır
      if (x <= 0 || x >= 1) { word.style.opacity = 0; return; }
      const scale = 0.08 * Math.pow(160, x);
      const opacity = x < 0.18 ? x / 0.18 : x > 0.72 ? Math.max(0, (1 - x) / 0.28) : 1;
      word.style.transform = `scale(${scale})`;
      word.style.opacity = opacity;
    });
    if (readout) readout.textContent = Math.round(Math.pow(160, p * W)).toLocaleString('tr-TR');
  };

  gsap.to(state, {
    p: 1, ease: 'none', onUpdate: render,
    scrollTrigger: {
      trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.4,
      onToggle: (self) => { space.boost = self.isActive ? 0.12 : 0; },
    },
  });
  render();
})();

// ===================== SÜREÇ: YATAY YOLCULUK (masaüstü) =====================
(() => {
  const section = $('#surec'), track = $('#timelineTrack'), fill = $('#trajectoryFill');
  const items = $$('.timeline-item');
  if (!items.length) return;

  // Dokunmatik cihazlarda dokununca öne çıkar.
  items.forEach((item) => {
    item.addEventListener('click', () => {
      const was = item.classList.contains('focused');
      items.forEach((el) => el.classList.remove('focused'));
      if (!was) item.classList.add('focused');
    });
  });

  if (!MOTION || !section || !track) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('active', e.isIntersecting)), { threshold: 0.6 });
      items.forEach((el) => io.observe(el));
    }
    return;
  }

  ScrollTrigger.matchMedia({
    '(min-width: 1024px)': () => {
      document.documentElement.classList.add('h-scroll');
      const distance = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth + 64);
      const tween = gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: section, start: 'center center', end: () => '+=' + distance(), pin: true, scrub: 0.6,
          invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (self) => {
            if (fill) fill.style.setProperty('--p', self.progress.toFixed(3));
            const active = Math.round(self.progress * (items.length - 1));
            items.forEach((el, i) => el.classList.toggle('active', i === active));
          },
        },
      });
      return () => {
        document.documentElement.classList.remove('h-scroll');
        tween.scrollTrigger && tween.scrollTrigger.kill();
        gsap.set(track, { clearProps: 'transform' });
      };
    },
  });
})();

// ===================== BÖLÜMLER ARASI UÇUŞ =====================
// Her bölüm uzaktan yaklaşarak gelir.
(() => {
  if (!MOTION) return;
  const small = window.innerWidth < 700;
  $$('.section > .wrap, .logos-section, .film-head').forEach((el) => {
    const section = el.closest('section') || el;
    gsap.fromTo(el, { scale: small ? 0.9 : 0.8, opacity: 0.15, transformOrigin: '50% 0%' }, {
      scale: 1, opacity: 1, ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: section, start: 'top 100%', end: 'top 48%', scrub: 0.5 },
    });
    // Çıkışta soldurma yok: okunmakta olan son satırlar kaybolmasın.
  });
  ScrollTrigger.sort();
})();

// ===================== HIZA DUYARLI ŞERİT =====================
(() => {
  const rows = $$('.velocity-row');
  if (!rows.length || REDUCED) return;
  const state = rows.map((row) => ({ row, dir: parseFloat(row.dataset.dir) || 1, x: 0, half: 0 }));
  const measure = () => state.forEach((r) => { r.half = r.row.scrollWidth / 2; });
  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  let last = performance.now(), lastY = window.scrollY, skew = 0;
  const frame = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    const dy = window.scrollY - lastY; lastY = window.scrollY;
    skew += (Math.max(-14, Math.min(14, dy * 0.35)) - skew) * 0.12;
    state.forEach((r) => {
      if (!r.half) return;
      // Kendi kendine akmaz; yalnızca sayfa kaydırılırken hareket eder.
      r.x += r.dir * dy * 0.9;
      r.x = ((r.x % r.half) + r.half) % r.half;
      r.row.style.transform = 'translate3d(' + (-r.x) + 'px,0,0) skewX(' + (-skew * r.dir) + 'deg)';
    });
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();

// ===================== HERO: fareyle derinlik =====================
(() => {
  const hero = $('.hero'), orbit = $('.orbit'), title = $('.hero-title');
  if (!MOTION || !FINE || !hero || !orbit) return;
  const ox = gsap.quickTo(orbit, 'x', { duration: 0.8, ease: 'power3' }), oy = gsap.quickTo(orbit, 'y', { duration: 0.8, ease: 'power3' });
  const tx = gsap.quickTo(title, 'x', { duration: 1.1, ease: 'power3' }), ty = gsap.quickTo(title, 'y', { duration: 1.1, ease: 'power3' });
  hero.addEventListener('mousemove', (e) => {
    const px = e.clientX / window.innerWidth - 0.5, py = e.clientY / window.innerHeight - 0.5;
    ox(px * -60); oy(py * -40); tx(px * 22); ty(py * 14);
  });
})();

// ===================== SAYAÇLAR =====================
(() => {
  if (!('IntersectionObserver' in window)) return;
  const run = (el, render) => {
    if (REDUCED) { render(1); return; }
    const start = performance.now(), duration = 1600;
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      render(1 - Math.pow(1 - p, 4));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, '')).replace('.', ',');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);
      if (el.dataset.count) {
        const target = parseFloat(el.dataset.count), suffix = el.dataset.suffix || '';
        const decimals = (el.dataset.count.split('.')[1] || '').length;
        run(el, (e) => { el.textContent = fmt(+(target * e).toFixed(decimals)) + suffix; });
      } else {
        const H = parseInt(el.dataset.hours, 10), M = parseInt(el.dataset.minutes, 10);
        run(el, (e) => { el.textContent = Math.round(H * e) + 's ' + Math.round(M * e) + 'd'; });
      }
    });
  }, { threshold: 0.5 });
  $$('.stat-num[data-count], .stat-num[data-hours]').forEach((el) => io.observe(el));
})();

// ===================== İMLEÇ, EĞİM, MIKNATIS (yalnızca fare) =====================
(() => {
  if (!FINE || REDUCED) return;

  const cursor = $('#cursor');
  if (cursor && HAS_GSAP) {
    const x = gsap.quickTo(cursor, 'x', { duration: 0.25, ease: 'power3' });
    const y = gsap.quickTo(cursor, 'y', { duration: 0.25, ease: 'power3' });
    window.addEventListener('mousemove', (e) => { cursor.classList.add('on'); x(e.clientX); y(e.clientY); }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('on'));
    document.addEventListener('mouseover', (e) => {
      cursor.classList.toggle('hot', !!e.target.closest('a, button, [data-tilt], .timeline-item, .logo-item'));
    });
  }

  $$('[data-tilt], .tile-card, .blog-card').forEach((card) => {
    card.setAttribute('data-tilt', '');
    card.addEventListener('pointerenter', () => card.classList.add('tilting'));
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', px * 100 + '%');
      card.style.setProperty('--my', py * 100 + '%');
      card.style.setProperty('--ry', (px - 0.5) * 9 + 'deg');
      card.style.setProperty('--rx', (0.5 - py) * 9 + 'deg');
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  if (HAS_GSAP) {
    $$('[data-magnetic]').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4, ease: 'power3.out' });
      });
      btn.addEventListener('mouseleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,0.4)' }));
    });
  }
})();

// ===================== ÇEREZ BANDI =====================
(() => {
  const banner = $('#cookieBanner');
  if (!banner) return;
  if (localStorage.getItem('carasCookieConsent')) { banner.hidden = true; return; }
  banner.hidden = false;
  const choose = (value) => () => { localStorage.setItem('carasCookieConsent', value); banner.hidden = true; };
  $('#cookieAccept').addEventListener('click', () => {
    // Kabul edilince Google ölçümüne izin ver (kimlik girilmemişse gtag yoktur).
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'granted' });
  });
  $('#cookieAccept').addEventListener('click', choose('accepted'));
  $('#cookieReject').addEventListener('click', choose('rejected'));
})();

// ===================== MENÜ AÇILIRLARI: dışarı tıklayınca kapan =====================
(() => {
  const drops = $$('.nav-dropdown');
  if (!drops.length) return;
  document.addEventListener('click', (e) => drops.forEach((d) => { if (!d.contains(e.target)) d.removeAttribute('open'); }));
})();

// ===================== FOOTER YILI =====================
(() => { const y = $('#year'); if (y) y.textContent = new Date().getFullYear(); })();

// ===================== S.S.S =====================
$$('.faq-item').forEach((item) => {
  const btn = $('.faq-question', item);
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    $$('.faq-item.open').forEach((openItem) => {
      if (openItem === item) return;
      openItem.classList.remove('open');
      $('.faq-question', openItem).setAttribute('aria-expanded', 'false');
    });
    item.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', String(!isOpen));
    if (HAS_GSAP) setTimeout(() => ScrollTrigger.refresh(), 600);
  });
});

// ===================== CARAS ASİSTAN =====================
// Tarayıcıda çalışır, hiçbir yapay zekâ API'sine bağlanmaz: ücretsiz ve limitsiz.
// Bildiği her şey assets/asistan-bilgi.json'dadır; bu dosyayı scripts/build-assistant.js
// sitenin kendi sayfalarından (paketler, S.S.S, hizmetler, sektörler, blog) üretir.
// Soruya en uygun kaydı bulur, kısa yanıt + ilgili sayfa bağlantısı verir; emin
// olamadığında soruyu önceden yazılmış olarak WhatsApp'a yönlendirir.
const ASSISTANT_KB_URL = (() => {
  const src = (document.currentScript && document.currentScript.src) || '';
  try { return new URL('assets/asistan-bilgi.json', src || location.href).href; } catch (e) { return '/assets/asistan-bilgi.json'; }
})();

(() => {
  const fab = $('#assistantFab');
  const panel = $('#assistantPanel');
  if (!fab || !panel) return;
  const closeBtn = $('#assistantClose');
  const messagesEl = $('#assistantMessages');
  const form = $('#assistantForm');
  const input = $('#assistantInput');
  const teaser = $('#assistantTeaser');
  const teaserClose = $('#assistantTeaserClose');
  const subtitle = $('.assistant-subtitle', panel);
  if (subtitle) subtitle.textContent = 'Hizmetler, fiyatlar ve süreç hakkında sorun';

  let WA_BASE = 'https://wa.me/905554452414';
  let hasInteracted = false;
  let started = false;
  let lastQuestion = '';

  // ---------- metin işleme ----------
  const TR = { 'ı': 'i', 'ğ': 'g', 'ü': 'u', 'ş': 's', 'ö': 'o', 'ç': 'c', 'â': 'a', 'î': 'i', 'û': 'u' };
  const norm = (s) => String(s).toLocaleLowerCase('tr').replace(/[ığüşöçâîû]/g, (c) => TR[c]).replace(/[^a-z0-9₺]+/g, ' ').trim();
  const STOP = new Set('ve ile bir bu su o mi mu mi mudur midir ne ama icin gibi da de ki ya veya cok daha en her hangi siz sizin biz bizim ben benim var yok olan olarak nasil nedir neler nelerdir hakkinda bilgi almak istiyorum isterim acaba lutfen merhaba selam rica ederim musunuz misiniz mi'.split(' '));
  // Eş anlamlılar: kullanıcının kelimesi → bilgi bankasındaki kelime
  const SYN = {
    ucret: 'fiyat', para: 'fiyat', tutar: 'fiyat', maliyet: 'fiyat', kac: 'fiyat', pahali: 'fiyat', ucuz: 'fiyat', butce: 'butce',
    insta: 'instagram', ig: 'instagram', facebook: 'meta', fb: 'meta', face: 'meta',
    site: 'web', websitesi: 'web', siteniz: 'web', sayfa: 'web',
    numara: 'telefon', tel: 'telefon', ara: 'telefon', adres: 'adres', konum: 'adres', nerede: 'adres', nerdesiniz: 'adres',
    randevu: 'gorusme', toplanti: 'gorusme', zoom: 'gorusme', gorusmek: 'gorusme', gorusebilir: 'gorusme',
    yapay: 'ai', zeka: 'ai', otomasyon: 'otomasyon', bot: 'otomasyon', chatbot: 'otomasyon',
    harita: 'haritalar', maps: 'haritalar', google: 'google', seo: 'seo',
    iptal: 'iptal', sozlesme: 'sozlesme', taahhut: 'sozlesme', iade: 'iade', fatura: 'fatura', kdv: 'fatura',
  };
  const stem = (w) => (w.length > 6 ? w.slice(0, 6) : w);
  // Soru kalıbı kelimeleri (kök hâliyle): anlam taşımaz, eşleşmeyi bulandırır.
  const STOP_STEMS = new Set('bana bize sana yapars yapabi yapiyo yapmak verir veriyo musun yardim istiyo ogrenm almak alabil olur olurmu'.split(' '));
  // Ekli kelimeleri ortak köke indir: "fiyatı", "fiyatlarınız" → "fiyat".
  const ROOTS = [['fiyat', 'fiyat'], ['ucret', 'fiyat'], ['butce', 'butce'], ['reklam', 'reklam'], ['instagram', 'instagram'],
    ['hizmet', 'hizmet'], ['paket', 'paket'], ['telefon', 'telefon'], ['gorus', 'gorusme'], ['randevu', 'gorusme'],
    ['sehir', 'sehir'], ['otomasyon', 'otomasyon'], ['referans', 'referans'], ['iletisim', 'iletisim'], ['surec', 'surec']];
  const root = (w) => { for (const [p, r] of ROOTS) if (w.startsWith(p)) return r; return null; };
  const tokens = (s) => norm(s).split(' ').filter((w) => w && w.length > 1 && !STOP.has(w))
    .map((w) => stem(root(w) || SYN[w] || SYN[stem(w)] || w)).filter((w) => !STOP_STEMS.has(w));

  // ---------- bilgi bankası ----------
  let kbPromise = null;
  let index = null;
  const TYPE_BOOST = { core: 1.4, price: 1.6, faq: 1.15, service: 1.1, industry: 1, article: 0.85 };
  function loadKb() {
    if (kbPromise) return kbPromise;
    kbPromise = fetch(ASSISTANT_KB_URL).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((kb) => {
      if (kb.whatsapp) WA_BASE = kb.whatsapp;
      const df = new Map();
      const docs = kb.docs.map((d) => {
        const title = new Set(tokens(d.title));
        const keys = new Set(tokens(d.keywords || ''));
        const body = new Set(tokens(d.text + ' ' + (d.list || []).join(' ')));
        new Set([...title, ...keys, ...body]).forEach((t) => df.set(t, (df.get(t) || 0) + 1));
        return { d, title, keys, body };
      });
      const N = docs.length;
      index = { docs, idf: (t) => Math.log(1 + N / (1 + (df.get(t) || 0))) };
      return index;
    });
    return kbPromise;
  }

  function search(q) {
    const qt = [...new Set(tokens(q))];
    if (!qt.length || !index) return [];
    // Fiyat kayıtları yalnızca soru fiyatla ilgiliyse öne çıksın.
    const asksPrice = qt.includes('fiyat');
    return index.docs.map((x) => {
      let score = 0, hits = 0;
      for (const t of qt) {
        const w = index.idf(t);
        const s = (x.title.has(t) ? 3 : 0) + (x.keys.has(t) ? 2.5 : 0) + (x.body.has(t) ? 1 : 0);
        if (s) { hits++; score += w * Math.min(s, 4); }
      }
      // Sorudaki kelimelerin ne kadarı karşılandı?
      const coverage = hits / qt.length;
      const hasPrice = x.d.type === 'price' || x.d.id === 'paketler' || x.d.id === 'hizmet-fiyatlari';
      let boost = TYPE_BOOST[x.d.type] || 1;
      if (hasPrice && !asksPrice) boost *= 0.5;
      if (!hasPrice && asksPrice) boost *= 0.6;
      // Başlığı soruyla daha çok örtüşen (kısa ve odaklı) kayıt öne çıksın.
      let titleHits = 0;
      for (const t of qt) if (x.title.has(t)) titleHits++;
      if (x.title.size) score += 2 * (titleHits / x.title.size) * qt.reduce((m, t) => Math.max(m, index.idf(t)), 0);
      return { d: x.d, score: score * (0.4 + coverage) * boost, coverage };
    }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
  }

  // ---------- arayüz ----------
  const scrollDown = () => { messagesEl.scrollTop = messagesEl.scrollHeight; };
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const waLink = (msg) => WA_BASE + '?text=' + encodeURIComponent(msg);
  const pageUrl = (u) => { try { return new URL(u.replace(/^\//, ''), new URL('./', ASSISTANT_KB_URL.replace(/assets\/asistan-bilgi\.json$/, ''))).href; } catch (e) { return u; } };

  function addUser(text) {
    messagesEl.appendChild(el('div', 'assistant-msg assistant-msg-user', text));
    scrollDown();
  }
  function addBot({ text, list, after, link, wa, chips }) {
    const msg = el('div', 'assistant-msg assistant-msg-bot');
    if (text) msg.appendChild(el('p', null, text));
    if (list && list.length) {
      const ul = el('ul', 'assistant-list');
      list.forEach((li) => ul.appendChild(el('li', null, li)));
      msg.appendChild(ul);
    }
    if (after) msg.appendChild(el('p', 'assistant-note', after));
    if (link || wa) {
      const actions = el('div', 'assistant-actions');
      if (link) {
        const a = el('a', 'assistant-link', link.label + ' →');
        a.href = pageUrl(link.url);
        actions.appendChild(a);
      }
      if (wa) {
        const b = el('a', 'assistant-wa', wa.label || "WhatsApp'tan yazın");
        b.href = waLink(wa.msg); b.target = '_blank'; b.rel = 'noopener';
        actions.appendChild(b);
      }
      msg.appendChild(actions);
    }
    messagesEl.appendChild(msg);
    if (chips && chips.length) showChips(chips);
    scrollDown();
  }
  function showChips(list) {
    $$('.assistant-chips', messagesEl).forEach((c) => c.remove());
    const row = el('div', 'assistant-chips');
    list.forEach((label) => {
      const b = el('button', 'assistant-chip', label);
      b.type = 'button';
      b.addEventListener('click', () => ask(label));
      row.appendChild(b);
    });
    messagesEl.appendChild(row);
    scrollDown();
  }
  function showTyping() {
    const t = el('div', 'assistant-msg assistant-msg-bot assistant-msg-typing');
    t.append(el('span'), el('span'), el('span'));
    messagesEl.appendChild(t); scrollDown();
    return t;
  }

  const START_CHIPS = ['Paketler ve fiyatlar', 'Hangi hizmetleri veriyorsunuz?', 'Ücretsiz görüşme', 'İletişim bilgileri'];
  const handoff = (q) => `Merhaba, web sitenizdeki asistandan yazıyorum. Sorum: ${q}`;

  // ---------- yanıt üretme ----------
  function reply(q) {
    const n = norm(q);
    if (/^(merhaba|selam|selamlar|slm|mrb|iyi gunler|iyi aksamlar|gunaydin|hey|alo)\b/.test(n) && tokens(q).length <= 1) {
      return { text: 'Merhaba! 👋 Hizmetlerimiz, paketlerimiz ve fiyatlarımız hakkında sorularınızı yanıtlayabilirim. Ne öğrenmek istersiniz?', chips: START_CHIPS };
    }
    if (/\b(tesekkur|sagol|sagolun|eyv|tesekkurler|cok iyi|harika)\b/.test(n)) {
      return { text: 'Rica ederim! Başka bir sorunuz olursa buradayım. Detayları ekibimizle konuşmak isterseniz WhatsApp’tan yazabilirsiniz.', wa: { msg: 'Merhaba, web sitenizdeki asistandan yazıyorum.' }, chips: START_CHIPS };
    }
    if (/\b(insan|yetkili|temsilci|canli destek|biriyle|ekibinizle|musteri hizmet|whatsapp)/.test(n) && !/fiyat|api|otomasyon|kurulum/.test(n)) {
      return { text: 'Tabii, sizi doğrudan ekibimize bağlayayım. Aşağıdaki butona dokunduğunuzda WhatsApp sohbetimiz açılır.', wa: { msg: handoff(lastQuestion || q), label: 'WhatsApp’ta ekibe bağlan' } };
    }

    const results = search(q);
    const top = results[0];
    // Eşik: zayıf eşleşmede uydurmak yerine ekibe yönlendir.
    if (!top || top.score < 2.2 || top.coverage < 0.34) {
      return {
        text: 'Bu soruyu en doğru şekilde ekibimiz yanıtlar. Sorunuzu WhatsApp’a hazır olarak aktarıyorum; tek dokunuşla gönderebilirsiniz.',
        wa: { msg: handoff(q), label: 'Sorumu WhatsApp’tan gönder' },
        chips: START_CHIPS,
      };
    }
    const d = top.d;
    const linkLabel = { core: 'Sayfaya git', price: 'Tüm fiyatlar', faq: 'Detaylı bilgi', service: 'Hizmet sayfası', industry: 'Sektör sayfası', article: 'Yazının tamamı' }[d.type] || 'Detaylı bilgi';
    const related = results.slice(1).filter((r) => r.d.type !== 'faq' && r.d.title !== d.title && r.score > top.score * 0.55).slice(0, 2).map((r) => r.d.title);
    return {
      text: d.text,
      list: d.list,
      after: d.after,
      link: d.url ? { url: d.url, label: linkLabel } : null,
      wa: { msg: d.wa || handoff(q), label: d.type === 'price' || d.id === 'paketler' ? 'Teklif / bilgi al' : 'WhatsApp’tan sorun' },
      chips: related.length ? related : null,
    };
  }

  async function ask(q) {
    q = String(q).trim().slice(0, 300);
    if (!q) return;
    $$('.assistant-chips', messagesEl).forEach((c) => c.remove());
    addUser(q);
    input.value = '';
    const typing = showTyping();
    const started = performance.now();
    let out;
    try {
      await loadKb();
      out = reply(q);
    } catch (e) {
      out = { text: 'Şu anda bilgilere ulaşamadım. Sorunuzu doğrudan ekibimize iletebilirsiniz.', wa: { msg: handoff(q), label: 'Sorumu WhatsApp’tan gönder' } };
    }
    lastQuestion = q;
    // Doğal görünmesi için kısa bir yazıyor... süresi
    const wait = Math.max(0, 450 + Math.min(500, q.length * 8) - (performance.now() - started));
    setTimeout(() => { typing.remove(); addBot(out); }, wait);
  }

  // ---------- panel ----------
  function openPanel() {
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add('open'));
    fab.setAttribute('aria-expanded', 'true');
    hideTeaser();
    hasInteracted = true;
    sessionStorage.setItem('carasAsistanSeen', '1');
    loadKb().catch(() => {});
    if (!started) { started = true; showChips(START_CHIPS); }
    if (FINE) setTimeout(() => input.focus(), 250);
  }
  function closePanel() {
    panel.classList.remove('open');
    fab.setAttribute('aria-expanded', 'false');
    setTimeout(() => { panel.hidden = true; }, 300);
  }
  function showTeaser() {
    if (hasInteracted || sessionStorage.getItem('carasAsistanSeen')) return;
    teaser.classList.add('open');
  }
  function hideTeaser() { teaser.classList.remove('open'); }

  fab.addEventListener('click', () => (panel.classList.contains('open') ? closePanel() : openPanel()));
  closeBtn.addEventListener('click', closePanel);
  teaser.addEventListener('click', openPanel);
  teaserClose.addEventListener('click', (e) => {
    e.stopPropagation();
    hasInteracted = true;
    sessionStorage.setItem('carasAsistanSeen', '1');
    hideTeaser();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) closePanel(); });
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });

  // Oturum başına bir kez, hero yakınlaşması bittikten sonra göster.
  setTimeout(showTeaser, 6500);
})();

// ===================== İLETİŞİM FORMU -> WHATSAPP =====================
(() => {
  const form = $('#contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#name').value.trim();
    const brand = $('#brand').value.trim();
    const phone = $('#phone').value.trim();
    const message = $('#message').value.trim();

    let text = `Merhaba, Caras Partner web sitesinden yazıyorum.\n\nAd Soyad: ${name}`;
    if (brand) text += `\nMarka/İşletme: ${brand}`;
    text += `\nTelefon: ${phone}`;
    if (message) text += `\nMesaj: ${message}`;

    window.open(`https://wa.me/905554452414?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
})();

// ===================== ÖLÇÜM OLAYLARI =====================
// GA4 kimliği girilmemişse window.gtag yoktur ve bu bölüm hiçbir şey yapmaz.
// Kişisel veri (ad, telefon, mesaj) gönderilmez.
(() => {
  if (!window.gtag) return;
  const send = (name, params) => window.gtag('event', name, params || {});
  document.addEventListener('click', (e) => {
    if (!e.target.closest) return;
    const link = e.target.closest('a[href]');
    if (link) {
      const href = link.getAttribute('href') || '';
      const params = { link_text: (link.textContent || '').trim().slice(0, 60), page_path: location.pathname };
      if (link.matches('a[href*="wa.me/"]')) send('whatsapp_click', params);
      else if (href.startsWith('tel:')) send('phone_click', params);
      else if (/rezervasyon$/.test(href) || href.includes('rezervasyon.html')) send('booking_cta_click', params);
    }
    if (e.target.closest('#assistantFab')) send('assistant_open', { page_path: location.pathname });
  });
  const form = $('#contactForm');
  if (form) form.addEventListener('submit', () => send('contact_form_submit', { page_path: location.pathname }));
})();

// Yazı tipleri ve görseller yüklenince ölçüleri yenile.
window.addEventListener('load', () => { if (HAS_GSAP) ScrollTrigger.refresh(); });
