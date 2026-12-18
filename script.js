/* ==========================================================================
   SEA SCUBA STORE · «Descenso» — script.js
   Un solo bucle rAF + un listener pasivo de scroll. Cada módulo va aislado
   en try/catch: si uno falla, el resto sigue y el contenido queda visible.
   ========================================================================== */

// ÚNICA fuente del número de WhatsApp (formato internacional sin "+").
const WHATSAPP_NUMBER = "529878760668";

(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const mqDesk = window.matchMedia("(min-width: 900px)");
  const mqWide = window.matchMedia("(min-width: 1000px)");
  const DARK = { arrecife: 1, profundo: 1, abismo: 1 };

  const S = { y: window.scrollY, sy: window.scrollY, lag: 0, vh: window.innerHeight, vw: window.innerWidth, t: 0, vel: 0, depth: 0, dark: 0, zone: "superficie" };
  const modules = [];
  const resizers = [];
  const safe = (name, fn) => { try { fn(); } catch (e) { console.warn("[sea-scuba]", name, e); } };
  const addMod = (name, fn) => modules.push({ name, fn, bad: false });
  const sections = () => $$("[data-zone]");

  /* Idioma (ES / EN): i18n.js traduce el HTML; aquí solo lo que genera este script */
  const T = (s) => (window.SS_I18N ? window.SS_I18N.t(s) : s);
  const isEN = () => !!window.SS_I18N && window.SS_I18N.lang === "en";
  const onLang = (fn) => document.addEventListener("langchange", fn);

  /* ------------------------------------------------------------------ WhatsApp */
  safe("whatsapp", () => {
    const num = String(WHATSAPP_NUMBER || "").replace(/\D/g, "");
    if (!num) {
      const f = $("#waFloat"); if (f) f.classList.add("is-off");
      const s = $("#formSend"); if (s) s.hidden = true;
      return;
    }
    const wire = () => $$("a[data-wa]").forEach((a) => {
      a.href = "https://wa.me/" + num + "?text=" + encodeURIComponent(a.getAttribute("data-wa"));
      a.target = "_blank"; a.rel = "noopener";
    });
    wire(); onLang(wire);
  });

  /* ------------------------------------------------------------------ Cargador */
  safe("loader", () => {
    const L = $("#loader"); if (!L) { root.classList.add("is-ready"); return; }
    const ring = $("#loaderRing"), pct = $("#loaderPct");
    const C = 452.4; let opened = false;
    const open = () => {
      if (opened) return; opened = true;
      root.classList.add("is-ready");
      if (reduced) { L.style.transition = "opacity .2s"; L.style.opacity = "0"; setTimeout(() => L.classList.add("is-done"), 220); return; }
      L.classList.add("is-open");
      setTimeout(() => L.classList.add("is-done"), 760);
    };
    if (reduced) { open(); return; }
    const t0 = performance.now(), DUR = 1600;
    const step = (now) => {
      const k = clamp((now - t0) / DUR), e = 1 - Math.pow(1 - k, 2.2);
      if (pct) pct.textContent = String(Math.round(e * 100)).padStart(3, "0") + " %";
      if (ring) ring.style.strokeDashoffset = String(C * (1 - e));
      if (k < 1) requestAnimationFrame(step); else open();
    };
    requestAnimationFrame(step);
    setTimeout(open, 1900);
  });

  /* ------------------------------------------------------------------ Cabecera / menú */
  safe("menu", () => {
    const burger = $("#burger"), menu = $("#menu"); if (!burger || !menu) return;
    const set = (openIt) => {
      const r = burger.getBoundingClientRect();
      menu.style.setProperty("--bx", r.left + r.width / 2 + "px");
      menu.style.setProperty("--by", r.top + r.height / 2 + "px");
      burger.setAttribute("aria-expanded", String(openIt));
      burger.setAttribute("aria-label", T(openIt ? "Cerrar menú" : "Abrir menú"));
      menu.classList.toggle("is-open", openIt);
      menu.setAttribute("aria-hidden", String(!openIt));
      root.classList.toggle("menu-open", openIt);
      document.body.style.overflow = openIt ? "hidden" : "";
    };
    burger.addEventListener("click", () => set(burger.getAttribute("aria-expanded") !== "true"));
    onLang(() => burger.setAttribute("aria-label", T(burger.getAttribute("aria-expanded") === "true" ? "Cerrar menú" : "Abrir menú")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => set(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { set(false); burger.focus(); } });
    mqWide.addEventListener && mqWide.addEventListener("change", () => { if (mqWide.matches) set(false); });
  });

  /* ------------------------------------------------------------------ Mapa de profundidad */
  let depthPts = [];
  const buildDepth = () => {
    depthPts = [];
    sections().forEach((s) => {
      const d = parseFloat(s.dataset.depth); if (isNaN(d)) return;
      const r = s.getBoundingClientRect(), top = r.top + window.scrollY;
      if (s.dataset.depthEnd !== undefined) {
        depthPts.push({ y: top, d }, { y: top + r.height, d: parseFloat(s.dataset.depthEnd) });
      } else depthPts.push({ y: top + r.height / 2, d });
    });
    depthPts.sort((a, b) => a.y - b.y);
  };
  const depthAt = (y) => {
    if (!depthPts.length) return 0;
    if (y <= depthPts[0].y) return depthPts[0].d;
    for (let i = 1; i < depthPts.length; i++) {
      const a = depthPts[i - 1], b = depthPts[i];
      if (y <= b.y) return b.y === a.y ? b.d : lerp(a.d, b.d, (y - a.y) / (b.y - a.y));
    }
    return depthPts[depthPts.length - 1].d;
  };
  resizers.push(buildDepth);

  safe("gauge-ticks", () => {
    const t = $("#gaugeTicks"); if (!t) return;
    let h = ""; for (let i = 0; i < 40; i++) h += "<i></i>"; t.innerHTML = h;
  });

  /* Cabecera + medidor + progreso (módulo del bucle) */
  const hdr = $("#hdr"), gauge = $("#gauge"), gNeedle = $("#gaugeNeedle"), gVal = $("#gaugeVal"), gZone = $("#gaugeZone");
  const hdrDepth = $("#hdrDepth"), progBar = $("#progressBar");
  const navLinks = $$(".nav a");
  let lastHdr = "", lastVal = -1, lastZoneName = "";
  onLang(() => { lastZoneName = ""; });
  addMod("chrome", () => {
    const secs = sections();
    const y40 = 40, yc = S.vh / 2;
    let dark40 = false, zoneC = "superficie", idC = "";
    for (const s of secs) {
      const r = s.getBoundingClientRect();
      if (r.top <= y40 && r.bottom > y40) {
        dark40 = s.dataset.zone === "ascenso" ? (y40 - r.top) < r.height * .12 : !!DARK[s.dataset.zone];
      }
      if (r.top <= yc && r.bottom > yc) { zoneC = s.dataset.zone; idC = s.id; }
    }
    S.zone = zoneC;
    if (hdr) {
      hdr.classList.toggle("is-stuck", S.y > 40);
      hdr.classList.toggle("on-dark", dark40);
    }
    const darkTarget = (DARK[zoneC] || (zoneC === "ascenso" && S.depth > 8)) ? 1 : 0;
    S.dark = lerp(S.dark, darkTarget, .06);
    if (gauge) gauge.classList.toggle("is-dark", S.dark > .5);
    // profundidad
    const target = depthAt(S.sy + S.vh / 2);
    S.depth = lerp(S.depth, target, .08);
    root.style.setProperty("--depth", S.depth.toFixed(2));
    const g = clamp(S.depth / 30);
    if (gauge) { gauge.style.setProperty("--g", g.toFixed(4)); }
    const v = Math.round(S.depth);
    if (v !== lastVal) {
      lastVal = v;
      if (gVal) gVal.textContent = String(v);
      if (hdrDepth) hdrDepth.textContent = v + " m";
    }
    let zn = T(zoneC === "ascenso" ? "Ascenso" : S.depth < 3 ? "Superficie" : S.depth < 10 ? "Aguas claras" : S.depth < 18 ? "Arrecife" : "Azul profundo");
    if (zn !== lastZoneName) { lastZoneName = zn; if (gZone) gZone.textContent = zn; }
    if (progBar) {
      const max = document.documentElement.scrollHeight - S.vh;
      progBar.style.transform = "scaleX(" + (max > 0 ? clamp(S.sy / max) : 0).toFixed(4) + ")";
    }
    if (idC !== lastHdr) {
      lastHdr = idC;
      navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + idC));
    }
  });

  /* ------------------------------------------------------------------ Burbujas (canvas) */
  safe("bubbles", () => {
    const cv = $("#bubbles"); if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0, H = 0;
    const size = () => { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); resizers.push(size);
    const N = reduced ? 10 : (W < 700 ? 26 : 56);
    const mk = (burst, x, y) => ({
      x: x != null ? x : Math.random() * W, y: y != null ? y : Math.random() * H,
      r: 2 + Math.random() * 7, vy: 14 + Math.random() * 30, ph: Math.random() * 6.28, fq: .4 + Math.random() * .9, amp: 6 + Math.random() * 16,
      life: burst ? 1 : 0, bx: 0
    });
    const ps = []; for (let i = 0; i < N; i++) ps.push(mk(false));
    const ptr = { x: -999, y: -999 };
    window.addEventListener("pointermove", (e) => { ptr.x = e.clientX; ptr.y = e.clientY; }, { passive: true });
    window.addEventListener("pointerdown", (e) => {
      if (reduced) return;
      for (let i = 0; i < 8; i++) { const b = mk(true, e.clientX + (Math.random() - .5) * 20, e.clientY + (Math.random() - .5) * 20); b.vy = 40 + Math.random() * 60; ps.push(b); }
    }, { passive: true });
    const draw = (dt) => {
      ctx.clearRect(0, 0, W, H);
      const dk = S.dark, dep = clamp(S.depth / 30);
      const speed = (1 - .45 * dep * dk) * (S.zone === "ascenso" ? 2.2 : 1) * (1 + Math.min(2, Math.abs(S.vel) / 40));
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        if (!reduced) {
          p.y -= p.vy * dt * speed;
          p.bx = Math.sin(S.t * p.fq + p.ph) * p.amp;
          const dx = p.x + p.bx - ptr.x, dy = p.y - ptr.y, d = Math.hypot(dx, dy);
          if (d < 90 && d > 0) { const f = (90 - d) / 90; p.x += (dx / d) * f * 90 * dt; p.y += (dy / d) * f * 60 * dt; }
          if (p.life) { p.life -= dt * .22; if (p.life <= 0 || p.y < -20) { ps.splice(i, 1); continue; } }
          else if (p.y < -12) { p.y = H + 12; p.x = Math.random() * W; }
        }
        const x = p.x + p.bx, y = p.y, r = p.r * (1 - dk * .35);
        const a = (p.life ? p.life : 1);
        const g = ctx.createRadialGradient(x - r * .35, y - r * .35, 0, x, y, r);
        if (dk < .5) {
          g.addColorStop(0, "rgba(255,255,255," + (.95 * a).toFixed(2) + ")");
          g.addColorStop(1, "rgba(120,200,235," + (.18 * a).toFixed(2) + ")");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
          ctx.strokeStyle = "rgba(25,130,200," + (.35 * a).toFixed(2) + ")"; ctx.lineWidth = 1; ctx.stroke();
        } else {
          g.addColorStop(0, "rgba(234,247,251," + (.85 * a).toFixed(2) + ")");
          g.addColorStop(1, "rgba(94,233,226," + (.14 * a).toFixed(2) + ")");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
        }
      }
    };
    if (reduced) { draw(0); return; }
    let last = performance.now();
    addMod("bubbles", () => {
      if (document.hidden) { last = performance.now(); return; }
      const now = performance.now(), dt = Math.min(.05, (now - last) / 1000); last = now; draw(dt);
    });
  });

  /* ------------------------------------------------------------------ Revelados (IO + respaldo por geometría) */
  const pending = new Set();
  const countUp = (el) => {
    const to = parseFloat(el.dataset.count); if (isNaN(to)) return;
    if (reduced) { el.textContent = String(to); return; }
    const t0 = performance.now(), D = 1700;
    const step = (now) => {
      const k = clamp((now - t0) / D);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step); else el.textContent = String(to);
    };
    requestAnimationFrame(step);
  };
  const reveal = (el) => {
    if (!pending.has(el)) return;
    pending.delete(el);
    el.classList.add("is-in");
    $$("[data-count]", el).forEach(countUp);
    const d = (parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0) * 80;
    setTimeout(() => el.removeAttribute("data-reveal"), 1700 + d);
  };
  let io = null;
  const geometryCheck = () => {
    pending.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      if (r.top < S.vh * .94 && r.bottom > 0) { reveal(el); if (io) io.unobserve(el); }
    });
  };
  safe("reveal", () => {
    $$("[data-reveal]").forEach((el) => pending.add(el));
    $$("[data-count]").forEach((el) => { if (!reduced) el.textContent = "0"; });
    $$(".counter__fill").forEach((c) => c.style.setProperty("--ring", c.dataset.ring || "1"));
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px", threshold: .05 });
      pending.forEach((el) => io.observe(el));
    }
    setTimeout(geometryCheck, 2000);
    setTimeout(geometryCheck, 4500);
  });
  let rafScroll = 0;
  const onScroll = () => { if (rafScroll) return; rafScroll = requestAnimationFrame(() => { rafScroll = 0; geometryCheck(); }); };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  // seguro final: si pasan 9 s y el usuario ya bajó, nada debe quedar vacío
  setTimeout(() => { if (window.scrollY > 200) geometryCheck(); }, 9000);

  /* ------------------------------------------------------------------ Hero */
  safe("hero", () => {
    const hero = $("#inicio"), txt = $("#heroText"), oval = $("#oval"), tint = $("#heroTint"), tilt = $("#ovalTilt");
    if (!hero) return;
    let ptrOn = false, tx = 0, ty = 0, cx = 0, cy = 0;
    const media = $(".hero__media");
    if (media && !coarse) {
      media.addEventListener("pointermove", (e) => {
        const r = media.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; ptrOn = true;
      });
      media.addEventListener("pointerleave", () => { ptrOn = false; tx = 0; ty = 0; });
    }
    addMod("hero", () => {
      const h = hero.offsetHeight || S.vh;
      if (S.sy < h * 1.3) {
        const p = clamp(S.sy / h);
        if (txt) txt.style.transform = "translate3d(0," + (S.sy * .4).toFixed(1) + "px,0)";
        if (oval) oval.style.transform = "translate3d(0," + (S.sy * .12).toFixed(1) + "px,0) scale(" + (1 + p * .12).toFixed(4) + ")";
        if (tint) tint.style.opacity = (p * .35).toFixed(3);
      }
      if (tilt && !reduced) {
        if (coarse || !ptrOn && !mqDesk.matches) { tx = Math.sin(S.t * .6) * .6; ty = Math.cos(S.t * .5) * .4; }
        cx = lerp(cx, tx, .08); cy = lerp(cy, ty, .08);
        tilt.style.setProperty("--ry", (cx * 6).toFixed(2) + "deg");
        tilt.style.setProperty("--rx", (-cy * 6).toFixed(2) + "deg");
      }
    });
    // botones magnéticos
    if (!coarse && !reduced) {
      $$(".magnetic").forEach((b) => {
        b.addEventListener("pointermove", (e) => {
          const r = b.getBoundingClientRect();
          const x = ((e.clientX - r.left) / r.width - .5) * 16, y = ((e.clientY - r.top) / r.height - .5) * 16;
          b.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
        });
        b.addEventListener("pointerleave", () => { b.style.transform = ""; });
      });
    }
  });

  /* ------------------------------------------------------------------ Manifiesto */
  safe("manifiesto", () => {
    const p = $("#manifP"); if (!p) return;
    const words = [], marks = [];
    const splitText = (txt, parent, before) => {
      txt.split(/(\s+)/).forEach((tok) => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { parent.insertBefore(document.createTextNode(tok), before); return; }
        const s = document.createElement("span"); s.className = "w"; s.textContent = tok;
        parent.insertBefore(s, before); words.push(s);
      });
    };
    const build = () => {
      words.length = 0; marks.length = 0;
      Array.from(p.childNodes).forEach((n) => {
        if (n.nodeType === 3) { const t = n.textContent; splitText(t, p, n); p.removeChild(n); }
        else if (n.nodeName === "MARK") {
          const t = n.textContent; n.textContent = "";
          const start = words.length; splitText(t, n, null);
          marks.push({ el: n, last: words.length - 1, start });
        }
      });
    };
    build();
    const sec = $("#historia"), odo = $("#odo"), img = $("#manifImg"), fig = $("#manifFig");
    let n = words.length; let last = new Array(n).fill(-1);
    // al cambiar de idioma, i18n.js ya puso el párrafo nuevo: se vuelve a partir en palabras
    onLang(() => { build(); n = words.length; last = new Array(n).fill(-1); });
    addMod("manifiesto", () => {
      if (!root.classList.contains("js-ready") || !sec) return;
      const r = sec.getBoundingClientRect(), top = r.top + S.lag, total = r.height - S.vh;
      if (top > S.vh || top < -r.height) return;
      const pr = clamp(-top / Math.max(1, total));
      const prog = clamp(pr / .78) * (n + 3);
      for (let i = 0; i < n; i++) {
        const o = .16 + .84 * clamp((prog - i) / 3);
        const q = Math.round(o * 50) / 50;
        if (q !== last[i]) { last[i] = q; words[i].style.opacity = q; }
      }
      marks.forEach((m) => m.el.classList.toggle("is-hl", last[m.last] >= .95));
      if (odo) odo.style.setProperty("--p", ease(clamp(pr / .45)).toFixed(3));
      if (img) img.style.transform = "translateY(" + ((pr - .5) * -9).toFixed(2) + "%)";
      if (fig) fig.style.transform = "rotate(" + ((pr - .5) * 6).toFixed(2) + "deg)";
    });
  });

  /* ------------------------------------------------------------------ Tarjetas apiladas (tours) */
  safe("tours", () => {
    const tours = $$(".tour"); if (!tours.length) return;
    addMod("tours", () => {
      tours.forEach((t, i) => {
        const r = t.getBoundingClientRect();
        // parallax interno de la foto
        const img = $("img", t);
        if (img && r.bottom > 0 && r.top < S.vh) img.style.transform = "translateY(" + (((r.top + r.height / 2 - S.vh / 2) / S.vh) * -6).toFixed(2) + "%)";
        const next = tours[i + 1];
        if (!next) return;
        const nTop = next.getBoundingClientRect().top + S.lag;
        const nStick = parseFloat(getComputedStyle(next).top) || 0;
        const p = clamp(1 - (nTop - nStick) / (r.height * .9));
        t.style.transform = p > 0 ? "scale(" + (1 - .045 * p).toFixed(4) + ")" : "";
        t.style.filter = p > 0 ? "brightness(" + (1 - .28 * p).toFixed(3) + ")" : "";
      });
    });
  });

  /* ------------------------------------------------------------------ Ruta */
  safe("ruta", () => {
    const sec = $("#ruta"); if (!sec) return;
    const fr = [0, .34, .67, 1];
    const maps = $$(".ruta__svg").map((svg) => ({ svg, path: $(".p-draw", svg), nodes: $$(".node", svg), boat: $(".boat", svg), len: 0, ready: false }));
    const cards = $$(".stop"), count = $("#rutaCount");
    const init = (o) => {
      o.len = o.path.getTotalLength(); if (!o.len) return false;
      o.path.style.strokeDasharray = o.len; o.path.style.strokeDashoffset = o.len;
      o.nodes.forEach((nd, i) => { const pt = o.path.getPointAtLength(o.len * fr[i]); nd.setAttribute("transform", "translate(" + pt.x.toFixed(1) + " " + pt.y.toFixed(1) + ")"); });
      o.ready = true; return true;
    };
    let lastIdx = -1;
    addMod("ruta", () => {
      if (!root.classList.contains("js-ready")) return;
      const r = sec.getBoundingClientRect(), top = r.top + S.lag;
      if (top > S.vh * 1.2 || top < -r.height) return;
      const o = maps.find((m) => m.svg.getBoundingClientRect().width > 0); if (!o) return;
      if (!o.ready && !init(o)) return;
      const pr = clamp(-top / Math.max(1, r.height - S.vh));
      const f = clamp((pr - .04) / .88);
      o.path.style.strokeDashoffset = (o.len * (1 - f)).toFixed(1);
      const L = o.len * f, a = o.path.getPointAtLength(L), b = o.path.getPointAtLength(Math.min(o.len, L + 3)), c = o.path.getPointAtLength(Math.max(0, L - 3));
      const ang = Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI;
      o.boat.setAttribute("transform", "translate(" + a.x.toFixed(1) + " " + a.y.toFixed(1) + ") rotate(" + ang.toFixed(1) + ")");
      let idx = 0;
      o.nodes.forEach((nd, i) => { const on = f >= fr[i] - .015; nd.classList.toggle("on", on); if (on) idx = i; });
      if (idx !== lastIdx) {
        lastIdx = idx;
        cards.forEach((c2, i) => c2.classList.toggle("is-active", i === idx));
        if (count) count.textContent = T("Parada") + " " + (idx + 1) + "/4";
      }
    });
    onLang(() => { if (count && lastIdx >= 0) count.textContent = T("Parada") + " " + (lastIdx + 1) + "/4"; });
  });

  /* ------------------------------------------------------------------ Lanchas (expansión) */
  safe("lanchas", () => {
    const sec = $("#expand"); if (!sec) return;
    const cards = $$(".glass", sec);
    addMod("lanchas", () => {
      if (!root.classList.contains("js-ready")) return;
      const r = sec.getBoundingClientRect(), top = r.top + S.lag;
      if (top > S.vh * 1.2 || top < -r.height) return;
      const pr = clamp(-top / Math.max(1, r.height - S.vh));
      const e = ease(clamp(pr / .7)), c = clamp((pr - .5) / .3);
      sec.style.setProperty("--e", e.toFixed(4));
      sec.style.setProperty("--c", c.toFixed(4));
      sec.style.setProperty("--bo", clamp(1 - e * 1.5).toFixed(3));
      sec.style.setProperty("--sh", clamp((e - .2) / .8).toFixed(3));
      cards.forEach((g, i) => {
        const dir = g.dataset.from === "l" ? -1 : 1, k = clamp(c * 1.3 - i * .1);
        g.style.opacity = k.toFixed(3);
        g.style.transform = "translateX(" + (dir * (1 - k) * 70).toFixed(1) + "px)";
      });
    });
  });

  /* ------------------------------------------------------------------ Bento (tilt 3D + foco) */
  safe("bento", () => {
    $$("[data-tilt]").forEach((t) => {
      const setPos = (cx, cy) => {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--mx", (cx - r.left).toFixed(0) + "px");
        t.style.setProperty("--my", (cy - r.top).toFixed(0) + "px");
        return r;
      };
      if (coarse) {
        t.addEventListener("touchstart", (e) => { t.classList.add("is-tilt"); setPos(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
        t.addEventListener("touchmove", (e) => setPos(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
        t.addEventListener("touchend", () => t.classList.remove("is-tilt"), { passive: true });
        return;
      }
      t.addEventListener("pointermove", (e) => {
        const r = setPos(e.clientX, e.clientY);
        if (reduced || t.hasAttribute("data-reveal")) { t.classList.add("is-tilt"); return; }
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        t.classList.add("is-tilt");
        t.style.transform = "perspective(900px) rotateX(" + (-y * 14).toFixed(2) + "deg) rotateY(" + (x * 14).toFixed(2) + "deg) translateZ(8px)";
      });
      t.addEventListener("pointerleave", () => { t.classList.remove("is-tilt"); t.style.transform = ""; });
    });
  });

  /* ------------------------------------------------------------------ Pestañas (tu nivel) */
  let placePill = () => {};
  safe("tabs", () => {
    const seg = $("#seg"), tabs = $$(".seg__tab"), panels = $$(".panel"); if (!seg || tabs.length < 2) return;
    let cur = 0;
    placePill = () => { const t = tabs[cur]; seg.style.setProperty("--x", (t.offsetLeft - 6) + "px"); seg.style.setProperty("--w", t.offsetWidth + "px"); };
    const select = (i, animate) => {
      if (i === cur && animate) return;
      const old = panels[cur]; cur = i;
      tabs.forEach((t, k) => { const on = k === i; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; });
      panels.forEach((p, k) => p.classList.toggle("is-active", k === i));
      placePill();
      if (animate && !reduced) {
        const np = panels[i], img = $(".panel__img", np), txt = $(".panel__txt", np), tr = tabs[i].getBoundingClientRect();
        if (img && img.animate) {
          const ir = img.getBoundingClientRect();
          const ox = clamp((tr.left + tr.width / 2 - ir.left) / Math.max(1, ir.width)) * 100, oy = clamp((tr.top - ir.top) / Math.max(1, ir.height)) * 100;
          img.animate([{ clipPath: "circle(0% at " + ox + "% " + oy + "%)" }, { clipPath: "circle(150% at " + ox + "% " + oy + "%)" }], { duration: 1000, easing: "cubic-bezier(.22,1,.36,1)" });
        }
        if (txt && txt.animate) txt.animate([{ opacity: 0, transform: "translateX(" + (i ? 40 : -40) + "px)" }, { opacity: 1, transform: "none" }], { duration: 800, easing: "cubic-bezier(.22,1,.36,1)" });
      }
      void old;
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i, true));
      t.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const n = (cur + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length; select(n, true); tabs[n].focus(); }
      });
    });
    resizers.push(placePill);
  });

  /* ------------------------------------------------------------------ Galería + visor */
  const galState = { pinned: false, travel: 0 };
  safe("galeria", () => {
    const sec = $("#galeria"), track = $("#galTrack"), view = $("#galView"), bar = $("#galBar"), now = $("#galNow");
    if (!sec || !track || !view) return;
    const figs = $$(".gi:not(.gi--cta)", track);
    const setup = () => {
      galState.pinned = mqWide.matches && root.classList.contains("js-ready");
      if (galState.pinned) {
        galState.travel = Math.max(0, track.scrollWidth - view.clientWidth);
        sec.style.setProperty("--gal-h", (galState.travel + S.vh) + "px");
      } else { sec.style.removeProperty("--gal-h"); track.style.transform = ""; }
    };
    galState.setup = setup; resizers.push(setup);
    let lastNow = -1;
    const setNow = (i) => { if (i !== lastNow && now) { lastNow = i; now.textContent = String(i + 1).padStart(2, "0"); } };
    const nearest = () => {
      let best = 0, bd = 1e9;
      figs.forEach((f, i) => { const r = f.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - S.vw / 2); if (d < bd) { bd = d; best = i; } });
      return best;
    };
    view.addEventListener("scroll", () => {
      if (galState.pinned) return;
      const m = view.scrollWidth - view.clientWidth;
      if (bar) bar.style.transform = "scaleX(" + clamp(m > 0 ? view.scrollLeft / m : 0, .06, 1).toFixed(3) + ")";
      setNow(nearest());
    }, { passive: true });
    addMod("galeria", () => {
      if (!galState.pinned) return;
      const r = sec.getBoundingClientRect(), top = r.top + S.lag;
      if (top > S.vh * 1.2 || top < -r.height) return;
      const p = clamp(-top / Math.max(1, r.height - S.vh));
      track.style.transform = "translate3d(" + (-p * galState.travel).toFixed(1) + "px,0,0)";
      if (bar) bar.style.transform = "scaleX(" + Math.max(.06, p).toFixed(3) + ")";
      figs.forEach((f) => {
        const fr = f.getBoundingClientRect();
        if (fr.right < -50 || fr.left > S.vw + 50) return;
        const rel = clamp((fr.left + fr.width / 2 - S.vw / 2) / S.vw, -1, 1);
        const im = $("img", f); if (im) im.style.transform = "translateX(" + (rel * -8).toFixed(2) + "%)";
      });
      setNow(nearest());
    });

    // Visor
    const lb = $("#lb"), lbImg = $("#lbImg"), lbCap = $("#lbCap"), lbCount = $("#lbCount");
    if (!lb) return;
    let cur = 0, opener = null, isOpen = false;
    const fill = (i) => {
      cur = (i + figs.length) % figs.length;
      const im = $("img", figs[cur]);
      lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt;
      lbCap.textContent = figs[cur].dataset.cap || im.alt;
      lbCount.textContent = String(cur + 1).padStart(2, "0") + " / " + String(figs.length).padStart(2, "0");
    };
    const flip = (from, back, done) => {
      if (reduced || !lbImg.animate || !from) { if (done) done(); return; }
      const fin = lbImg.getBoundingClientRect(); if (!fin.width) { if (done) done(); return; }
      const dx = from.left + from.width / 2 - (fin.left + fin.width / 2), dy = from.top + from.height / 2 - (fin.top + fin.height / 2), s = from.width / fin.width;
      const a = [{ transform: "translate(" + dx + "px," + dy + "px) scale(" + s + ")", opacity: .6 }, { transform: "none", opacity: 1 }];
      const an = lbImg.animate(back ? a.slice().reverse() : a, { duration: 650, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
      an.onfinish = () => { if (done) done(); };
    };
    const open = (i, btn) => {
      if (isOpen) return; isOpen = true; opener = btn;
      fill(i); lb.hidden = false;
      const thumb = $("img", figs[cur]).getBoundingClientRect();
      requestAnimationFrame(() => { lb.classList.add("is-in"); const go = () => flip(thumb, false); if (lbImg.complete) go(); else lbImg.onload = go; });
      $("#lbX").focus();
    };
    const close = () => {
      if (!isOpen) return; isOpen = false;
      const thumb = $("img", figs[cur]).getBoundingClientRect();
      lb.classList.remove("is-in");
      flip(thumb, true, () => { lb.hidden = true; });
      if (reduced) lb.hidden = true;
      if (opener) opener.focus();
    };
    const go = (d) => {
      fill(cur + d);
      if (!reduced && lbImg.animate) lbImg.animate([{ opacity: 0, transform: "translateX(" + (d * 40) + "px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(.22,1,.36,1)" });
    };
    figs.forEach((f, i) => $(".gi__btn", f).addEventListener("click", (e) => open(i, e.currentTarget)));
    $("#lbX").addEventListener("click", close); $("#lbBg").addEventListener("click", close);
    $("#lbPrev").addEventListener("click", () => go(-1)); $("#lbNext").addEventListener("click", () => go(1));
    document.addEventListener("keydown", (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") go(-1); else if (e.key === "ArrowRight") go(1);
      else if (e.key === "Tab") {
        const f = [$("#lbX"), $("#lbPrev"), $("#lbNext")], i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    let sx = 0;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }, { passive: true });
    lb.addEventListener("wheel", (e) => e.preventDefault(), { passive: false });
    lb.addEventListener("touchmove", (e) => { if (e.touches.length === 1) e.preventDefault(); }, { passive: false });
  });

  /* ------------------------------------------------------------------ FAQ (acordeón animado) */
  safe("faq", () => {
    $$(".qa").forEach((d) => {
      const sum = $("summary", d), body = $(".qa__a", d); if (!sum || !body) return;
      sum.addEventListener("click", (e) => {
        e.preventDefault();
        if (reduced || !body.animate) { d.open = !d.open; return; }
        body.style.overflow = "hidden";
        if (d.open) {
          const h = body.offsetHeight;
          const a = body.animate([{ height: h + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" });
          a.onfinish = () => { d.open = false; body.style.overflow = ""; };
        } else {
          d.open = true;
          const h = body.offsetHeight;
          const a = body.animate([{ height: "0px", opacity: 0 }, { height: h + "px", opacity: 1 }], { duration: 480, easing: "cubic-bezier(.22,1,.36,1)" });
          a.onfinish = () => { body.style.overflow = ""; };
        }
      });
    });
  });

  /* ------------------------------------------------------------------ Formulario → WhatsApp */
  safe("form", () => {
    const form = $("#form"); if (!form) return;
    const num = String(WHATSAPP_NUMBER || "").replace(/\D/g, "");
    const out = $("#f-personas"), minus = $("#stepMinus"), plus = $("#stepPlus"), okEl = $("#formOk");
    const nombre = $("#f-nombre"), err = $("#err-nombre"), fecha = $("#f-fecha");
    let n = 2;
    const sync = () => { out.textContent = String(n); };
    minus.addEventListener("click", () => { n = Math.max(1, n - 1); sync(); });
    plus.addEventListener("click", () => { n = Math.min(40, n + 1); sync(); });
    if (fecha) { const t = new Date(); fecha.min = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); }
    nombre.addEventListener("input", () => { if (nombre.value.trim()) { err.textContent = ""; nombre.closest(".field").classList.remove("is-invalid"); nombre.removeAttribute("aria-invalid"); } });
    const btn = $("#formSend");
    if (btn) btn.addEventListener("click", (e) => {
      const r = btn.getBoundingClientRect(), s = document.createElement("span");
      const d = Math.max(r.width, r.height); s.className = "rip"; s.style.cssText = "width:" + d + "px;height:" + d + "px;left:" + (e.clientX - r.left - d / 2) + "px;top:" + (e.clientY - r.top - d / 2) + "px";
      btn.appendChild(s); setTimeout(() => s.remove(), 750);
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nm = nombre.value.trim();
      if (!nm) {
        err.textContent = T("Cuéntanos tu nombre para poder atenderte.");
        nombre.closest(".field").classList.add("is-invalid"); nombre.setAttribute("aria-invalid", "true"); nombre.focus(); return;
      }
      if (!num) { if (okEl) okEl.textContent = T("Por ahora escríbenos por correo: seascuba@prodigy.net.mx"); return; }
      const tour = $("#f-tour").value, tipo = ($("input[name=tipo]:checked", form) || {}).value || "Me da igual", msg = $("#f-msg").value.trim();
      let fch = ""; if (fecha && fecha.value) { const [y, m, d] = fecha.value.split("-"); fch = (isEN() ? " on " : " el ") + d + "/" + m + "/" + y; }
      const text = isEN()
        ? "Hello Sea Scuba, I'm " + nm + ". I'd like to book: " + tour + " (" + T(tipo) + ") for " + n + " person(s)" + fch + "." + (msg ? " " + msg : "")
        : "Hola Sea Scuba, soy " + nm + ". Quiero reservar: " + tour + " (" + tipo + ") para " + n + " persona(s)" + fch + "." + (msg ? " " + msg : "");
      window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      if (okEl) okEl.textContent = T("¡Listo! Se abrió WhatsApp con tu mensaje");
    });
  });

  /* ------------------------------------------------------------------ Footer */
  safe("footer", () => {
    const y = $("#year"); if (y) y.textContent = String(new Date().getFullYear());
    const wm = $("#wordmark");
    if (wm) addMod("wordmark", () => {
      if (!root.classList.contains("js-ready")) return;
      const r = wm.getBoundingClientRect(); if (r.top > S.vh || r.bottom < 0) return;
      wm.style.setProperty("--fill", (clamp((S.vh - (r.top + S.lag)) / (S.vh * .6)) * 100).toFixed(1) + "%");
    });
  });

  /* ------------------------------------------------------------------ Botón flotante: etiqueta */
  safe("wa-tip", () => {
    const f = $("#waFloat"); if (!f || f.classList.contains("is-off")) return;
    let shown = false;
    const show = () => { if (shown) return; shown = true; f.classList.add("show-tip"); setTimeout(() => f.classList.remove("show-tip"), 5000); };
    setTimeout(show, 6000);
    window.addEventListener("scroll", () => { if (window.scrollY > 500) show(); }, { passive: true });
  });

  /* ------------------------------------------------------------------ Bucle principal */
  const recalc = () => {
    S.vh = window.innerHeight; S.vw = window.innerWidth;
    resizers.forEach((fn) => { try { fn(); } catch (e) { /* noop */ } });
  };
  let rz = 0;
  window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(recalc, 120); }, { passive: true });
  window.addEventListener("load", () => { recalc(); setTimeout(recalc, 800); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(recalc, 100));

  let prev = performance.now();
  const frame = (now) => {
    S.t = now / 1000;
    S.y = window.scrollY;
    const old = S.sy;
    S.sy = lerp(S.sy, S.y, .08);
    if (Math.abs(S.y - S.sy) < .1) S.sy = S.y;
    S.lag = S.y - S.sy; S.vel = S.sy - old;
    prev = now;
    for (const m of modules) {
      if (m.bad) continue;
      try { m.fn(S); } catch (e) { m.bad = true; console.warn("[sea-scuba] módulo", m.name, e); }
    }
    requestAnimationFrame(frame);
  };

  // Arranque: se activa .js-ready solo si todo lo anterior inicializó sin romper
  const start = () => {
    buildDepth();
    if (!reduced) root.classList.add("js-ready");
    recalc();
    setTimeout(recalc, 400);
    setTimeout(recalc, 1500);
    placePill();
    requestAnimationFrame(frame);
    setTimeout(geometryCheck, 600);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
