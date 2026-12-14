// ---------- nav scroll state ----------
const nav = document.querySelector('.nav');
function onScroll() {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 20);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- mobile menu ----------
const burger = document.querySelector('.nav-burger');
const mobilePanel = document.querySelector('.mobile-panel');
if (burger && mobilePanel) {
  burger.addEventListener('click', () => mobilePanel.classList.toggle('show'));
  mobilePanel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobilePanel.classList.remove('show')));
}

// ---------- reveal on scroll ----------
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// stagger index assignment
document.querySelectorAll('.stagger').forEach(group => {
  [...group.children].forEach((child, i) => child.style.setProperty('--i', i));
});
// FAQ questions come in one after another
document.querySelectorAll('.faq-item').forEach((item, i) => item.style.setProperty('--i', i));

// ---------- headings stay still ----------
// The block around a heading keeps its entrance for the lines under it (text-lead), but the
// heading itself is simply there.
document.querySelectorAll('.section-title, .cta-wall-content h2, .page-hero h1, .cta-banner h2').forEach(h => {
  h.classList.add('still');
  const lead = h.closest('.reveal');
  if (lead && lead !== h) lead.classList.add('text-lead');
});

// ---------- auth modal ----------
const modalOverlay = document.getElementById('auth-modal');
const openTriggers = document.querySelectorAll('[data-open-auth]');
const closeTriggers = document.querySelectorAll('[data-close-auth]');
const modalTabs = document.querySelectorAll('.modal-tab');
const authForm = document.getElementById('auth-form');
const authToast = document.getElementById('auth-toast');
const registerFields = document.getElementById('register-only');
const modalTitle = document.getElementById('modal-title');
const modalSub = document.getElementById('modal-sub');
const modalSubmitBtn = document.getElementById('modal-submit-btn');

function openAuth(mode) {
  if (!modalOverlay) return;
  modalOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
  setAuthMode(mode || 'login');
}
function closeAuth() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove('show');
  document.body.style.overflow = '';
  if (authToast) authToast.classList.remove('show');
}
function setAuthMode(mode) {
  modalTabs.forEach(t => t.classList.toggle('active', t.dataset.mode === mode));
  if (registerFields) registerFields.style.display = mode === 'register' ? 'block' : 'none';
  if (modalTitle) modalTitle.textContent = mode === 'register' ? '创建账户' : '欢迎回来';
  if (modalSub) modalSub.textContent = mode === 'register' ? '注册 LuxReal，开启电影级影像创作' : '登录以继续你的创作';
  if (modalSubmitBtn) modalSubmitBtn.textContent = mode === 'register' ? '创建账户' : '登录';
  const pw = document.getElementById('auth-password');
  if (pw) pw.autocomplete = mode === 'register' ? 'new-password' : 'current-password';
  if (authToast) authToast.classList.remove('show');
  if (window.luxI18n && modalOverlay) luxI18n.apply(modalOverlay);
}

openTriggers.forEach(el => el.addEventListener('click', (e) => {
  e.preventDefault();
  openAuth(el.dataset.openAuth || 'login');
}));
closeTriggers.forEach(el => el.addEventListener('click', closeAuth));
modalTabs.forEach(tab => tab.addEventListener('click', () => setAuthMode(tab.dataset.mode)));
if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeAuth(); });
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAuth(); });
if (authForm) {
  authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (authToast) authToast.classList.add('show');
  });
}

// ---------- motion preferences ----------
// The English layout follows the ui-ux-pro-max rules: it honours prefers-reduced-motion (the hero
// holds a still and nothing auto-rotates) and gives the hero video a visible pause control.
const reduceMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
function motionOff() {
  return document.documentElement.lang === 'en' && !!reduceMotionQuery && reduceMotionQuery.matches;
}

