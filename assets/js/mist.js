/* opening screen of home page
   a cloud covers the page, the name shines through it as light.
   the mouse (or a finger) pushes the cloud aside and the page comes out from behind it.
   shown once per visit and again on refresh; skipped when the device asks for less motion.
   the small script in head.html decides whether to show it */
(function () {
  "use strict";
  var root = document.documentElement;

  /* small name in the top bar shows up only after the big one has left the screen */
  var big = document.querySelector(".hero-name");
  if (big && "IntersectionObserver" in window) new IntersectionObserver(function (s) {
    root.classList.toggle("name-in-view", s[0].isIntersecting);
  }, { rootMargin: "-70px 0px 0px 0px" }).observe(big);

  if (!root.classList.contains("mist-on")) return;

  var name = document.querySelector(".hero-name");
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var layer, canvas, gl, half, raf = 0, over = false;

  function finish() {
    if (over) return;
    over = true;
    cancelAnimationFrame(raf);
    root.classList.remove("mist-on", "mist-live", "mist-open");
    if (layer) layer.remove();
    if (gl) { var lose = gl.getExtension("WEBGL_lose_context"); if (lose) lose.loseContext(); }
    removeEventListener("resize", onResize);
    removeEventListener("keydown", onKey);
    clearTimeout(window.__mistGuard);
  }
  function onKey(e) {
    if (/^(Tab|Shift|Control|Alt|Meta)$/.test(e.key)) return;
    if (/^( |Arrow|Page|Home|End)/.test(e.key)) e.preventDefault();      /* open the page, do not scroll it */
    enter();
  }
  function onResize() { if (canvas) size(); }

  if (!name || calm) { finish(); return; }

  /* ---------- screen ---------- */
  var touch = matchMedia("(hover: none)").matches;
  layer = document.createElement("div");
  layer.id = "mist";
  layer.innerHTML =
    '<canvas aria-hidden="true"></canvas>' +
    '<div class="mist-foot"><p>' + (touch ? "Swipe through the cloud" : "Move your mouse through the cloud") + '</p>' +
    '<button type="button">Enter site</button></div>';
  document.body.appendChild(layer);
  canvas = layer.querySelector("canvas");

  gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "high-performance" });
  half = gl && (gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
  if (!gl || !half) {                       /* old browser: a plain soft fade does the job */
    layer.classList.add("mist-plain");
    root.classList.add("mist-live");
    var leave = function () { root.classList.add("mist-open"); layer.classList.add("is-leaving"); setTimeout(finish, 1300); };
    ["pointermove", "pointerdown", "wheel", "keydown"].forEach(function (n) { addEventListener(n, leave, { once: true, passive: true }); });
    setTimeout(leave, 4000);
    return;
  }

  /* ---------- small helpers for the graphics card ---------- */
  var VERT = "#version 300 es\nin vec2 a;out vec2 uv;void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
  var HEAD = "#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 uv;out vec4 o;";
  function program(body) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, HEAD + body]].forEach(function (s) {
      var sh = gl.createShader(s[0]); gl.shaderSource(sh, s[1]); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      gl.attachShader(p, sh);
    });
    gl.bindAttribLocation(p, 0, "a"); gl.linkProgram(p);
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) { var info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
    return { p: p, u: u };
  }
  function target(w, h, filter, wrap) {
    var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    var f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    return { t: t, f: f, w: w, h: h };
  }
  function pair(w, h) {
    var a = target(w, h, gl.LINEAR, gl.CLAMP_TO_EDGE), b = target(w, h, gl.LINEAR, gl.CLAMP_TO_EDGE);
    return { get read() { return a; }, get write() { return b; }, swap: function () { var c = a; a = b; b = c; }, w: w, h: h };
  }
  function use(pr, tex) {
    gl.useProgram(pr.p);
    var i = 0;
    for (var k in tex) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[k]); gl.uniform1i(pr.u[k], i++); }
    return pr.u;
  }
  function draw(to) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null);
    gl.viewport(0, 0, to ? to.w : canvas.width, to ? to.h : canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* ---------- the programs ---------- */
  var P;
  try {
    P = {
      /* tileable cloud noise, painted once: big, medium and fine puffs in r, g, b */
      noise: program(
        "vec2 h2(vec2 p,float s){p=mod(p,s);vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+s*.013);q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}" +
        "float n(vec2 p,float s){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(i,s).x,h2(i+vec2(1,0),s).x,f.x),mix(h2(i+vec2(0,1),s).x,h2(i+vec2(1,1),s).x,f.x),f.y);}" +
        "float fb(vec2 p,float s){float a=.5,v=0.;for(int i=0;i<6;i++){v+=a*n(p*s,s);s*=2.;a*=.5;}return v;}" +
        "float puff(vec2 p,float s){p*=s;vec2 i=floor(p),f=fract(p);float m=1.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),d=g+h2(i+g,s)-f;m=min(m,dot(d,d));}return 1.-sqrt(m);}" +
        "float pf(vec2 p,float s){return puff(p,s)*.58+puff(p,s*2.)*.28+puff(p,s*4.)*.14;}" +
        "void main(){vec2 w=vec2(fb(uv+.21,4.),fb(uv+.71,4.))-.5;" +
        "float a=pf(uv+w*.10,3.),b=pf(uv+w*.08+.37,7.),c=fb(uv+w*.22,5.);" +
        "o=vec4(mix(a,1.,fb(uv,3.)*.55),mix(b,1.,fb(uv+.5,6.)*.4),c,1.);}"),
      push: program(
        "uniform sampler2D v;uniform vec2 a,b,f;uniform float asp,r;" +
        "float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/max(dot(d,d),1e-6),0.,1.));}" +
        "void main(){vec2 p=vec2(uv.x*asp,uv.y);float d=seg(p,a,b)/r;o=texture(v,uv)+vec4(f*exp(-d*d),0.,0.);}"),
      burst: program(
        "uniform sampler2D v;uniform vec2 a;uniform float asp,k;" +
        "void main(){vec2 p=vec2(uv.x*asp,uv.y)-a;float d=length(p);o=texture(v,uv)+vec4(p/(d+.06)*k*exp(-d*d*2.2),0.,0.);}"),
      curl: program(
        "uniform sampler2D v;uniform vec2 px;" +
        "void main(){float l=texture(v,uv-vec2(px.x,0)).y,r=texture(v,uv+vec2(px.x,0)).y,b=texture(v,uv-vec2(0,px.y)).x,t=texture(v,uv+vec2(0,px.y)).x;o=vec4(.5*(r-l-t+b),0,0,1);}"),
      swirl: program(
        "uniform sampler2D v,c;uniform vec2 px;uniform float k,dt;" +
        "void main(){float l=texture(c,uv-vec2(px.x,0)).x,r=texture(c,uv+vec2(px.x,0)).x,b=texture(c,uv-vec2(0,px.y)).x,t=texture(c,uv+vec2(0,px.y)).x,m=texture(c,uv).x;" +
        "vec2 f=.5*vec2(abs(t)-abs(b),abs(r)-abs(l));f/=length(f)+1e-4;f*=k*m;f.y*=-1.;o=vec4(clamp(texture(v,uv).xy+f*dt,-6.,6.),0,1);}"),
      div: program(
        "uniform sampler2D v;uniform vec2 px;" +
        "void main(){vec2 c=texture(v,uv).xy;float l=texture(v,uv-vec2(px.x,0)).x,r=texture(v,uv+vec2(px.x,0)).x,b=texture(v,uv-vec2(0,px.y)).y,t=texture(v,uv+vec2(0,px.y)).y;" +
        "if(uv.x<px.x)l=-c.x;if(uv.x>1.-px.x)r=-c.x;if(uv.y<px.y)b=-c.y;if(uv.y>1.-px.y)t=-c.y;o=vec4(.5*(r-l+t-b),0,0,1);}"),
      press: program(
        "uniform sampler2D q,d;uniform vec2 px;" +
        "void main(){o=vec4((texture(q,uv-vec2(px.x,0)).x+texture(q,uv+vec2(px.x,0)).x+texture(q,uv-vec2(0,px.y)).x+texture(q,uv+vec2(0,px.y)).x-texture(d,uv).x)*.25,0,0,1);}"),
      free: program(
        "uniform sampler2D v,q;uniform vec2 px;" +
        "void main(){vec2 g=vec2(texture(q,uv+vec2(px.x,0)).x-texture(q,uv-vec2(px.x,0)).x,texture(q,uv+vec2(0,px.y)).x-texture(q,uv-vec2(0,px.y)).x);o=vec4(texture(v,uv).xy-.5*g,0,1);}"),
      flow: program(
        "uniform sampler2D v;uniform float asp,dt,slow;" +
        "void main(){vec2 u=texture(v,uv).xy;o=vec4(texture(v,uv-dt*u/vec2(asp,1.)).xy/(1.+slow*dt),0,1);}"),
      /* xy: how far the cloud has been carried from its place, z: how much of it has been wiped away */
      carry: program(
        "uniform sampler2D v,s;uniform vec2 a,b,px;uniform float asp,dt,r,k,back,heal;" +
        "float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/max(dot(d,d),1e-6),0.,1.));}" +
        "void main(){vec2 u=texture(v,uv).xy;vec2 m=uv-dt*u/vec2(asp,1.);vec3 c=texture(s,m).xyz;" +
        /* smoke spreads: every step takes a little from its neighbours */
        "vec3 g=(texture(s,m+px*vec2(2,0)).xyz+texture(s,m-px*vec2(2,0)).xyz+texture(s,m+px*vec2(0,2)).xyz+texture(s,m-px*vec2(0,2)).xyz)*.25;" +
        "vec2 l=uv-dt*u*.22/vec2(asp,1.);" +
        "c=mix(c,g,vec3(.6,.6,0.));c.z=texture(s,l).z*.5+(texture(s,l+px*vec2(2,0)).z+texture(s,l-px*vec2(2,0)).z+texture(s,l+px*vec2(0,2)).z+texture(s,l-px*vec2(0,2)).z)*.125;" +
        "c.xy+=u*dt;c.xy/=1.+(back+length(c.xy)*5.5)*dt;" +
        "vec2 p=vec2(uv.x*asp,uv.y);float d=seg(p,a,b)/r;c.z=min(1.1,c.z/(1.+heal*dt)+k*exp(-d*d));o=vec4(c,1.);}"),
      show: program(
        "uniform sampler2D s,n,x;uniform vec2 at;uniform float asp,t,go,far,ready;" +
        "float cloud(vec2 p,out float fine){" +
        "vec2 w=vec2(texture(n,p*.11+vec2(t*.0030,.2)).z,texture(n,p*.11+vec2(.6,-t*.0026)).z)-.47;" +
        "float big=texture(n,p*.150+w*.26+vec2(t*.0046,-t*.0012)).x;" +
        "float mid=texture(n,p*.31+w*.40+vec2(t*.0085,t*.0020)).y;" +
        "fine=texture(n,p*.62+w*.75+vec2(t*.0150,t*.0058)).z;" +
        "return clamp((big*.56+mid*.27+fine*.34-.50)*2.05,0.,1.);}" +
        "void main(){vec3 c=texture(s,uv).xyz;vec2 p=vec2(uv.x*asp,uv.y);float dist=length(p-at);" +
        "vec2 q=p-c.xy;vec2 z=at+(q-at)*(1.-.34*go);" +
        "float f,f2,f3;float d=cloud(z,f);float e=cloud(z+vec2(.035,.060),f2),e2=cloud(z+vec2(.10,.17),f3);" +
        /* wiped part, plus the opening that runs outwards from the pointer */
        "float open=smoothstep(0.,1.,(go*(far+1.)-dist)/1.);" +
        "float wipe=max(c.z,open*1.05)+smoothstep(.12,.85,go)*.75;" +
        "float wisp=texture(n,p*.46+(vec2(f,f3)-.47)*.30+c.xy*-.35+vec2(t*.016,t*.006)).z*.62+texture(n,p*1.05-c.xy*.5+vec2(t*.02,-t*.008)).z*.38;" +
        "float hole=wipe*2.05-clamp(d*.36+(wisp-.25)*2.3,0.,1.45);" +
        "float cover=(1.-smoothstep(0.,.92,hole))*(1.-smoothstep(.45,1.,go));" +
        /* light comes from upper right, the page behind lights every thin edge */
        "float shade=exp(-(e*.95+e2*.75));float edge=clamp((d-e)*1.9,-.5,1.);" +
        "float beam=exp(-dot((p-vec2(asp*.62,.80))*vec2(.85,1.25),(p-vec2(asp*.62,.80))*vec2(.85,1.25))*1.5);" +
        "float tone=clamp(shade*.80+edge*.34+beam*.24-.10+(f-.47)*.22,0.,1.);" +
        "vec3 deep=vec3(.240,.282,.328),mid=vec3(.405,.458,.510),soft=vec3(.655,.702,.742),high=vec3(.930,.943,.952);" +
        "vec3 col=mix(deep,mid,smoothstep(0.,.34,tone));col=mix(col,soft,smoothstep(.28,.68,tone));col=mix(col,high,smoothstep(.62,1.,tone));" +
        "float rim=smoothstep(-.5,.5,hole)*smoothstep(0.,.4,wipe);col=mix(col,vec3(1.),rim*.80);" +
        /* the name: sharp while the cloud is still, turning to smoke where it is carried away */
        "vec2 sway=(vec2(texture(n,p*.32+t*.011).x,texture(n,p*.32-t*.009+.5).y)-.45)*.011;vec2 tuv=vec2((q.x+sway.x)/asp,q.y+sway.y);float torn=length(c.xy);" +
        "float word=textureLod(x,tuv,min(6.,torn*34.)).r;float halo=textureLod(x,tuv,5.2).r*.55+textureLod(x,tuv,6.6).r*.75;" +
        "float veil=smoothstep(.92,.34,d*.75+f*.32);float glow=ready*(1.-smoothstep(.02,.24,torn));" +
        "col=mix(col,vec3(1.),clamp(halo*.42*glow,0.,.6));" +
        "col=mix(col,vec3(1.),clamp(word*glow*mix(.55,1.,veil),0.,1.));" +
        "col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;" +
        "o=vec4(col*cover,cover);}")
    };
  } catch (err) { finish(); return; }

  var tri = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, tri);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.disable(gl.BLEND);

  var noise = target(512, 512, gl.LINEAR, gl.REPEAT);
  gl.useProgram(P.noise.p); draw(noise);

  var word = gl.createTexture(), W = 1, H = 1, asp = 1, light = 1, vel, prs, dvg, crl, cry;

  /* write the name exactly where the page has it, so light turns into the real title */
  function paintName() {
    var k = Math.min(2, 2048 / W), c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = Math.round(W * k); c.height = Math.round(H * k);
    g.fillStyle = "#000"; g.fillRect(0, 0, c.width, c.height);
    g.scale(k, k); g.fillStyle = "#fff"; g.textBaseline = "alphabetic";
    var css = getComputedStyle(name);
    g.font = css.fontStyle + " " + css.fontWeight + " " + css.fontSize + " " + css.fontFamily;
    var up = g.measureText("S").fontBoundingBoxAscent, range = document.createRange();
    var walk = document.createTreeWalker(name, NodeFilter.SHOW_TEXT), node;
    while ((node = walk.nextNode())) {
      for (var i = 0; i < node.length; i++) {
        if (/\s/.test(node.data[i])) continue;
        range.setStart(node, i); range.setEnd(node, i + 1);
        var r = range.getBoundingClientRect();
        if (r.width) g.fillText(node.data[i], r.left, r.top + up);
      }
    }
    gl.bindTexture(gl.TEXTURE_2D, word);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  function sharpness() {
    var d = Math.min(devicePixelRatio || 1, W > 1700 ? 1 : 1.5) * light;
    canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
  }
  function size() {
    W = innerWidth; H = innerHeight; asp = W / H;
    sharpness();
    var sh = 120, sw = Math.max(48, Math.round(sh * asp)), ch = 240, cw = Math.max(96, Math.round(ch * asp));
    vel = pair(sw, sh); prs = pair(sw, sh); dvg = target(sw, sh, gl.LINEAR, gl.CLAMP_TO_EDGE); crl = target(sw, sh, gl.LINEAR, gl.CLAMP_TO_EDGE);
    cry = pair(cw, ch);
    paintName();
  }

  /* ---------- pointer ---------- */
  var at = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, on: false }, path = 0, began = performance.now(), firstMove = 0, opened = 0;
  function where(e) { return { x: e.clientX / H, y: 1 - e.clientY / H }; }
  layer.addEventListener("pointermove", function (e) {
    var p = where(e);
    if (!at.on) { at.x = at.px = p.x; at.y = at.py = p.y; at.on = true; return; }
    path += Math.hypot(p.x - at.x, p.y - at.y);
    if (!firstMove && path > 0.05) { firstMove = performance.now(); layer.classList.add("is-touched"); }
    at.x = p.x; at.y = p.y;
  }, { passive: true });
  layer.addEventListener("pointerdown", function (e) { var p = where(e); if (e.pointerType !== "mouse") { at.x = at.px = p.x; at.y = at.py = p.y; at.on = true; } });
  layer.addEventListener("click", function (e) { if (e.detail) { var p = where(e); at.x = p.x; at.y = p.y; at.on = true; } enter(); });
  layer.addEventListener("wheel", function (e) { e.preventDefault(); enter(); }, { passive: false });
  layer.addEventListener("touchmove", function (e) { e.preventDefault(); }, { passive: false });
  addEventListener("keydown", onKey);
  addEventListener("resize", onResize);

  function enter() {
    if (opened || over) return;
    opened = performance.now();
    if (!at.on) { at.x = at.px = asp / 2; at.y = at.py = 0.55; }
    at.sx = at.x; at.sy = at.y;
    try { sessionStorage.setItem("mist-seen", "1"); } catch (err) {}
    root.classList.add("mist-open"); layer.classList.add("is-leaving");
    var u = use(P.burst, { v: vel.read.t }); gl.uniform2f(u.a, at.x, at.y); gl.uniform1f(u.asp, asp); gl.uniform1f(u.k, 0.45); draw(vel.write); vel.swap();
  }

  /* ---------- every frame ---------- */
  var last = performance.now(), LONG = 2900, frames = 0;
  function frame(now) {
    /* slow computer: draw the cloud with fewer dots so it still moves smoothly */
    if (++frames === 30 && now - began > 1150 && light === 1) { light = 0.55; sharpness(); }
    var dt = Math.min(0.033, Math.max(0.004, (now - last) / 1000)); last = now;
    var px = [1 / vel.w, 1 / vel.h], u, i;
    var mx = at.x - at.px, my = at.y - at.py, step = Math.hypot(mx, my), pace = step / dt;

    if (step > 0.0004) {
      var cap = Math.min(1, 2.6 / Math.max(pace, 0.001));
      u = use(P.push, { v: vel.read.t });
      gl.uniform2f(u.a, at.px, at.py); gl.uniform2f(u.b, at.x, at.y); gl.uniform2f(u.f, mx / dt * cap * (opened ? 0.08 : 0.26), my / dt * cap * (opened ? 0.08 : 0.26));
      gl.uniform1f(u.asp, asp); gl.uniform1f(u.r, 0.1); draw(vel.write); vel.swap();
    }
    u = use(P.curl, { v: vel.read.t }); gl.uniform2f(u.px, px[0], px[1]); draw(crl);
    u = use(P.swirl, { v: vel.read.t, c: crl.t }); gl.uniform2f(u.px, px[0], px[1]); gl.uniform1f(u.k, 9); gl.uniform1f(u.dt, dt); draw(vel.write); vel.swap();
    u = use(P.div, { v: vel.read.t }); gl.uniform2f(u.px, px[0], px[1]); draw(dvg);
    for (i = 0; i < 14; i++) { u = use(P.press, { q: prs.read.t, d: dvg.t }); gl.uniform2f(u.px, px[0], px[1]); draw(prs.write); prs.swap(); }
    if (!opened || now - opened > 260) { u = use(P.free, { v: vel.read.t, q: prs.read.t }); gl.uniform2f(u.px, px[0], px[1]); draw(vel.write); vel.swap(); }
    u = use(P.flow, { v: vel.read.t }); gl.uniform1f(u.asp, asp); gl.uniform1f(u.dt, dt); gl.uniform1f(u.slow, 1.15); draw(vel.write); vel.swap();

    u = use(P.carry, { v: vel.read.t, s: cry.read.t });
    gl.uniform2f(u.a, at.px, at.py); gl.uniform2f(u.b, at.x, at.y); gl.uniform1f(u.asp, asp); gl.uniform1f(u.dt, dt);
    gl.uniform2f(u.px, 1 / cry.w, 1 / cry.h); gl.uniform1f(u.r, 0.14); gl.uniform1f(u.k, step > 0.0004 ? Math.min(0.2, pace * 0.13) : 0);
    gl.uniform1f(u.back, opened ? 0 : 0.34); gl.uniform1f(u.heal, opened ? 0 : 0.2); draw(cry.write); cry.swap();
    at.px = at.x; at.py = at.y;

    var g = opened ? Math.min(1, (now - opened) / LONG) : 0;
    var go = 0.5 * g * g * (3 - 2 * g) + 0.5 * (1 - Math.pow(1 - g, 1.6));
    var ax = opened ? at.sx : at.x, ay = opened ? at.sy : at.y;
    u = use(P.show, { s: cry.read.t, n: noise.t, x: word });
    gl.uniform2f(u.at, ax, ay); gl.uniform1f(u.asp, asp); gl.uniform1f(u.t, (now - began) / 1000 + 40); gl.uniform1f(u.go, go);
    gl.uniform1f(u.far, Math.hypot(Math.max(ax, asp - ax), Math.max(ay, 1 - ay)));
    gl.uniform1f(u.ready, Math.min(1, Math.max(0, (now - began - 250) / 1500)));
    draw(null);
    if (!root.classList.contains("mist-live")) root.classList.add("mist-live");

    /* a little stirring opens the page; nobody is ever stuck here */
    if (!opened && ((firstMove && path > 2.1 && now - firstMove > 1300) || (firstMove && now - firstMove > 6000) || now - began > 11000)) enter();
    if (g >= 1) { finish(); return; }
    raf = requestAnimationFrame(frame);
  }

  function start() { if (over) return; size(); began = last = performance.now(); raf = requestAnimationFrame(frame); }
  layer.querySelector("button").addEventListener("click", function (e) { e.stopPropagation(); enter(); });
  canvas.addEventListener("webglcontextlost", finish);
  if (document.fonts && document.fonts.load) {
    var css = getComputedStyle(name), wait = new Promise(function (ok) { setTimeout(ok, 1500); });
    Promise.race([document.fonts.load(css.fontWeight + " 40px " + css.fontFamily, "Stanley George").then(function () { return document.fonts.ready; }), wait]).then(start, start);
  } else start();
  /* font came late: write the name again in the right letters */
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", function () { if (vel && !over && !opened) paintName(); });
})();
