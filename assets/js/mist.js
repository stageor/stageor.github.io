/* opening screen of home page
   view from a plane window: the wing glides forward, a sea of clouds drifts slowly behind.
   the clouds are real 3d shapes, worked out live by the graphics card, no photo or video is loaded.
   the mouse (or a finger) pushes the clouds aside and the page comes out from behind them.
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

  if (calm) { finish(); return; }

  /* ---------- screen ---------- */
  var touch = matchMedia("(hover: none)").matches;
  layer = document.createElement("div");
  layer.id = "mist";
  layer.innerHTML =
    '<canvas aria-hidden="true"></canvas>' +
    '<div class="mist-foot"><p>' + (touch ? "Swipe through the clouds" : "Move your mouse over the clouds") + '</p>' +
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

  /* ---------- how it feels: change these numbers ---------- */
  var SPEED = 0.05,        /* how fast the clouds drift by, bigger is faster */
      OPENING = 6500;      /* how long the clouds take to clear, in thousandths of a second */
  var LOOK = "const float FO=1.12,HZ=.755;";       /* width of the view, height of the horizon */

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
      /* small round lumps in 3d, painted once, slice by slice: r big lumps, g fine lumps */
      lumps: program(
        "uniform float z;" +
        "vec3 h3(vec3 p,float s){p=mod(p,s);vec3 q=fract(p*vec3(.1031,.1030,.0973)+s*.017);q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yxx)*q.zyx);}" +
        "float ball(vec3 p,float s){p*=s;vec3 i=floor(p),f=fract(p);float m=1.;for(int c=-1;c<=1;c++)for(int b=-1;b<=1;b++)for(int a=-1;a<=1;a++){vec3 g=vec3(a,b,c),d=g+h3(i+g,s)-f;m=min(m,dot(d,d));}return 1.-m;}" +
        "void main(){vec3 p=vec3(uv,z);" +
        "o=vec4(ball(p,4.)*.60+ball(p+.3,8.)*.28+ball(p+.6,16.)*.12,ball(p+.1,7.)*.55+ball(p+.4,14.)*.30+ball(p+.8,24.)*.15,0.,1.);}"),
      /* how high the clouds stand at every place, seen from above: heaps of balls */
      heaps: program(
        "vec3 h2(vec2 p,float s){p=mod(p,s);vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+s*.013);q+=dot(q,q.yzx+33.33);return fract((q.xxy+q.yzz)*q.zyx);}" +
        "float heap(vec2 p,float s,float lo,float hi){p*=s;vec2 i=floor(p),f=fract(p);float m=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=vec2(x,y);vec3 k=h2(i+g,s);vec2 d=g+k.xy-f;float r=mix(lo,hi,k.z);m=max(m,sqrt(max(0.,r*r-dot(d,d)))*(.45+.55*k.z)/hi);}return m;}" +
        "void main(){float a=heap(uv,7.,.55,1.25),b=heap(uv+.37,15.,.45,1.1),c=heap(uv+.71,31.,.4,1.);o=vec4(max(a,b*.62+a*.22)+c*.13,0.,0.,1.);}"),
      /* the view: sky, sun and clouds. rgb is colour, a is how far away the cloud is */
      sky: program(LOOK +
        "uniform sampler2D was,h;uniform highp sampler3D l;uniform float asp,mixin,seed;uniform vec2 cam,went;" +
        "float body(vec3 p,float t){vec2 q=p.xz+cam;float far=log2(max(t*.22,1.));" +
        "float a=textureLod(h,q*.074,far).x,b=textureLod(h,q*.0231+.31,far).x;" +
        "vec3 w=vec3(q.x,p.y,q.y);" +
        "return -2.95+2.15*a*(.58+.62*b)-p.y+(textureLod(l,w*.36,far).x-.62)*1.25+(textureLod(l,w*1.05,far).y-.6)*.32;}" +
        "void main(){vec2 s=(uv-vec2(.5,HZ))*vec2(asp,1.)*FO;vec3 rd=normalize(vec3(s,1.));" +
        "vec3 sun=normalize(vec3(-.66,.50,.56));" +
        /* sky */
        "float up=max(s.y,0.);vec3 haze=vec3(.900,.905,.910);" +
        "vec3 col=mix(haze,vec3(.545,.735,.865),smoothstep(.0,.13,up));col=mix(col,vec3(.105,.330,.560),smoothstep(.06,.34,up));" +
        "vec2 sp=(uv-vec2(.17,.965))*vec2(asp,1.);float sd=length(sp),an=atan(sp.y,sp.x);" +
        "float ray=pow(abs(cos(an*4.+.4)),26.)*.55+pow(abs(cos(an*7.+1.1)),40.)*.35;" +
        "float glow=exp(-sd*4.2)*.34+exp(-sd*sd*900.)*1.2+ray*exp(-sd*15.)*.75;" +
        "col+=vec3(1.,.965,.90)*glow;" +
        /* clouds: walk along the ray, big steps through clear air, small ones inside */
        "float T=60.,seen=1.,dep=0.;vec3 sum=vec3(0.);" +
        "if(rd.y<-.012){float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+seed);" +
        "float t=max(.6,-.55/rd.y);t+=j*(.05+t*.018);" +
        "for(int i=0;i<96;i++){vec3 p=rd*t;if(p.y<-3.6||t>46.||seen<.02)break;float d=body(p,t);" +
        "float st=.026+t*.011;" +
        "if(d>0.){float den=min(d*11.,1.);" +
        "float sh=0.,k=.07+t*.006;for(int n=0;n<4;n++){sh+=clamp(body(p+sun*k,t)*5.,0.,1.)*k;k*=2.05;}" +
        "float lit=exp(-sh*4.6)*.80+exp(-sh*1.0)*.20;" +
        "float high=smoothstep(-2.7,-1.05,p.y);" +
        "" +
        "vec3 c=vec3(.650,.540,.410)*lit+mix(vec3(.120,.215,.350),vec3(.325,.440,.580),high);" +
        "float a=1.-exp(-den*st*20.);" +
        "c=mix(c,haze,1.-exp(-max(t-3.,0.)*.075));" +
        "sum+=seen*a*c;dep+=seen*a*t;seen*=1.-a;t+=st;}" +
        "else t+=max(st,min(-d*.62,.10+t*.12));}" +
        "float got=1.-seen;T=got>.02?dep/got:46.;" +
        "vec3 floorc=mix(vec3(.40,.50,.61),haze,1.-exp(-t*.075));" +
        "col=sum+seen*mix(floorc,haze,smoothstep(30.,46.,t));" +
        "col=mix(col,haze+vec3(1.,.965,.9)*glow*.5,smoothstep(-.075,-.012,rd.y));" +
        "col+=vec3(1.,.95,.86)*exp(-sd*2.2)*.07;}" +
        /* blend with the last picture, moved to where this piece of cloud was then */
        "vec3 b=rd*T+vec3(went.x,0.,went.y);vec2 pu=b.xy/max(b.z,.01)/(vec2(asp,1.)*FO)+vec2(.5,HZ);" +
        "float m=mixin;if(pu.x<0.||pu.x>1.||pu.y<0.||pu.y>1.)m=1.;" +
        "vec3 old=texture(was,pu).rgb;vec3 gap=abs(old-col);m=max(m,min(.22,max(gap.r,max(gap.g,gap.b))*.3));" +
        "o=vec4(mix(old,col,m),T);}"),
      show: program(LOOK +
        "uniform sampler2D s,n,sky,wing;uniform vec2 at,fly;uniform float asp,t,go,far;" +
        "void main(){vec3 c=texture(s,uv).xyz;vec2 p=vec2(uv.x*asp,uv.y);float dist=length(p-at);" +
        "vec2 q=p-c.xy*.20;vec2 z=at+(q-at)*(1.-.20*go);vec2 su=clamp(z/vec2(asp,1.),.001,.999);" +
        "vec3 col=texture(sky,su).rgb;" +
        "float puff=dot(col,vec3(.3,.5,.2));" +
        /* wiped part, plus the opening that runs outwards from the pointer */
        "float open=smoothstep(0.,1.,(go*(far+1.)-dist)/1.);" +
        "float wipe=max(c.z,open*1.05)+smoothstep(.12,.85,go)*.75;" +
        "vec2 bend=(texture(n,p*.21+vec2(t*.004,.3)).xz-.47)*.30;" +
        "float wisp=texture(n,p*.46+bend+c.xy*-.35+vec2(t*.010,t*.004)).z*.62+texture(n,p*1.05-c.xy*.5+vec2(t*.012,-t*.005)).z*.38;" +
        "float hole=wipe*2.05-clamp(puff*.34+(wisp-.25)*2.3,0.,1.45);" +
        "float cover=(1.-smoothstep(0.,.92,hole))*(1.-smoothstep(.45,1.,go));" +
        "float rim=smoothstep(-.5,.5,hole)*smoothstep(0.,.4,wipe);col=mix(col,vec3(.975,.982,.99),rim*.80);" +
        "vec4 a=vec4(col*cover,cover);" +
        /* the wing is solid: the mouse does not touch it, it flies on when the page opens */
        "vec4 w=texture(wing,uv-fly)*(1.-smoothstep(.30,.75,go));" +
        "a=w+a*(1.-w.a);" +
        "a.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.*a.a;" +
        "o=a;}")
    };
  } catch (err) { finish(); return; }

  var tri = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, tri);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.disable(gl.BLEND);

  var noise = target(512, 512, gl.LINEAR, gl.REPEAT);
  gl.useProgram(P.noise.p); draw(noise);

  var heaps = target(1024, 1024, gl.LINEAR, gl.REPEAT);
  gl.useProgram(P.heaps.p); draw(heaps);
  gl.bindTexture(gl.TEXTURE_2D, heaps.t); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

  var lumps = gl.createTexture(), LN = 80;
  gl.bindTexture(gl.TEXTURE_3D, lumps);
  gl.texStorage3D(gl.TEXTURE_3D, 4, gl.RGBA8, LN, LN, LN);
  gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  (function () {
    var f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, LN, LN); gl.useProgram(P.lumps.p);
    for (var i = 0; i < LN; i++) {
      gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, lumps, 0, i);
      gl.uniform1f(P.lumps.u.z, (i + 0.5) / LN); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    gl.deleteFramebuffer(f);
    gl.bindTexture(gl.TEXTURE_3D, lumps); gl.generateMipmap(gl.TEXTURE_3D);
  })();

  var wing = gl.createTexture(), view, viewAge = 0, W = 1, H = 1, asp = 1, light = 1, vel, prs, dvg, crl, cry;

  /* the wing, drawn by hand: numbers are places on an 800 by 520 sheet, right edge and top fixed */
  function paintWing() {
    var k = Math.min(devicePixelRatio || 1, 2, 2600 / W), c = document.createElement("canvas"), g = c.getContext("2d");
    c.width = Math.round(W * k); c.height = Math.round(H * k); g.scale(k, k);
    var z = Math.max(W / 800 * (W > H ? 1 : 1.75), W > H ? H / 620 : 0), top = H * (1 - 0.755) - 126 * z;
    g.translate(W + W * 0.03, top); g.scale(z, z); g.translate(-800, 0);
    function shape(list, fill) {
      g.beginPath(); g.moveTo(list[0][0], list[0][1]);
      for (var i = 1; i < list.length; i++) {
        var q = list[i];
        if (q.length === 2) g.lineTo(q[0], q[1]); else if (q.length === 4) g.quadraticCurveTo(q[0], q[1], q[2], q[3]); else g.bezierCurveTo(q[0], q[1], q[2], q[3], q[4], q[5]);
      }
      g.closePath(); g.fillStyle = fill; g.fill();
    }
    function shade(x1, y1, x2, y2, stops) { var f = g.createLinearGradient(x1, y1, x2, y2); stops.forEach(function (s) { f.addColorStop(s[0], s[1]); }); return f; }
    function seam(x1, y1, x2, y2, col, w) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = col; g.lineWidth = w; g.stroke(); }

    /* long pods under the wing that hold the flaps */
    function pod(x, y, l, h) {
      shape([[x, y], [x + l * .10, y - h * .62, x + l * .36, y - h * .80], [x + l, y - h * 1.02], [x + l, y - h * .10], [x + l * .72, y + h * .34, x + l * .5, y + h * .36], [x + l * .22, y + h * .36, x, y]],
        shade(0, y - h, 0, y + h * .42, [[0, "#7f91a3"], [.34, "#66798d"], [.72, "#47586b"], [1, "#35445a"]]));
      g.beginPath(); g.moveTo(x + 2, y - .6); g.quadraticCurveTo(x + l * .12, y - h * .60, x + l * .40, y - h * .78); g.strokeStyle = "rgba(222,232,240,.55)"; g.lineWidth = .8; g.stroke();
    }
    pod(589, 169, 120, 20);
    pod(690, 206, 150, 25);

    /* upturned tip */
    shape([[472, 98.5], [457, 95, 447, 86.5], [441, 82, 435.4, 80.2], [437.5, 87, 443, 93.5], [446.5, 97.8, 445, 100.5], [441, 104.5, 433, 108.2], [444, 107.6, 451, 103.6], [460, 100.8, 474, 102.4]],
      shade(436, 80, 462, 106, [[0, "#6f8193"], [.45, "#8ea0b0"], [1, "#5d7084"]]));

    /* wing: upper face, then the back edge */
    shape([[462, 97], [520, 103.5], [640, 117.5], [840, 141], [840, 206], [742, 178], [650, 151], [560, 125], [500, 108.5], [466, 101.5]],
      shade(640, 112, 622, 152, [[0, "#c9d5df"], [.10, "#a9b9c7"], [.45, "#8c9eb0"], [.80, "#73869a"], [1, "#5f7286"]]));
    /* light falls off towards the plane body */
    shape([[462, 97], [520, 103.5], [640, 117.5], [840, 141], [840, 206], [742, 178], [650, 151], [560, 125], [500, 108.5], [466, 101.5]],
      shade(470, 0, 830, 0, [[0, "rgba(236,243,248,.30)"], [.35, "rgba(200,214,226,.10)"], [1, "rgba(40,58,80,.34)"]]));
    /* flaps, a shade darker, along the back */
    shape([[548, 117.2], [650, 140.5], [742, 164], [840, 190], [840, 206], [742, 178], [650, 151], [560, 125]],
      shade(548, 0, 760, 0, [[0, "rgba(48,65,86,0)"], [.5, "rgba(48,65,86,.34)"], [1, "rgba(42,58,79,.48)"]]));
    seam(548, 117.2, 840, 190, "rgba(38,54,74,.38)", .7);
    seam(549, 118.2, 840, 191.2, "rgba(226,235,242,.26)", .6);
    /* front strip and panel joints */
    seam(505, 104.2, 840, 146.8, "rgba(46,63,84,.30)", .55);
    [[540, 106.4, 531, 114.6], [588, 112.0, 578, 124.2], [640, 118.2, 629, 135.8], [697, 125.0, 686, 149.6], [762, 132.8, 752, 166.8]].forEach(function (q) {
      seam(q[0], q[1], q[2], q[3], "rgba(44,61,82,.26)", .5); seam(q[0] + .7, q[1], q[2] + .7, q[3], "rgba(232,240,246,.16)", .4);
    });
    [[612, 142.4, 618, 133.2], [706, 169.6, 714, 156.6], [782, 191.4, 791, 176.8]].forEach(function (q) { seam(q[0], q[1], q[2], q[3], "rgba(30,44,63,.50)", .7); });
    /* sun on the front edge, dark line under the back edge */
    g.beginPath(); g.moveTo(462, 97); g.lineTo(520, 103.5); g.lineTo(640, 117.5); g.lineTo(840, 141); g.strokeStyle = "rgba(255,255,255,.80)"; g.lineWidth = .9; g.stroke();
    g.beginPath(); g.moveTo(500, 108.6); g.lineTo(560, 125); g.lineTo(650, 151); g.lineTo(742, 178); g.lineTo(840, 206); g.strokeStyle = "rgba(34,48,68,.65)"; g.lineWidth = .9; g.stroke();

    gl.bindTexture(gl.TEXTURE_2D, wing);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  /* the clouds are worked out on a smaller sheet, how small depends on the computer */
  function skySize() {
    var dots = 620000 * light, h = Math.round(Math.min(H * 1.25, Math.sqrt(dots / asp))), w = Math.round(h * asp);
    if (view) [view.read, view.write].forEach(function (v) { gl.deleteTexture(v.t); gl.deleteFramebuffer(v.f); });
    view = pair(w, h); viewAge = 0;
  }
  function sharpness() {
    var d = Math.min(devicePixelRatio || 1, W > 1700 ? 1 : 1.5);
    canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
  }
  function size() {
    W = innerWidth; H = innerHeight; asp = W / H;
    sharpness();
    var sh = 120, sw = Math.max(48, Math.round(sh * asp)), ch = 240, cw = Math.max(96, Math.round(ch * asp));
    vel = pair(sw, sh); prs = pair(sw, sh); dvg = target(sw, sh, gl.LINEAR, gl.CLAMP_TO_EDGE); crl = target(sw, sh, gl.LINEAR, gl.CLAMP_TO_EDGE);
    cry = pair(cw, ch);
    skySize(); paintWing();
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
  var last = performance.now(), LONG = OPENING, frames = 0, slow = 0, cam = [0, 0];
  function frame(now) {
    /* slow computer: draw the cloud with fewer dots so it still moves smoothly */
    frames++;
    if (frames > 8) slow = slow * 0.92 + (now - last) * 0.08;
    if (frames > 40 && slow > 24 && light > 0.2) { light *= 0.6; skySize(); frames = 0; slow = 0; }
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

    /* the plane moves on: a little forward and to the right, a touch quicker while the page opens */
    var move = dt * SPEED * (1 + 2.5 * g), went = [move * 0.50, move * 0.87];
    cam[0] += went[0]; cam[1] += went[1];
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_3D, lumps);
    u = use(P.sky, { was: view.read.t, h: heaps.t });
    gl.uniform1i(u.l, 2); gl.uniform1f(u.asp, asp); gl.uniform1f(u.mixin, Math.max(0.09, 1 / ++viewAge)); gl.uniform1f(u.seed, (viewAge * 0.618034) % 1);
    gl.uniform2f(u.cam, cam[0], cam[1]); gl.uniform2f(u.went, went[0], went[1]); draw(view.write); view.swap();

    /* wing: creeps forward and breathes with the air, then flies out ahead */
    var age = (now - began) / 1000, away = g * g * (3 - 2 * g);
    var fx = -0.030 * Math.exp(-age / 26) + 0.0022 * Math.sin(age * 0.21) + away * 0.34, fy = -0.012 * Math.exp(-age / 26) + 0.0034 * Math.sin(age * 0.29 + 1) + away * 0.10;

    u = use(P.show, { s: cry.read.t, n: noise.t, sky: view.read.t, wing: wing });
    gl.uniform2f(u.fly, fx, fy);
    gl.uniform2f(u.at, ax, ay); gl.uniform1f(u.asp, asp); gl.uniform1f(u.t, (now - began) / 1000 + 40); gl.uniform1f(u.go, go);
    gl.uniform1f(u.far, Math.hypot(Math.max(ax, asp - ax), Math.max(ay, 1 - ay)));
    draw(null);
    if (!root.classList.contains("mist-live")) root.classList.add("mist-live");

    /* a little stirring opens the page; nobody is ever stuck here */
    if (!opened && ((firstMove && path > 3 && now - firstMove > 2600) || (firstMove && now - firstMove > 9000))) enter();
    if (g >= 1) { finish(); return; }
    raf = requestAnimationFrame(frame);
  }

  function start() { if (over) return; size(); began = last = performance.now(); raf = requestAnimationFrame(frame); }
  layer.querySelector("button").addEventListener("click", function (e) { e.stopPropagation(); enter(); });
  canvas.addEventListener("webglcontextlost", finish);
  start();
})();