// ---------- hero background video sequence ----------
// the clips play back to back as a hard cut. Starting playback has some latency, so the next
// clip (buffered and parked on its first frame) is started hidden a few frames before the
// current one ends; when it ends the two simply swap, with no frozen frame in between
const heroBgVideos = document.querySelectorAll('.hero-bg-video');
const HERO_CUT_LEAD = 0.2; // seconds
if (heroBgVideos.length > 1) {
  function playHeroBgVideo(index) {
    const next = heroBgVideos[index];
    if (next.paused) next.play().catch(() => {});
    // the outgoing clip stays visible underneath for a moment, so if the incoming one hasn't
    // painted its frame yet (Safari doesn't always decode hidden video) there is no blank flash
    heroBgVideos.forEach(video => {
      if (video === next) { video.classList.remove('leaving'); video.classList.add('active'); return; }
      if (!video.classList.contains('active')) return;
      video.classList.remove('active'); video.classList.add('leaving');
      setTimeout(() => {
        video.classList.remove('leaving');
        if (!video.classList.contains('active')) { video.pause(); video.currentTime = 0; }
      }, 300);
    });
    // in the same task as the cut, so the beast cut-out layer switches with the picture
    document.dispatchEvent(new CustomEvent('hero:cut'));
  }
  heroBgVideos.forEach((video, i) => {
    const nextIndex = (i + 1) % heroBgVideos.length;
    const next = heroBgVideos[nextIndex];
    let cutTimer = null;
    const cut = () => {
      clearTimeout(cutTimer); cutTimer = null;
      if (video.classList.contains('active')) playHeroBgVideo(nextIndex);
    };
    if ('requestVideoFrameCallback' in video) {
      const watch = (now, meta) => {
        if (video.classList.contains('active')) {
          const left = video.duration - meta.mediaTime;
          if (left <= HERO_CUT_LEAD && next.paused) next.play().catch(() => {});
          // last frame is on screen: hold it for one frame, then cut (the 'ended' event comes late)
          if (left <= 1.5 / 24 && !cutTimer) cutTimer = setTimeout(cut, 1000 / 24);
        }
        video.requestVideoFrameCallback(watch);
      };
      video.requestVideoFrameCallback(watch);
    }
    video.addEventListener('ended', cut);
  });
}
if (heroBgVideos.length > 0) {
  // explicit play() as a fallback: the autoplay attribute can silently fail
  // to fire when several <video> elements compete for bandwidth on load
  const activeHeroVideo = heroBgVideos[0];
  activeHeroVideo.play().catch(() => {});
  activeHeroVideo.addEventListener('canplay', () => {
    if (activeHeroVideo.paused) activeHeroVideo.play().catch(() => {});
  }, { once: true });

  // reveal the title/subtitle/button once the first video reaches 2s;
  // fall back to a flat timeout if playback stalls so content isn't stuck hidden
  const heroContent = document.querySelector('.hero-cinematic-content');
  if (heroContent) {
    let heroContentRevealed = false;
    function revealHeroContent() {
      if (heroContentRevealed) return;
      heroContentRevealed = true;
      heroContent.classList.add('revealed');
    }
    activeHeroVideo.addEventListener('timeupdate', function onHeroTimeUpdate() {
      if (activeHeroVideo.currentTime >= 2) {
        revealHeroContent();
        activeHeroVideo.removeEventListener('timeupdate', onHeroTimeUpdate);
      }
    });
    setTimeout(revealHeroContent, 4000);
  }
}

// ---------- hero pause control (English layout) ----------
const heroPauseBtn = document.querySelector('.hero-pause');
if (heroPauseBtn && heroBgVideos.length) {
  const root = document.documentElement;
  function setHeroPaused(on) {
    root.classList.toggle('hero-paused', on);
    heroPauseBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    heroPauseBtn.setAttribute('aria-label', on ? '播放背景视频' : '暂停背景视频');
    if (window.luxI18n) luxI18n.apply(heroPauseBtn.parentElement);
    const active = document.querySelector('.hero-bg-video.active');
    if (on) heroBgVideos.forEach(v => v.pause());
    else if (active) active.play().catch(() => {});
  }
  heroPauseBtn.addEventListener('click', () => setHeroPaused(!root.classList.contains('hero-paused')));
  // reduced motion: hold the opening clip on the frame where the headline comes in
  function holdForReducedMotion() {
    if (!motionOff()) return;
    const first = heroBgVideos[0];
    setHeroPaused(true);
    const still = () => { first.currentTime = Math.min(2, (first.duration || 2) - 0.05); };
    if (first.readyState >= 1) still(); else first.addEventListener('loadedmetadata', still, { once: true });
    const content = document.querySelector('.hero-cinematic-content');
    if (content) content.classList.add('revealed');
  }
  holdForReducedMotion();
  document.addEventListener('lang:change', holdForReducedMotion);
  // leaving English drops the control, so never leave the hero stuck paused
  document.addEventListener('lang:change', e => { if (e.detail !== 'en' && root.classList.contains('hero-paused')) setHeroPaused(false); });
}

