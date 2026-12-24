/* quiet page motion
   1. sections rise softly into place while scrolling
   2. with a real mouse: a small glass pointer that glides behind the cursor and settles on buttons,
      photos that lean a little towards the mouse with a moving light, boxes that lift gently
   everything stays off when the device asks for less motion */
(function () {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  /* ---------- 1. rise into place ---------- */
  var RISE = ".block-head, .ambassador, .ts-group, .project, .edu-split h2, .edu-row, .book-card, .entry-card";
  if ("IntersectionObserver" in window) {
    var waiting = [].filter.call(document.querySelectorAll(RISE), function (el) {
      return el.getBoundingClientRect().top > window.innerHeight * 0.92;
    });
    var watcher = new IntersectionObserver(function (seen) {
      var turn = 0;
      seen.forEach(function (s) {
        if (!s.isIntersecting) return;
        var el = s.target;
        watcher.unobserve(el);
        el.style.transitionDelay = Math.min(turn++, 6) * 70 + "ms";
        el.classList.add("rise-in");
        setTimeout(function () { el.classList.remove("rise", "rise-in"); el.style.transitionDelay = ""; }, 1600);
      });
    }, { rootMargin: "0px 0px -7% 0px" });
    waiting.forEach(function (el) { el.classList.add("rise"); watcher.observe(el); });
  }

  /* ---------- 2. mouse ---------- */
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  var REST = 34;                                   /* size of the glass pointer when free */
  var HOLD = ".btn, .plink, .ts-cloud li, .site-header nav a, .site-footer .links a, .ol-toggle, button, .project .links a, .see-all";
  var PHOTOS = ".avatar, .ambassador-photo, .project-art, .book-cover, #v-banner";
  var CARDS = ".prose, .project, .entry-card, .ambassador, .edu-row, .book-card, .folder-bar";

  var glass = document.createElement("div"), light = document.createElement("div");
  glass.id = "glass-pointer"; light.id = "photo-light";
  glass.setAttribute("aria-hidden", "true"); light.setAttribute("aria-hidden", "true");
  document.body.appendChild(light); document.body.appendChild(glass);

  var mouse = { x: 0, y: 0, seen: false, down: false, moved: 0 };
  var g = { x: 0, y: 0, w: REST, h: REST, r: REST / 2, show: 0, px: 0, py: 0 };
  var held = null, pull = { x: 0, y: 0 }, photo = null, card = null, running = false, last = 0;

  /* moves a value part of the way to its goal, the same speed on every screen */
  function ease(from, to, speed, dt) { return to + (from - to) * Math.exp(-speed * dt); }

  function hold(el) {
    if (el === held) return;
    if (held) { held.style.transform = ""; held.classList.remove("is-held"); }
    held = el; pull.x = pull.y = 0;
    if (held) {
      var css = getComputedStyle(held), plain = css.backgroundColor === "rgba(0, 0, 0, 0)" && parseFloat(css.borderTopWidth) === 0;
      held.classList.add("is-held");
      held._pad = plain ? [10, 5] : [0, 0];
      held._round = plain ? 9 : parseFloat(css.borderTopLeftRadius) || 8;
    }
  }

  function leavePhoto() {
    if (!photo) return;
    var el = photo.el;
    el.classList.remove("is-leaning"); el.style.transform = "";
    light.style.opacity = "0"; photo = null;
  }
  /* read where the photo lies when it is flat, and lay the light exactly over it */
  function placeLight() {
    var el = photo.el, was = el.style.transform;
    el.style.transition = "none"; el.style.transform = "none";
    var r = el.getBoundingClientRect();
    el.style.transform = was; el.style.transition = "";
    photo.x = r.left + scrollX; photo.y = r.top + scrollY; photo.w = r.width; photo.h = r.height;
    light.style.width = r.width + "px"; light.style.height = r.height + "px";
    light.style.left = photo.x + "px"; light.style.top = photo.y + "px";
  }
  function meetPhoto(el) {
    if (photo && photo.el === el) return;
    leavePhoto();
    if (!el) return;
    photo = { el: el, rx: 0, ry: 0, s: 1 };
    el.classList.add("is-leaning");
    placeLight();
    light.style.borderRadius = getComputedStyle(el).borderRadius;
    light.style.opacity = "1";
  }

  function look(target) {
    var t = target && target.closest ? target : null;
    var next = t ? t.closest(HOLD) : null;
    if (next && (next.disabled || next.getBoundingClientRect().height > 90)) next = null;
    hold(next);
    meetPhoto(t && t.matches(PHOTOS) ? t : null);
    var c = t ? t.closest(CARDS) : null;
    if (c !== card) { if (card) card.classList.remove("is-lit"); card = c; if (card) card.classList.add("lit", "is-lit"); }
  }

  function frame(now) {
    var dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
    if (held && !held.isConnected) held = null;
    if (photo && !photo.el.isConnected) photo = null;

    var to = { x: mouse.x, y: mouse.y, w: REST, h: REST, r: REST / 2 }, speed = 15;
    if (held) {
      var b = held.getBoundingClientRect(), cx = b.left - pull.x + b.width / 2, cy = b.top - pull.y + b.height / 2;
      pull.x = ease(pull.x, Math.max(-4, Math.min(4, (mouse.x - cx) * 0.06)), 14, dt);
      pull.y = ease(pull.y, Math.max(-3, Math.min(3, (mouse.y - cy) * 0.1)), 14, dt);
      held.style.transform = "translate(" + pull.x.toFixed(2) + "px," + pull.y.toFixed(2) + "px)";
      to = { x: cx + pull.x, y: cy + pull.y, w: b.width + held._pad[0] * 2, h: b.height + held._pad[1] * 2, r: held._round };
      to.r = Math.min(to.r, to.h / 2); speed = 20;
    }
    var bx = g.x, by = g.y;
    g.x = ease(g.x, to.x, speed, dt); g.y = ease(g.y, to.y, speed, dt);
    g.w = ease(g.w, to.w, 18, dt); g.h = ease(g.h, to.h, 18, dt); g.r = ease(g.r, to.r, 18, dt);
    var idle = now - mouse.moved > 2200 && !held;
    g.show = ease(g.show, mouse.seen && !idle && !photo ? 1 : 0, idle ? 4 : 10, dt);

    /* while gliding freely the glass drop stretches a little in the direction it travels */
    g.px = ease(g.px, (g.x - bx) / dt, 16, dt); g.py = ease(g.py, (g.y - by) / dt, 16, dt);
    var pace = Math.hypot(g.px, g.py), stretch = held ? 0 : Math.min(0.55, pace / 3600), turn = held || pace < 20 ? 0 : Math.atan2(g.py, g.px);
    var press = mouse.down ? 0.9 : 1;
    glass.style.width = g.w.toFixed(1) + "px"; glass.style.height = g.h.toFixed(1) + "px"; glass.style.borderRadius = g.r.toFixed(1) + "px";
    glass.style.opacity = g.show.toFixed(3);
    glass.style.transform = "translate3d(" + (g.x - g.w / 2).toFixed(2) + "px," + (g.y - g.h / 2).toFixed(2) + "px,0) rotate(" + turn.toFixed(3) + "rad) scale(" +
      ((1 + stretch) * press).toFixed(3) + "," + ((1 - stretch * 0.45) * press).toFixed(3) + ")";

    if (photo) {
      var u = Math.max(0, Math.min(1, (mouse.x + scrollX - photo.x) / photo.w)), v = Math.max(0, Math.min(1, (mouse.y + scrollY - photo.y) / photo.h));
      var most = photo.w > 420 ? 2.2 : 6;
      photo.rx = ease(photo.rx, (0.5 - v) * 2 * most, 8, dt); photo.ry = ease(photo.ry, (u - 0.5) * 2 * most, 8, dt);
      photo.s = ease(photo.s, photo.w > 420 ? 1.008 : 1.025, 8, dt);
      var lean = "perspective(1100px) rotateX(" + photo.rx.toFixed(3) + "deg) rotateY(" + photo.ry.toFixed(3) + "deg) scale(" + photo.s.toFixed(4) + ")";
      photo.el.style.transform = lean; light.style.transform = lean;
      light.style.setProperty("--lx", (u * 100).toFixed(1) + "%"); light.style.setProperty("--ly", (v * 100).toFixed(1) + "%");
    }

    var still = Math.abs(g.x - to.x) + Math.abs(g.y - to.y) + Math.abs(g.w - to.w) < 0.1 && now - mouse.moved > 2200 && (held || g.show < 0.01);
    if (still && !photo) running = false; else requestAnimationFrame(frame);
  }
  function wake() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }

  window.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.moved = performance.now();
    if (!mouse.seen || g.show < 0.02) { g.x = mouse.x; g.y = mouse.y; g.px = g.py = 0; }
    mouse.seen = true;
    look(e.target);
    if (card) { var r = card.getBoundingClientRect(); card.style.setProperty("--mx", (mouse.x - r.left).toFixed(0) + "px"); card.style.setProperty("--my", (mouse.y - r.top).toFixed(0) + "px"); }
    wake();
  }, { passive: true });
  window.addEventListener("scroll", function () { if (mouse.seen) { look(document.elementFromPoint(mouse.x, mouse.y)); if (photo) placeLight(); wake(); } }, { passive: true });
  window.addEventListener("pointerdown", function () { mouse.down = true; wake(); }, { passive: true });
  window.addEventListener("pointerup", function () { mouse.down = false; wake(); }, { passive: true });
  function away() { mouse.seen = false; mouse.down = false; look(null); wake(); }
  document.documentElement.addEventListener("pointerleave", away);
  window.addEventListener("blur", away);
})();
