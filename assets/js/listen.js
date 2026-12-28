/* listen to a page: play button, speed, reading time.
   recorded voice is used when there is one for exactly this text, otherwise voice of browser reads it */
(function () {
  "use strict";
  var SPEEDS = [1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2];
  var SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
  var PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 2.3v11.4L13.4 8z"/></svg>';
  var PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.6 2.4h3.1v11.2H3.6zM9.3 2.4h3.1v11.2H9.3z"/></svg>';

  function keep(name, value) {
    try {
      if (value === undefined) return localStorage.getItem(name);
      if (value === null) localStorage.removeItem(name); else localStorage.setItem(name, value);
    } catch (e) { /* private window, nothing is kept */ }
    return null;
  }
  function node(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }
  function clock(seconds) {
    var s = Math.max(0, Math.round(seconds)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
    return (h ? h + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (s % 60 < 10 ? "0" : "") + (s % 60);
  }
  function countWords(text) { return (text.match(/\S+/g) || []).length; }

  // ---- text of a post, cut into parts that are read one after another
  var SKIP = ".fj, .fj-nums, figure, svg, script, style, link, .listen";
  var PARTS = ["H1", "H2", "H3", "H4", "H5", "P", "LI", "PRE", "TABLE"];
  function partsOf(root) {
    var out = [];
    (function walk(box) {
      Array.prototype.forEach.call(box.children, function (c) {
        if (c.matches(SKIP)) return;
        if (PARTS.indexOf(c.tagName) !== -1) out.push(c); else walk(c);
      });
    })(root);
    return out;
  }
  function isShown(part) { return part.tagName === "PRE" || part.tagName === "TABLE"; }
  // small number made from letters of text. same number as in recording means text has not changed since
  function mark(text) {
    var a = 0x811c9dc5;
    for (var i = 0; i < text.length; i++) a = Math.imul(a ^ text.charCodeAt(i), 0x01000193) >>> 0;
    return ("0000000" + a.toString(16)).slice(-8);
  }
  function letters(text) { return text.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""); }
  function keyOf(parts) {
    return mark(parts.filter(function (p) { return !isShown(p); }).map(function (p) { return letters(p.textContent); }).join("|"));
  }
  function sentences(text) {
    return text.replace(/\s+/g, " ").trim().replace(/([.!?\u2026]["\u201d)]*) (?=[A-Z0-9"\u201c(])/g, "$1\n").split("\n").filter(function (s) { return /[\p{L}\p{N}]/u.test(s); });
  }

  // ---- best English voice that this browser has
  function browserVoice() {
    var best = null, top = -1;
    speechSynthesis.getVoices().forEach(function (v) {
      if (!/^en/i.test(v.lang)) return;
      var score = (/natural|premium/i.test(v.name) ? 8 : 0) + (/enhanced|siri/i.test(v.name) ? 6 : 0) + (/^google uk english male/i.test(v.name) ? 5 : 0) +
        (/^google/i.test(v.name) ? 3 : 0) + (/daniel|evan|ava|samantha/i.test(v.name) ? 2 : 0) + (v.default ? 1 : 0);
      if (score > top) { top = score; best = v; }
    });
    return best;
  }

  /* o.host: where buttons go. o.id: name for remembering place. o.title: shown on lock screen
     o.tracks: [{ url: function giving address or a promise of it, long: seconds, at: [start of each mark], marks: [element], lines: [{ el, text, rest }] }]
     o.enter(i): called when track i starts. o.startAt(): track that person has opened, or -1 */
  function mount(o) {
    var tracks = o.tracks, audio = null, now = 0, time = 0, line = 0, on = false, speech = false, run = 0, started = false, lit = null, lastKept = 0;
    var rate = parseFloat(keep("listen-speed")) || 1;
    if (SPEEDS.indexOf(rate) === -1) rate = 1;
    tracks.forEach(function (t) { if (!t.long) t.long = Math.max(4, t.lines.reduce(function (n, l) { return n + countWords(l.text) / 2.7 + l.rest; }, 0)); });
    var total = tracks.reduce(function (n, t) { return n + t.long; }, 0);
    var before = function (i) { var n = 0; for (var k = 0; k < i; k++) n += tracks[k].long; return n; };

    // ---- buttons
    function speedMenu() {
      var s = node("select", "ls-speed");
      s.setAttribute("aria-label", "Speed");
      SPEEDS.forEach(function (v) { var x = node("option"); x.value = v; x.textContent = v + "x"; s.appendChild(x); });
      s.value = rate;
      s.addEventListener("change", function () { setRate(parseFloat(s.value)); });
      return s;
    }
    var play = node("button", "ls-play"), clockBox = node("span", "ls-time"), speed = speedMenu(), bar = node("input", "ls-bar");
    play.type = "button"; bar.type = "range"; bar.min = 0; bar.max = 1000; bar.value = 0; bar.hidden = true; bar.setAttribute("aria-label", "Place in recording");
    o.host.textContent = "";
    [play, clockBox, speed, bar].forEach(function (n) { o.host.appendChild(n); });
    var mini = node("div", "ls-mini"), miniPlay = node("button", "ls-play"), miniTime = node("span", "ls-time"), miniSpeed = speedMenu();
    miniPlay.type = "button"; mini.hidden = true;
    [miniPlay, miniTime, miniSpeed].forEach(function (n) { mini.appendChild(n); });
    document.body.appendChild(mini);
    var hostSeen = true;
    var watch = new IntersectionObserver(function (e) { hostSeen = e[e.length - 1].isIntersecting; paint(); }, { rootMargin: "-70px 0px 0px 0px" });
    watch.observe(o.host);

    var drawn = null;
    function paint() {
      var t = before(now) + time;
      if (drawn !== on) {            // buttons change only when they must, otherwise a press can get lost
        drawn = on;
        play.innerHTML = (on ? PAUSE : PLAY) + "<span>" + (on ? "Pause" : "Listen") + "</span>";
        miniPlay.innerHTML = on ? PAUSE : PLAY;
        miniPlay.setAttribute("aria-label", on ? "Pause" : "Listen");
      }
      clockBox.textContent = t > 1 ? clock((total - t) / rate) + " left" : clock(total / rate);
      miniTime.textContent = clock((total - t) / rate);
      bar.hidden = !(started || t > 1);
      if (document.activeElement !== bar || !bar.dataset.held) bar.value = Math.round(1000 * t / total);
      bar.style.setProperty("--done", (100 * t / total) + "%");
      mini.hidden = !(started && !hostSeen);
    }
    function light(el) {
      if (lit === el) return;
      if (lit) lit.classList.remove("ls-now");
      lit = el || null;
      if (lit) lit.classList.add("ls-now");
    }
    function follow() {
      var t = tracks[now], k = -1;
      if (!t.at) return;
      while (k + 1 < t.at.length && t.at[k + 1] <= time + 0.15) k++;
      light(k < 0 ? null : t.marks[k]);
    }
    function remember(force) {
      if (total < 300 || (!force && Date.now() - lastKept < 4000)) return;
      lastKept = Date.now();
      keep("listen-at:" + o.id, now + "," + time.toFixed(1));
    }

    // ---- recorded voice
    function makeAudio() {
      if (audio) return;
      audio = new Audio();
      audio.preload = "auto";
      audio.preservesPitch = true; audio.webkitPreservesPitch = true;
      audio.addEventListener("timeupdate", function () { if (!speech && audio.dataset.track === String(now) && !audio.seeking) { time = audio.currentTime; follow(); remember(); paint(); } });
      audio.addEventListener("ended", function () { if (on && !speech && audio.dataset.track === String(now) && audio.duration > 1 && audio.currentTime > audio.duration - 1) next(); });
      audio.addEventListener("error", function () { if (on && !speech && audio.dataset.track === String(now) && audio.src !== SILENCE) { tracks[now].broken = true; from(now, time); } });
    }
    function address(i) {
      var t = tracks[i];
      if (!t || t.broken || !t.url) return Promise.resolve(null);
      if (!t.got) t.got = Promise.resolve(t.url()).catch(function () { return null; });
      return t.got;
    }
    function from(i, at) {
      var mine = ++run;
      now = i; time = at; on = true; started = true;
      stopSpeech();
      if (o.enter) o.enter(i);
      makeAudio();
      // phones allow sound only when it starts right at tap, so a silent sound starts first
      if (!audio.dataset.track) { audio.dataset.track = "none"; audio.src = SILENCE; audio.play().catch(function () {}); }
      paint();
      address(i).then(function (url) {
        if (mine !== run || !on) return;
        if (!url) return speak(i, at, mine);
        speech = false;
        var go = function () {
          if (mine !== run || !on) return;
          if (Math.abs(audio.currentTime - at) > 0.3) audio.currentTime = at;
          audio.defaultPlaybackRate = rate; audio.playbackRate = rate;
          audio.play().catch(function (e) { if (mine === run && e.name !== "AbortError") { on = false; paint(); } });
        };
        if (audio.dataset.track !== String(i)) {
          audio.pause(); audio.dataset.track = String(i); audio.src = url;
          audio.addEventListener("loadedmetadata", go, { once: true });
          audio.load();
        } else go();
        address(i + 1);
      });
    }

    // ---- voice of browser
    function stopSpeech() { if (window.speechSynthesis) speechSynthesis.cancel(); }
    function speak(i, at, mine) {
      var t = tracks[i];
      if (!window.speechSynthesis) { on = false; o.host.hidden = true; mini.hidden = true; return; }
      speech = true;
      if (audio) audio.pause();
      line = Math.min(t.lines.length - 1, Math.floor(t.lines.length * at / t.long));
      (function say() {
        if (mine !== run || !on) return;
        if (line >= t.lines.length) return next();
        var l = t.lines[line], u = new SpeechSynthesisUtterance(l.text), v = browserVoice();
        if (v) u.voice = v;
        u.lang = v ? v.lang : "en-GB"; u.rate = rate;
        time = t.long * line / t.lines.length;
        light(l.el); remember(); paint();
        u.onend = function () { setTimeout(function () { if (mine === run && on) { line++; say(); } }, 1000 * l.rest / rate); };
        u.onerror = function (e) { if (mine === run && e.error !== "interrupted" && e.error !== "canceled") { on = false; paint(); } };
        speechSynthesis.speak(u);
      })();
    }

    // ---- moving about
    function next() {
      if (now + 1 < tracks.length) return from(now + 1, 0);
      run++; on = false; started = false; now = 0; time = 0;
      if (audio) audio.dataset.track = "end";
      keep("listen-at:" + o.id, null); light(null); paint();
    }
    function pause() { run++; on = false; if (audio) audio.pause(); stopSpeech(); remember(true); paint(); }
    function toggle() {
      if (on) return pause();
      var opened = o.startAt ? o.startAt() : -1;
      if (opened !== -1 && opened !== now) return from(opened, 0);
      from(now, time);
    }
    function setRate(r) {
      rate = r; keep("listen-speed", String(r)); speed.value = r; miniSpeed.value = r;
      if (audio) { audio.defaultPlaybackRate = r; audio.playbackRate = r; }
      if (on && speech) from(now, time);
      paint();
    }
    function jump(share) {
      var t = share * total, i = 0;
      while (i < tracks.length - 1 && t >= tracks[i].long) { t -= tracks[i].long; i++; }
      if (on) from(i, t); else { now = i; time = t; follow(); remember(true); paint(); }
    }
    play.addEventListener("click", toggle);
    miniPlay.addEventListener("click", toggle);
    bar.addEventListener("input", function () { bar.dataset.held = "1"; bar.style.setProperty("--done", bar.value / 10 + "%"); });
    bar.addEventListener("change", function () { delete bar.dataset.held; jump(bar.value / 1000); });
    window.addEventListener("pagehide", function () { if (on) pause(); });
    if ("mediaSession" in navigator && window.MediaMetadata) {
      play.addEventListener("click", function () {
        navigator.mediaSession.metadata = new MediaMetadata({ title: o.title, artist: "Stanley George" });
        navigator.mediaSession.setActionHandler("play", function () { if (!on) toggle(); });
        navigator.mediaSession.setActionHandler("pause", function () { if (on) pause(); });
      });
    }
    // long recording goes on from where it was left
    var left = total >= 300 && (keep("listen-at:" + o.id) || "").split(",");
    if (left && left.length === 2 && tracks[+left[0]] && +left[1] < tracks[+left[0]].long) { now = +left[0]; time = +left[1]; }
    paint();
    return { stop: function () { if (on) pause(); light(null); watch.disconnect(); mini.remove(); }, tracks: tracks };
  }

  // ---- blog posts and thoughts
  function mountPost(host) {
    var body = document.querySelector(".post-body"), head = document.querySelector(".post-head h1");
    if (!body || !head) return;
    var parts = partsOf(body), saved = null;
    try { saved = JSON.parse(host.dataset.voice); } catch (e) { saved = null; }
    var title = head.textContent.trim(), lines = [{ el: head, text: title, rest: 0.9 }];
    parts.forEach(function (p) {
      if (isShown(p)) return;
      var s = sentences(p.textContent), big = /^H/.test(p.tagName);
      s.forEach(function (text, i) { lines.push({ el: p, text: text, rest: i < s.length - 1 ? 0.25 : big ? 0.6 : 0.7 }); });
    });
    var track = { lines: lines };
    var same = saved && saved.key === keyOf(parts) && letters(saved.title) === letters(title) && saved.at.length === parts.length;
    host.dataset.recorded = same ? "yes" : "no";
    if (same) {
      track.url = function () { return saved.src; };
      track.long = saved.long;
      track.at = [0].concat(saved.at);
      track.marks = [head].concat(parts);
    }
    mount({ host: host, id: location.pathname, title: title, tracks: [track] });
  }

  window.Listen = { mount: mount, partsOf: partsOf, keyOf: keyOf, words: countWords };
  var host = document.getElementById("listen");
  if (host) mountPost(host);
})();