// ---------- hero: the beast leaps in front of the title ----------
// Each frame of the beast clip (.hero-seq) is 1920x1632: the 1920x1080 picture on top and a
// 960x540 matte of the beast at y=1088 (16px-aligned so compression doesn't bleed picture
// into it). The <video> is sized so only the picture shows; while it plays, a WebGL canvas
// above all the hero text redraws just the matted pixels from the same frame, darkened by the
// same gradient as .hero-cinematic-overlay, so the cut-out lines up and matches exactly.
const heroSeqs = [...document.querySelectorAll('.hero-seq')];
const heroFg = document.querySelector('.hero-fg');
if (heroSeqs.length && heroFg) {
  const PIC_W = 1920, PIC_H = 1080, FRAME_H = 1632, MATTE_Y = 1088, MATTE_W = 960, MATTE_H = 540;
  // The leap in hero-beast is lifted 130px over the source, so at its apex (frame 69) the
  // paws reach picture row ~426: about where the centred title's glyphs start, so they graze it.
  // On the way up the beast stays behind the text; it comes in front from the apex frame
  // (data-front-from), where it is entirely above the title and clear of the subtitle and CTA,
  // so the swap itself can't be seen.
  const frontFrom = v => parseFloat(v.dataset.frontFrom || '0');
  const heroBox = heroSeqs[0].parentElement;
  const geo = { left: 0, top: 0, w: 0, h: 0, picW: PIC_W, picH: PIC_H };
  function layoutHeroSeq() {
    const w = heroBox.clientWidth, h = heroBox.clientHeight;
    const scale = Math.max(w / PIC_W, h / PIC_H);
    Object.assign(geo, { w, h, picW: PIC_W * scale, picH: PIC_H * scale, left: (w - PIC_W * scale) / 2, top: (h - PIC_H * scale) / 2 });
    heroSeqs.forEach(v => Object.assign(v.style, { width: `${geo.picW}px`, height: `${FRAME_H * scale}px`, left: `${geo.left}px`, top: `${geo.top}px` }));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    heroFg.width = Math.round(w * dpr);
    heroFg.height = Math.round(h * dpr);
  }
  layoutHeroSeq();
  window.addEventListener('resize', layoutHeroSeq);

  const gl = heroFg.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (gl) {
    const vsrc = 'attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }';
    const fsrc = `precision mediump float;
      uniform sampler2D tex; uniform vec4 geo; uniform vec2 size; varying vec2 v;
      float overlayA(float y) { // mirrors .hero-cinematic-overlay
        if (y < .32) return mix(.6, .1, y / .32);
        if (y < .62) return mix(.1, .15, (y - .32) / .30);
        return mix(.15, .8, (y - .62) / .38);
      }
      void main() {
        vec2 uv = (v * size - geo.xy) / geo.zw;
        vec3 c = texture2D(tex, vec2(uv.x, uv.y * ${PIC_H}. / ${FRAME_H}.)).rgb;
        vec2 mpx = clamp(vec2(uv.x * ${MATTE_W}., ${MATTE_Y}. + uv.y * ${MATTE_H}.), vec2(.5, ${MATTE_Y}.5), vec2(${MATTE_W}. - .5, ${MATTE_Y + MATTE_H}. - .5));
        float m = smoothstep(.06, .94, texture2D(tex, mpx / vec2(${PIC_W}., ${FRAME_H}.)).r);
        c = mix(c, vec3(8., 9., 11.) / 255., overlayA(v.y));
        gl_FragColor = vec4(c * m, m);
      }`;
    const compile = (type, src) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsrc));
    gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
      [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
      const uGeo = gl.getUniformLocation(prog, 'geo'), uSize = gl.getUniformLocation(prog, 'size');
      let cleared = false;
      function clearHeroFg() {
        if (cleared) return;
        gl.viewport(0, 0, heroFg.width, heroFg.height);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        cleared = true;
      }
      function drawHeroFg(video, mediaTime) {
        const t = mediaTime != null ? mediaTime : video.currentTime;
        if (!video.classList.contains('active')) return;
        if (video.readyState < 2 || t < frontFrom(video)) { clearHeroFg(); return; }
        cleared = false;
        gl.viewport(0, 0, heroFg.width, heroFg.height);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
        gl.uniform4f(uGeo, geo.left, geo.top, geo.picW, geo.picH);
        gl.uniform2f(uSize, geo.w, geo.h);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      // redraw on every decoded frame so the cut-out stays locked to the picture
      heroSeqs.forEach(video => {
        if ('requestVideoFrameCallback' in HTMLVideoElement.prototype) {
          const onFrame = (now, meta) => { drawHeroFg(video, meta.mediaTime); video.requestVideoFrameCallback(onFrame); };
          video.requestVideoFrameCallback(onFrame);
        } else {
          const tick = () => { if (!video.paused) drawHeroFg(video); requestAnimationFrame(tick); };
          requestAnimationFrame(tick);
        }
      });
      // in the same task as a cut: carry the cut-out straight over to the incoming beast clip
      // (so the text never shows through the beast for a frame), or drop it for other clips
      document.addEventListener('hero:cut', () => {
        const act = heroSeqs.find(v => v.classList.contains('active'));
        if (act) drawHeroFg(act); else clearHeroFg();
      });
    }
  }
}

// ---------- hero waveform bars ----------
document.querySelectorAll('.fv-wave').forEach(wave => {
  const bars = 24;
  for (let i = 0; i < bars; i++) {
    const bar = document.createElement('span');
    const h = 14 + Math.round(Math.sin(i / 2) * 10 + Math.random() * 14);
    bar.style.height = h + 'px';
    wave.appendChild(bar);
  }
});

// ---------- privacy scroll-spy ----------
const privacyLinks = document.querySelectorAll('.privacy-nav a');
if (privacyLinks.length) {
  const sections = [...privacyLinks].map(a => document.querySelector(a.getAttribute('href')));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        privacyLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  sections.forEach(s => s && spy.observe(s));
}

// ---------- showcase: two panels (AI 短剧 / 互动影游), each with its own playlist ----------
// The active panel is wide and plays its clips; the other is a narrow, darkened still that expands
// when clicked. The section auto-advances so visitors see both offerings without clicking: each
// clip plays once, then the next clip in the panel, then the other panel.
const showcasePanels = [...document.querySelectorAll('.showcase-panel')];
const showcaseVideos = [...document.querySelectorAll('.showcase-video')];
if (showcasePanels.length) {
  const clipsOf = panel => [...panel.querySelectorAll('.showcase-video')];
  const clipIndex = new Map(showcasePanels.map(panel => [panel, 0]));
  let activePanel = showcasePanels.find(panel => panel.classList.contains('active')) || showcasePanels[0];
  // park a panel's current clip on a representative frame (its first frame can be black)
  const park = video => { video.pause(); const t = parseFloat(video.dataset.still || '0'); if (video.duration ? t < video.duration : true) video.currentTime = t; };
  function showClip(panel, index) {
    const clips = clipsOf(panel);
    if (!clips.length) return;
    index = (index + clips.length) % clips.length;
    clipIndex.set(panel, index);
    const target = clips[index];
    if (panel !== activePanel) {
      clipsOf(activePanel).forEach(park);
      activePanel = panel;
    }
    showcasePanels.forEach(p => {
      const on = p === panel;
      p.classList.toggle('active', on);
      p.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    clips.forEach(v => v.classList.toggle('active', v === target));
    clips.forEach(v => { if (v !== target) v.pause(); });
    panel.querySelectorAll('.showcase-info').forEach(info => info.classList.toggle('active', info.dataset.clip === target.dataset.clip));
    const controls = panel.querySelector('.showcase-controls');
    if (controls) controls.hidden = clips.length < 2;
    target.currentTime = 0;
    target.play().catch(() => {});
  }
  showcasePanels.forEach(panel => {
    const first = clipsOf(panel)[0];
    if (first) first.classList.add('active');
    const open = () => { if (panel !== activePanel) showClip(panel, 0); };
    panel.addEventListener('click', e => { if (!e.target.closest('.showcase-next')) open(); });
    panel.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    const next = panel.querySelector('.showcase-next');
    if (next) next.addEventListener('click', () => showClip(panel, clipIndex.get(panel) + 1));
    clipsOf(panel).forEach(video => {
      video.addEventListener('loadedmetadata', () => { if (panel !== activePanel && video.classList.contains('active')) park(video); }, { once: true });
      video.addEventListener('ended', () => {
        if (panel !== activePanel || !video.classList.contains('active')) return;
        const clips = clipsOf(panel), idx = clips.indexOf(video);
        if (idx < clips.length - 1) showClip(panel, idx + 1);
        else showClip(showcasePanels[(showcasePanels.indexOf(panel) + 1) % showcasePanels.length], 0);
      });
    });
  });
  showcasePanels.filter(panel => panel !== activePanel).forEach(panel => clipsOf(panel).forEach(park));
  showClip(activePanel, 0);
}

// ---------- advantages step tabs ----------
const adv3Steps = document.querySelectorAll('.adv3-step');
const adv3TextSlides = document.querySelectorAll('.adv3-text-slide');
const adv3Slides = document.querySelectorAll('.adv3-slide');
if (adv3Steps.length && adv3Slides.length) {
  adv3Steps.forEach(step => {
    step.addEventListener('click', () => {
      const target = step.dataset.step;
      adv3Steps.forEach(s => s.classList.toggle('active', s === step));
      adv3TextSlides.forEach(slide => slide.classList.toggle('active', slide.dataset.textSlide === target));
      adv3Slides.forEach(slide => {
        const active = slide.dataset.advSlide === target;
        slide.classList.toggle('active', active);
        const video = slide.querySelector('video');
        if (video) { if (active) video.play().catch(() => {}); else video.pause(); }
      });
    });
  });
}

// ---------- core capabilities: video arrives centred, then moves left as the text comes in ----------
// On desktop each skill section is a tall scroll track whose row stays pinned mid-screen
// (.skill-scene). Scroll progress through the track drives the video from a large, centred
// state to its place in the left column, then fades the text in on the right. Phones, short
// screens and reduced motion keep the plain side-by-side layout.
const skillSections = [...document.querySelectorAll('.skill-section')];
if (skillSections.length) {
  const sceneQuery = window.matchMedia('(min-width: 1025px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)');
  const clamp01 = x => Math.min(1, Math.max(0, x));
  const ease = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; // ease in-out
  const scenes = skillSections.map(section => ({
    section, media: section.querySelector('.skill-media'), text: section.querySelector('.skill-text'),
    row: section.querySelector('.skill-row'), dx: 0, s0: 1,
  }));
  // where the video sits in the finished layout, and how far / how much bigger it starts
  function measure() {
    scenes.forEach(sc => {
      const t = sc.media.style.transform; sc.media.style.transform = 'none';
      const row = sc.row.getBoundingClientRect(), m = sc.media.getBoundingClientRect();
      sc.media.style.transform = t;
      const stageH = window.innerHeight - 68;
      const wide = Math.min(row.width * 0.86, (stageH - 120) * 16 / 9);
      sc.s0 = Math.max(1, wide / m.width);
      sc.dx = (row.left + row.width / 2) - (m.left + m.width / 2);
    });
  }
  function render() {
    scenes.forEach(sc => {
      const r = sc.section.getBoundingClientRect();
      const track = r.height - (window.innerHeight - 68);
      const p = track > 0 ? (68 - r.top) / track : 1;
      // 0-20%: hold centred; 20-75%: move into place; the text comes in once the video has
      // mostly cleared its column, then everything holds until the section scrolls on
      const move = ease(clamp01((p - 0.2) / 0.55));
      const textIn = clamp01((move - 0.7) / 0.3);
      const s = sc.s0 + (1 - sc.s0) * move;
      sc.media.style.transform = `translateX(${(sc.dx * (1 - move)).toFixed(1)}px) scale(${s.toFixed(4)})`;
      sc.text.style.opacity = textIn.toFixed(3);
      sc.text.style.transform = `translateX(${(48 * (1 - textIn)).toFixed(1)}px)`;
      sc.text.style.pointerEvents = textIn > 0.5 ? '' : 'none';
      sc.text.classList.toggle('in', textIn > 0.6); // starts the points' slide-in
    });
  }
  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; render(); }); } };
  const textIO = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: 0.3 }) : null;
  function setMode() {
    const on = sceneQuery.matches;
    scenes.forEach(sc => {
      sc.section.classList.toggle('skill-scene', on);
      if (!on) {
        sc.media.style.transform = ''; sc.text.style.opacity = ''; sc.text.style.transform = ''; sc.text.style.pointerEvents = '';
        if (textIO) textIO.observe(sc.text); else sc.text.classList.add('in');
      } else if (textIO) textIO.unobserve(sc.text);
    });
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    if (on) { measure(); render(); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onResize); }
  }
  function onResize() { measure(); render(); }
  setMode();
  if (sceneQuery.addEventListener) sceneQuery.addEventListener('change', setMode);
  // fonts and the language switch change the text column's width
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (sceneQuery.matches) onResize(); });
  document.addEventListener('lang:change', () => { if (sceneQuery.matches) onResize(); });
}


// ---------- core capabilities (#mcp): three items, one picture each ----------
// On desktop the section is a scroll track pinned mid-screen: scrolling steps through the items
// one by one, then the page moves on. Elsewhere (phones, short screens, reduced motion) a click
// selects an item and it stays.
// A single white marker rides the list's rule: it slides to the selected item and stretches to
// cover that item's title and description, following the description as it opens.
const mcpLayout = document.querySelector('.mcp-layout');
if (mcpLayout) {
  const mcpList = mcpLayout.querySelector('.mcp-list');
  const mcpItems = [...mcpLayout.querySelectorAll('.mcp-item')];
  const mcpSlides = [...mcpLayout.querySelectorAll('.mcp-slide')];
  const rule = document.createElement('i');
  rule.className = 'mcp-rule'; rule.setAttribute('aria-hidden', 'true');
  const marker = document.createElement('i');
  marker.className = 'mcp-indicator'; marker.setAttribute('aria-hidden', 'true');
  mcpList.append(rule, marker);
  let mcpCurrent = 0;
  // Where every item will sit once the descriptions have finished opening and closing (the open
  // one at its full height, the others shut), measured from the list's top. The marker aims at
  // these final places, so it makes one clean move instead of chasing the folding text frame
  // by frame (which kept restarting its animation and made it crawl).
  function finalLayout() {
    let y = 0;
    return mcpItems.map((it, k) => {
      if (k > 0) y += parseFloat(getComputedStyle(it).marginTop) || 0;
      const desc = it.querySelector('.mcp-item-desc');
      const closed = it.offsetHeight - desc.offsetHeight; // title plus the item's padding
      const padBottom = parseFloat(getComputedStyle(it).paddingBottom) || 0;
      const open = it.classList.contains('active') ? desc.firstElementChild.scrollHeight : 0;
      const top = y;
      y += closed + open;
      return { top, textBottom: top + closed - padBottom + open + 10 };
    });
  }
  function placeMarker() {
    const geo = finalLayout(), cur = geo[mcpCurrent];
    marker.style.transform = `translateY(${cur.top}px)`;
    marker.style.height = `${Math.max(0, cur.textBottom - cur.top)}px`;
    rule.style.height = `${geo[geo.length - 1].textBottom}px`;
  }
  function selectItem(i) {
    if (i === mcpCurrent && mcpItems[i].classList.contains('active')) return;
    mcpCurrent = i;
    mcpItems.forEach((it, k) => { it.classList.toggle('active', k === i); it.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    mcpSlides.forEach((s, k) => s.classList.toggle('active', k === i));
    // a slide that is a clip starts from the top when picked and stops when another is
    mcpSlides.forEach(s => {
      if (s.tagName !== 'VIDEO') return;
      if (s.classList.contains('active')) { s.currentTime = 0; s.play().catch(() => {}); } else s.pause();
    });
    placeMarker();
  }

  // scroll-driven stepping
  const mcpSection = document.getElementById('mcp');
  const mcpQuery = window.matchMedia('(min-width: 1025px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)');
  const stage = () => window.innerHeight - 68;
  // which item the scroll position stands on: the track is split into equal parts, one per item
  const itemAtScroll = () => {
    const r = mcpSection.getBoundingClientRect();
    const track = r.height - stage();
    const p = track > 0 ? Math.min(0.999, Math.max(0, (68 - r.top) / track)) : 0;
    return Math.floor(p * mcpItems.length);
  };
  // the scroll position that shows item i: the middle of its part of the track
  const scrollForItem = i => {
    const top = mcpSection.getBoundingClientRect().top + window.scrollY;
    const track = mcpSection.offsetHeight - stage();
    return top - 68 + track * (i + 0.5) / mcpItems.length;
  };
  let lockUntil = 0, mcpTicking = false;
  const onMcpScroll = () => {
    if (mcpTicking) return;
    mcpTicking = true;
    requestAnimationFrame(() => { mcpTicking = false; if (Date.now() > lockUntil) selectItem(itemAtScroll()); });
  };
  function setMcpMode() {
    const on = mcpQuery.matches;
    mcpSection.classList.toggle('mcp-scene', on);
    window.removeEventListener('scroll', onMcpScroll);
    if (on) { window.addEventListener('scroll', onMcpScroll, { passive: true }); selectItem(itemAtScroll()); }
  }
  // a click on an item: in the scroll scene, glide to that item's place (the items passed on the
  // way don't flash by); otherwise just select it
  mcpItems.forEach((item, i) => item.addEventListener('click', () => {
    selectItem(i);
    if (mcpSection.classList.contains('mcp-scene')) {
      lockUntil = Date.now() + 900;
      window.scrollTo({ top: scrollForItem(i), behavior: 'smooth' });
    }
  }));
  placeMarker();
  requestAnimationFrame(() => { marker.classList.add('ready'); rule.classList.add('ready'); }); // no slide on first paint
  // the descriptions open and close over a few hundred ms, and fonts or a language switch
  // change the text's height: keep the marker on the selected item's text throughout
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(placeMarker);
    ro.observe(mcpList);
    mcpItems.forEach(it => ro.observe(it.querySelector('.mcp-item-desc')));
  }
  // the list is centred on the picture, and the items open to slightly different heights: keep
  // room for the tallest one so the list stays put when another is picked
  function reserveHeight() {
    mcpList.style.minHeight = '';
    const inner = mcpItems.map(it => it.querySelector('.mcp-item-desc > span'));
    const open = inner[mcpCurrent];
    const pad = parseFloat(getComputedStyle(open).paddingTop) || 0;
    // scrollHeight is the full text height even while an item is closed; the open one includes its top padding
    const tallest = Math.max(...inner.map(s => s.scrollHeight - (s === open ? pad : 0))) + pad;
    const base = mcpList.offsetHeight - open.parentElement.offsetHeight;
    mcpList.style.minHeight = `${Math.ceil(base + tallest)}px`;
  }
  const relayout = () => { reserveHeight(); placeMarker(); };
  setMcpMode();
  if (mcpQuery.addEventListener) mcpQuery.addEventListener('change', setMcpMode);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  reserveHeight();
  window.addEventListener('resize', relayout);
  document.addEventListener('lang:change', relayout);
}

// ---------- partners (creator feedback): a row of cards that moves on by itself ----------
// Every 1.5s the row moves one card to the right, always in the same direction: a copy of the
// cards trails the last one, and when the row reaches the copy of the first card it jumps back to
// the real one without a visible change.
// It holds while hovered, focused or touched, or paused.
const partnersCarousel = document.querySelector('.partners-carousel');
if (partnersCarousel) {
  const track = partnersCarousel.querySelector('.partners-track');
  const cards = [...track.querySelectorAll('.partners-card')];
  const n = cards.length;
  let current = 0, timer = null, hovering = false, focused = false, paused = false;
  const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth) || 1;
  // the trailing copy (rebuilt after a language switch, so it always reads like the originals)
  function buildClones() {
    track.querySelectorAll('.partners-card.is-clone').forEach(c => c.remove());
    cards.forEach(c => {
      const k = c.cloneNode(true);
      k.classList.add('is-clone'); k.setAttribute('aria-hidden', 'true');
      track.appendChild(k);
    });
  }
  buildClones();
  // our own slide (about 0.3s, easing out) instead of the browser's smooth scroll, which is
  // slower; snapping is paused while it runs so it doesn't fight the animation
  let slideFrame = 0;
  function slideTo(left, done) {
    cancelAnimationFrame(slideFrame);
    const from = track.scrollLeft, dist = left - from;
    const finish = () => { track.style.scrollSnapType = ''; track.style.scrollBehavior = ''; if (done) done(); };
    if (Math.abs(dist) < 1 || motionOff()) { track.scrollLeft = left; finish(); return; }
    const t0 = performance.now(), dur = 300;
    track.style.scrollSnapType = 'none'; track.style.scrollBehavior = 'auto';
    const tick = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      track.scrollLeft = from + dist * e;
      if (k < 1) slideFrame = requestAnimationFrame(tick); else finish();
    };
    slideFrame = requestAnimationFrame(tick);
  }
  // jump without animation (snapping briefly off, so it lands exactly)
  function jumpTo(left) {
    track.style.scrollSnapType = 'none'; track.style.scrollBehavior = 'auto';
    track.scrollLeft = left;
    track.style.scrollSnapType = ''; track.style.scrollBehavior = '';
  }
  function go(i) {
    if (i >= n) {
      // forward past the last card: slide onto the copy of the first, then swap back to the real one
      current = 0;
      slideTo(n * step(), () => jumpTo(0));
      return;
    }
    current = (i + n) % n;
    slideTo(current * step());
  }
  // swiping or scrolling by hand updates the position (and wraps back out of the copy)
  let scrollIdle = null;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollIdle);
    scrollIdle = setTimeout(() => {
      let idx = Math.round(track.scrollLeft / step());
      if (idx >= n) { jumpTo(track.scrollLeft - n * step()); idx -= n; }
      current = Math.max(0, Math.min(n - 1, idx));
    }, 80);
  }, { passive: true });
  const schedule = () => { clearInterval(timer); timer = setInterval(() => { if (!hovering && !focused && !paused && !motionOff()) go(current + 1); }, 1500); };
  partnersCarousel.addEventListener('mouseenter', () => { hovering = true; });
  partnersCarousel.addEventListener('mouseleave', () => { hovering = false; });
  partnersCarousel.addEventListener('focusin', () => { focused = true; });
  partnersCarousel.addEventListener('focusout', e => { if (!partnersCarousel.contains(e.relatedTarget)) focused = false; });
  track.addEventListener('touchstart', () => { hovering = true; }, { passive: true });
  track.addEventListener('touchend', () => { setTimeout(() => { hovering = false; }, 3000); }, { passive: true });
  // English layout: a visible pause control for the rotation
  const partnersPause = partnersCarousel.querySelector('.partners-pause');
  const syncPartnersPause = () => {
    partnersPause.setAttribute('aria-pressed', paused ? 'true' : 'false');
    partnersPause.setAttribute('aria-label', paused ? '继续轮播' : '暂停轮播');
    if (window.luxI18n) luxI18n.apply(partnersPause.parentElement);
  };
  if (partnersPause) partnersPause.addEventListener('click', () => { paused = !paused; syncPartnersPause(); });
  window.addEventListener('resize', () => jumpTo(current * step()));
  document.addEventListener('lang:change', () => { buildClones(); jumpTo(current * step()); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) schedule(); else clearInterval(timer); }), { threshold: 0.3 }).observe(partnersCarousel);
  } else schedule();
}
// ---------- only decode the videos that are on screen ----------
// looping clips otherwise keep playing after they scroll away, so several videos decode at once
const pageLang = () => (document.documentElement.lang === 'en' ? 'en' : 'zh');
function videoShouldPlay(video) {
  if (video.dataset.langVideo) return video.dataset.langVideo === pageLang();
  const slide = video.closest('.adv3-slide');
  if (slide) return slide.classList.contains('active');
  if (video.classList.contains('showcase-video')) return video.classList.contains('active') && video.closest('.showcase-panel').classList.contains('active');
  if (video.classList.contains('mcp-slide')) return video.classList.contains('active');
  if (video.classList.contains('hero-bg-video')) return video.classList.contains('active') && !document.documentElement.classList.contains('hero-paused');
  return video.autoplay || 'autoplay' in video.dataset;
}
if ('IntersectionObserver' in window) {
  const videoIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      if (!entry.isIntersecting) video.pause();
      else if (videoShouldPlay(video)) video.play().catch(() => {});
    });
  }, { threshold: 0.05 });
  document.querySelectorAll('video').forEach(video => videoIO.observe(video));
}

// language-specific videos: on a switch, pause the cut that went hidden and start the other
// one if it is on screen
document.addEventListener('lang:change', () => {
  document.querySelectorAll('video[data-lang-video]').forEach(video => {
    if (!videoShouldPlay(video)) { video.pause(); return; }
    const r = video.getBoundingClientRect();
    if (r.bottom > 0 && r.top < window.innerHeight) video.play().catch(() => {});
  });
});

// ---------- load the videos in the order they are needed ----------
// Only the first hero clip downloads with the page; the other two hero clips follow one after
// the other once the one before can play through. Then every other clip downloads in the
// background, one at a time in page order, so each is usually ready before it is scrolled to.
// Until then it shows its poster frame (preload="none"). A clip that comes within about a
// screen of the viewport jumps the queue, and one that scrolls into view loads at once
// (play() fetches it).
function loadVideo(video) {
  if (video.preload === 'auto') return;
  video.preload = 'auto';
  if (video.readyState === 0) video.load();
}
const whenPlayable = (video, fn, ms) => {
  let done = false;
  const go = () => { if (!done) { done = true; fn(); } };
  if (video.readyState >= 4) go(); else video.addEventListener('canplaythrough', go, { once: true });
  setTimeout(go, ms); // don't hold everything else back on a slow connection
};
const heroClips = [...document.querySelectorAll('.hero-bg-video')];
const laterVideos = [...document.querySelectorAll('video')].filter(v => !heroClips.includes(v));
const wantedVideo = v => !v.dataset.langVideo || v.dataset.langVideo === pageLang();
function loadLaterVideos() {
  // background queue, in page order
  const queue = () => {
    const next = laterVideos.find(v => wantedVideo(v) && v.preload !== 'auto');
    if (!next) return;
    loadVideo(next);
    whenPlayable(next, queue, 8000);
  };
  queue();
  // clips close to the viewport go first
  if ('IntersectionObserver' in window) {
    const nearIO = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting && wantedVideo(e.target)) { loadVideo(e.target); nearIO.unobserve(e.target); }
    }), { rootMargin: '100% 0px' });
    laterVideos.forEach(v => nearIO.observe(v));
  }
  // the other language's cut loads when the page switches to it
  document.addEventListener('lang:change', () => laterVideos.filter(v => v.dataset.langVideo && wantedVideo(v)).forEach(loadVideo));
}
// each hero clip is fetched once the one before it can play through; then the rest of the page
const loadHeroChain = i => {
  if (i >= heroClips.length) { loadLaterVideos(); return; }
  loadVideo(heroClips[i]);
  whenPlayable(heroClips[i], () => loadHeroChain(i + 1), 4000);
};
if (heroClips.length) loadHeroChain(0); else loadLaterVideos();

// ---------- closing CTA wall: only animate while on screen ----------
const ctaWall = document.querySelector('.cta-wall');
if (ctaWall) {
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => entries.forEach(e => ctaWall.classList.toggle('in-view', e.isIntersecting))).observe(ctaWall);
  } else ctaWall.classList.add('in-view');
}

// ---------- FAQ accordion: one answer open at a time ----------
const faqItems = [...document.querySelectorAll('.faq-item')];
faqItems.forEach(item => {
  item.querySelector('.faq-q').addEventListener('click', () => {
    const opening = !item.classList.contains('open');
    faqItems.forEach(other => {
      const on = other === item && opening;
      other.classList.toggle('open', on);
      other.querySelector('.faq-q').setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  });
});
