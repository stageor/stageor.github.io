/* charts for the Future of Jobs 2027 post. Plain JavaScript, no library.
   every chart is drawn to the real width of the page, so its text stays the same size on a phone */
(function () {
  "use strict";
  var DATA = {"tech":[{"g":"Protect","rows":[["Security management specialists",44.3,0.1,44],["Information security analysts",34.7,1.2,34]]},{"g":"Automate","rows":[["Process automation specialists",43.3,0.2,43],["AI and ML specialists",38.2,0.4,38],["Internet of things specialists",37.6,2.3,35],["Robotics engineers",24.5,0.0,25]]},{"g":"Work with data","rows":[["Data warehousing specialists",38.9,3.9,35],["Big data specialists",32.1,1.0,31],["Data analysts and scientists",27.6,2.6,25],["Data engineers",26.4,3.1,23],["Business intelligence analysts",21.7,3.0,19],["Database, network professionals",21.5,2.9,19],["Database administrators",12.9,8.0,5]]},{"g":"Build and run systems","rows":[["Full stack engineers",33.6,1.4,32],["Digital transformation",25.4,0.7,25],["Fintech engineers",26.4,2.8,24],["Blockchain developers",24.1,3.3,21],["DevOps engineers",21.6,3.1,18],["System engineers",19.2,1.1,18],["IT support technicians",17.3,9.6,8],["Software, app developers",17.6,10.0,8]]},{"g":"Make screens and run tests","rows":[["UI and UX designers",16.7,13.9,3],["Software testers",5.5,21.6,-16],["Web developers",5.5,27.3,-22]]}],"strip":[["Security management specialists",44.0,1],["Process automation specialists",43.1,1],["AI and machine learning specialists",37.8,1],["Internet of things specialists",35.3,1],["Data warehousing specialists",35.1,1],["Information security analysts",33.6,1],["Mathematicians, actuaries and statisticians",33.2,0],["Nurses",32.7,0],["Full stack engineers",32.1,1],["Big data specialists",31.0,1],["Broadcasting technicians",28.6,0],["Autonomous and electric vehicle specialists",27.7,0],["Solar energy installation and system engineers",25.6,0],["Data analysts and scientists",25.0,1],["Environmental engineers",24.8,0],["Digital transformation specialists",24.7,1],["Robotics engineers",24.5,1],["Renewable energy engineers",24.3,0],["Fintech engineers",23.6,1],["Data engineers",23.2,1],["Sustainability specialists",22.4,0],["Special education teachers",22.4,0],["Energy engineers",22.2,0],["Blockchain developers",20.7,1],["Social work and counselling professionals",20.3,0],["Entertainers and performers",19.6,0],["Power production plant operators",18.9,0],["Renewable energy technicians",18.7,0],["Business intelligence analysts",18.7,1],["Database and network professionals",18.6,1],["Public relations professionals",18.6,0],["Devops engineer",18.4,1],["Media and communication workers",18.4,0],["Industrial engineers",18.4,0],["Civil engineers",18.2,0],["System engineers",18.1,1],["Digital marketing and strategy specialists",17.5,0],["Health technologists and technicians",17.4,0],["Chefs and cooks",17.3,0],["Risk management specialists",17.2,0],["Personal care workers",16.7,0],["Pharmacists",16.1,0],["Electrical engineers",15.5,0],["Construction laborers",14.9,0],["Investment fund managers",14.6,0],["Sales, account, and relationship managers",14.4,0],["Life scientists",14.1,0],["Construction trades workers",14.0,0],["Organisational development specialists",13.7,0],["Project managers",13.7,0],["Supply chain and logistics specialists",13.7,0],["Architects and surveyors",13.7,0],["Strategic advisors",13.6,0],["Paramedical and emergency medical technicians",13.0,0],["Hotel and restaurant managers",13.0,0],["Chemical engineers",13.0,0],["Generalist medical practitioners",12.6,0],["Specialist medical practitioners",12.2,0],["Chemical processing plant operators",12.1,0],["Food scientists and technologists",11.8,0],["University and higher education teachers",11.5,0],["Arbitrators, mediators, and conciliators",11.4,0],["Medical and health services manager",11.3,0],["Biochemical and biomedical engineers",11.1,0],["Sales representatives, wholesale and manufacturing",11.0,0],["Heavy truck and bus drivers",11.0,0],["Product managers",11.0,0],["Mechanical engineers",10.7,0],["Light truck or delivery services drivers",10.6,0],["Mechanics",10.5,0],["Primary school and early childhood teachers",10.4,0],["Food processing workers",10.3,0],["Environmental protection professionals",10.3,0],["Psychologists and psychiatrists",10.1,0],["Petroleum and natural gas refining plant operators",9.8,0],["Gardeners, horticultural and nursery workers",9.8,0],["Electronics and telecoms installers",9.7,0],["Home appliance installers and repairers",9.7,0],["Mining, petroleum and other extraction workers",9.6,0],["Online merchants",9.5,0],["Securities and finance dealers and brokers",9.3,0],["Financial and investment advisers",9.0,0],["Vocational education teachers",8.4,0],["Forestry workers",8.1,0],["Online learning managers",7.9,0],["Agricultural workers",7.9,0],["Social media strategist",7.7,0],["ICT operations and user support technicians",7.6,1],["Software and applications developers",7.5,1],["Food and beverage serving workers",7.5,0],["Occupational health and safety specialists",7.1,0],["Fashion designers",7.1,0],["Manufacturing, mining, construction, and distribution managers",6.9,0],["Secondary education teachers",6.7,0],["Baristas",6.5,0],["Fishing and hunting workers",6.5,0],["Firefighters",6.4,0],["Economists",6.2,0],["Janitors and other building cleaners",6.1,0],["Drafters, engineering technicians, and mapping technicians",5.7,0],["Advertising professionals",5.5,0],["Sales and purchasing agents and brokers",5.3,0],["Security guards",5.1,0],["Social scientists and related workers",5.1,0],["Database administrators",4.9,1],["Car, van and motorcycle drivers",4.6,0],["Regulatory and government associate professionals",4.5,0],["Management and organisation analysts",4.5,0],["Event managers",4.4,0],["Judicial law clerks",4.2,0],["Transportation inspectors",3.8,0],["Training and development specialists",3.4,0],["Compliance officers",3.2,0],["Writers and authors",3.1,0],["General and operations managers",2.9,0],["Claims adjusters, examiners, and investigators",2.9,0],["Managing directors and chief executives",2.9,0],["UI and UX designers",2.7,1],["Law enforcement workers",2.7,0],["Assembly and factory workers",2.7,0],["Water transportation workers",2.5,0],["Human resources professionals",2.5,0],["Commercial and industrial designers",2.4,0],["Concierges",1.8,0],["Printing and related trades workers",1.8,0],["Garment and related trades workers",0.8,0],["Religious professionals",0.7,0],["Lawyers",0.7,0],["Marketing professionals",0.5,0],["Transportation attendants and conductors",0.1,0],["Financial analysts",-0.1,0],["Finance and insurance clerks",-0.1,0],["Sheet and structural metal workers",-1.3,0],["Credit and loans officers",-1.6,0],["Shop salespersons",-1.9,0],["Business services and administration managers",-4.1,0],["Title examiners, abstractors, and searchers",-5.9,0],["Paralegals and legal assistants",-6.5,0],["Survey researchers",-8.3,0],["Recruiters",-9.7,0],["Accountants and auditors",-9.7,0],["Graphic designers",-10.5,0],["Insurance underwriters",-11.7,0],["Executive assistants",-12.8,0],["Street and door-to-door sales workers",-13.7,0],["Telemarketers",-14.2,0],["Handicraft workers",-15.4,0],["Cashiers",-15.5,0],["Customer service workers",-15.8,0],["Software testers",-16.1,1],["Legal secretaries",-16.7,0],["Bank tellers and related clerks",-20.3,0],["Accounting, bookkeeping and payroll clerks",-20.9,0],["Administrative assistants",-21.6,0],["Web developers",-21.9,1],["Material-recording and stock-keeping clerks",-24.6,0],["Data entry clerks",-25.5,0],["Postal workers",-29.8,0]],"skills":[["AI literacy",53,77,33,82,5,"T",2.35],["AI, automation and data application",52,75,33,80,5,"T",2.29],["Agility, flexibility and resilience",46,58,18,63,5,"H",1.2],["Analytical and systems thinking",45,53,21,59,6,"H",1.22],["Creative thinking",42,55,23,62,7,"H",1.27],["Leadership and social influence",39,49,21,54,5,"H",1.0],["Curiosity and lifelong learning",39,50,15,57,7,"H",0.76],["Collaboration",39,44,8,51,7,"H",0.36],["Technological literacy",33,58,16,64,6,"T",0.79],["Customer service",31,35,6,47,12,"B",-0.08],["Motivation and self-awareness",30,40,12,46,6,"H",0.24],["Active listening and empathy",30,38,11,44,6,"H",0.16],["Talent management",29,43,12,49,6,"B",0.27],["Business ethics and governance",29,38,7,43,5,"B",-0.04],["Verbal and written communication",28,20,7,35,15,"H",-0.37],["Cybersecurity and networks",27,62,22,68,6,"T",0.97],["Attention to detail",26,29,8,38,9,"H",-0.22],["Quality and risk management",26,42,10,47,5,"B",0.09],["Financial and operations management",20,23,5,33,10,"B",-0.6],["Economic and financial literacy",20,27,4,34,7,"B",-0.58],["Mentoring and teaching",18,28,6,38,10,"H",-0.52],["Sustainable resource management",17,37,8,44,7,"E",-0.31],["Mathematical and statistical thinking",16,28,11,39,11,"H",-0.36],["Multilingualism",15,11,11,31,20,"H",-0.67],["Design and user experience",14,29,6,40,11,"T",-0.6],["Programming",13,12,11,36,24,"T",-0.7],["Marketing and media",12,17,4,32,15,"B",-0.94],["Operating equipment and machinery",11,3,5,27,24,"M",-1.16],["Autonomous systems application and design",11,39,13,47,8,"T",-0.21],["Energy and environmental systems literacy",11,27,7,37,10,"E",-0.67],["Assisting and caring",9,10,4,26,16,"H",-1.14],["Energy and utilities management",7,17,6,30,13,"E",-0.98],["Handling and processing materials",6,-1,3,21,22,"M",-1.44],["Constructing and installing",6,0,4,22,22,"M",-1.38]]};
  var UP = "#2a6fa8", DOWN = "#e8590c", INK = "#363737", SOFT = "#5f6162", GRID = "#e9e9ea", MUTE = "#b9bec4", PALE = "#e3e6e9";
  var SANS = "14px -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Segoe UI', Roboto, Arial, sans-serif";
  var NS = "http://www.w3.org/2000/svg", pen = document.createElement("canvas").getContext("2d");

  function el(tag, at, parent, text) {
    var e = document.createElementNS(NS, tag), k;
    for (k in at) if (at[k] !== null && at[k] !== undefined) e.setAttribute(k, at[k]);
    if (text !== undefined) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function tag(name, cls, parent, text) {
    var e = document.createElement(name); if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text; if (parent) parent.appendChild(e); return e;
  }
  function width(text, bold) { pen.font = (bold ? "600 " : "") + SANS; return pen.measureText(text).width; }
  function wrap(text, max, bold) {
    var out = [], line = "";
    text.split(" ").forEach(function (w) {
      var t = line ? line + " " + w : w;
      if (width(t, bold) > max && line) { out.push(line); line = w; } else line = t;
    });
    out.push(line); return out;
  }
  function sign(v) { return (v > 0 ? "+" : v < 0 ? "\u2212" : "") + Math.abs(v); }
  function pct(v) { return sign(v) + "%"; }
  function txt(svg, x, y, s, o) {
    o = o || {};
    return el("text", { x: x, y: y, "text-anchor": o.a || "start", "font-weight": o.b ? 600 : null, fill: o.c || INK, "dominant-baseline": o.v || "middle", stroke: o.halo ? "#fff" : null, "stroke-width": o.halo ? 4 : null, "paint-order": o.halo ? "stroke" : null }, svg, s);
  }
  /* bar with a rounded far end and a square end on the zero line */
  function bar(svg, x0, x1, y, h, fill) {
    var w = Math.abs(x1 - x0); if (w < 0.6) return;
    var r = Math.min(4, w, h / 2), s = x1 > x0 ? 1 : -1;
    el("path", { fill: fill, d: "M" + x0 + "," + y + "H" + (x1 - s * r) + "Q" + x1 + "," + y + " " + x1 + "," + (y + r) + "V" + (y + h - r) + "Q" + x1 + "," + (y + h) + " " + (x1 - s * r) + "," + (y + h) + "H" + x0 + "Z" }, svg);
  }
  function dot(svg, x, y, r, fill, line) { return el("circle", { cx: x, cy: y, r: r, fill: fill, stroke: line || "#fff", "stroke-width": 2 }, svg); }

  /* one shared hover card */
  var tip;
  function showTip(e, title, lines) {
    if (!tip) { tip = tag("div", "fj-tip", document.body); tip.setAttribute("role", "status"); }
    tip.textContent = ""; tag("strong", "", tip, title);
    lines.forEach(function (l) { tag("span", "", tip, l); });
    tip.style.display = "block";
    var x = Math.min(window.innerWidth - tip.offsetWidth - 10, Math.max(10, e.clientX + 14)), y = e.clientY + 18;
    if (y + tip.offsetHeight > window.innerHeight - 8) y = e.clientY - tip.offsetHeight - 14;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  function hideTip() { if (tip) tip.style.display = "none"; }
  function hover(node, title, lines) {
    node.addEventListener("pointermove", function (e) { showTip(e, title, lines); });
    node.addEventListener("pointerdown", function (e) { showTip(e, title, lines); });
    node.addEventListener("pointerleave", hideTip);
  }
  function canvas(host, h, label) {
    var w = host.clientWidth;
    return el("svg", { width: w, height: h, viewBox: "0 0 " + w + " " + h, role: "img", "aria-label": label }, host);
  }
  function legend(host, items) {
    var l = tag("div", "fj-legend", host);
    items.forEach(function (i) { var s = tag("span", "", l), k = tag("i", i[2] || "", s); k.style.background = i[1]; s.appendChild(document.createTextNode(i[0])); });
  }

  /* rows with a name and something drawn on a shared scale */
  function rows(host, o) {
    var W = host.clientWidth, narrow = W < 620, right = o.right || 48, left = 0, H = narrow ? 48 : (o.h || 32), top = o.ticks ? 26 : 4;
    var list = []; o.rows.forEach(function (r) { list.push(r); });
    if (!narrow) { list.forEach(function (r) { if (r.label) left = Math.max(left, width(r.label, r.b)); }); left = Math.max(o.left || 0, Math.min(left, W * 0.42)) + 16; }
    var ys = [], y = top;
    list.forEach(function (r, i) { if (r.g) { y += i ? 14 : 0; ys.push(y); y += 26; } else { ys.push(y); y += H; } });
    var h = y + 6, svg = canvas(host, h, o.alt);
    var pad = o.pad || 0, x = function (v) { return left + pad + (v - o.dom[0]) / (o.dom[1] - o.dom[0]) * (W - left - right - pad); };
    (o.ticks || []).forEach(function (t) {
      if (narrow && o.fewer && o.fewer.indexOf(t) < 0) return;
      el("line", { x1: x(t), x2: x(t), y1: top - 6, y2: h - 4, stroke: t === 0 && o.dom[0] < 0 ? MUTE : GRID, "stroke-width": 1 }, svg);
      txt(svg, x(t), 9, o.fmt ? o.fmt(t) : t, { a: x(t) < 16 ? "start" : x(t) > W - 16 ? "end" : "middle", c: SOFT });
    });
    if (o.ref !== undefined) { el("line", { x1: x(o.ref), x2: x(o.ref), y1: top - 6, y2: h - 4, stroke: SOFT, "stroke-width": 1.5, "stroke-dasharray": "6 4" }, svg); }
    list.forEach(function (r, i) {
      var y0 = ys[i];
      if (r.g) { txt(svg, 0, y0 + 13, r.g, { b: 1 }); return; }
      var mid = narrow ? y0 + 33 : y0 + H / 2;
      if (narrow) txt(svg, 0, y0 + 11, r.label, { b: r.b });
      else {
        var ls = wrap(r.label, left - 14, r.b);
        ls.forEach(function (s, k) { txt(svg, 0, mid + (k - (ls.length - 1) / 2) * 16, s, { b: r.b }); });
      }
      o.draw(svg, r, x, mid, narrow);
      var hit = el("rect", { x: 0, y: y0, width: W, height: H, fill: "transparent" }, svg);
      if (r.tip) hover(hit, r.label, r.tip);
    });
    if (o.after) o.after(svg, x, h, narrow);
  }

  /* dots on two scales, with names placed where they do not touch anything */
  function scatter(host, o) {
    var W = host.clientWidth, narrow = W < 620, H = narrow ? 420 : 460, L = 50, B = 46, T = 12, Rr = 18;
    var svg = canvas(host, H, o.alt);
    var x = function (v) { return L + (v - o.xd[0]) / (o.xd[1] - o.xd[0]) * (W - L - Rr); }, y = function (v) { return H - B - (v - o.yd[0]) / (o.yd[1] - o.yd[0]) * (H - B - T); };
    o.xt.forEach(function (t) { el("line", { x1: x(t), x2: x(t), y1: T, y2: H - B, stroke: GRID }, svg); txt(svg, x(t), H - B + 15, o.xf(t), { a: x(t) > W - 24 ? "end" : "middle", c: SOFT }); });
    o.yt.forEach(function (t) { el("line", { x1: L, x2: W - Rr, y1: y(t), y2: y(t), stroke: t === 0 ? MUTE : GRID }, svg); txt(svg, L - 8, y(t), o.yf(t), { a: "end", c: SOFT }); });
    txt(svg, W - Rr, H - 8, narrow && o.xs ? o.xs : o.xl, { a: "end", c: SOFT });
    var used = [];
    if (o.under) o.under(svg, x, y, narrow, used, W);
    var ps = o.pts.slice().sort(function (a, b) { return (b.r || 6) - (a.r || 6); });
    ps.forEach(function (p) { p.X = x(p.x); p.Y = y(p.y); var r = (p.r || 6) * (narrow ? 0.8 : 1); p.R = r; el("circle", { cx: p.X, cy: p.Y, r: r, fill: p.c || MUTE, "fill-opacity": p.o || 0.9, stroke: "#fff", "stroke-width": 1.5 }, svg); used.push([p.X - r, p.Y - r, p.X + r, p.Y + r]); });
    function free(b) { if (b[0] < L - 2 || b[2] > W - 2 || b[1] < 0 || b[3] > H - B + 2) return false; for (var i = 0; i < used.length; i++) { var u = used[i]; if (b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]) return false; } return true; }
    ps.filter(function (p) { return p.show && (!narrow || p.show === 1); }).sort(function (a, b) { return a.show - b.show; }).forEach(function (p) {
      var w = width(p.name, p.b), r = p.R + 5, tries = [];
      [0, -12, 12, -20, 20].forEach(function (d) { tries.push([p.X + r, p.Y + d, "start"], [p.X - r, p.Y + d, "end"]); });
      tries.push([p.X, p.Y - r - 8, "middle"], [p.X, p.Y + r + 8, "middle"]);
      [[26, 34], [26, -34], [34, 52], [-26, -34], [-26, 34], [40, 70]].forEach(function (d) { tries.push([p.X + d[0], p.Y + d[1], d[0] > 0 ? "start" : "end", 1]); });
      for (var i = 0; i < tries.length; i++) {
        var t = tries[i], x0 = t[2] === "start" ? t[0] : t[2] === "end" ? t[0] - w : t[0] - w / 2, b = [x0 - 2, t[1] - 9, x0 + w + 2, t[1] + 9];
        if (free(b)) { if (t[3]) el("line", { x1: p.X, y1: p.Y, x2: t[0] + (t[2] === "start" ? -3 : 3), y2: t[1], stroke: "#868b90", "stroke-width": 1 }, svg); txt(svg, t[0], t[1], p.name, { a: t[2], b: p.b, halo: 1 }); used.push(b); return; }
      }
    });
    ps.forEach(function (p) { hover(el("circle", { cx: p.X, cy: p.Y, r: Math.max(12, p.R + 3), fill: "transparent" }, svg), p.name, p.tip); });
  }

  var C = {};

  C.units = { alt: "Unit chart. One square is 5 million jobs. 26 squares are displaced, 270 stay and 43 are new.",
    draw: function (host) {
      legend(host, [["Stays, but may change", PALE], ["Displaced: 128 million", DOWN], ["Created: 217 million", UP]]);
      var W = host.clientWidth, n = W < 620 ? 20 : 40, gap = 3, s = Math.min(20, (W - gap * (n - 1)) / n), today = 296, lost = 26, made = 43;
      var r1 = Math.ceil(today / n), r2 = Math.ceil(made / n), top = 24, mid = top + r1 * (s + gap) + 34, svg = canvas(host, mid + r2 * (s + gap) + 4, C.units.alt), i;
      txt(svg, 0, 10, "Jobs today: 1,480 million", { b: 1 }); txt(svg, 0, mid - 14, "New jobs by 2032", { b: 1 });
      for (i = 0; i < today; i++) el("rect", { x: (i % n) * (s + gap), y: top + Math.floor(i / n) * (s + gap), width: s, height: s, rx: 2.5, fill: i < lost ? DOWN : PALE }, svg);
      for (i = 0; i < made; i++) el("rect", { x: (i % n) * (s + gap), y: mid + Math.floor(i / n) * (s + gap), width: s, height: s, rx: 2.5, fill: UP }, svg);
    },
    table: [["", "Million jobs", "Share of today's jobs"], ["Created", "217", "15%"], ["Displaced", "128", "9%"], ["Net gain", "89", "6%"], ["All movement", "345", "23%"]] };

  var TR = [["Generative and agentic AI", 18.7, 18.3, 0.4, 1], ["Digital infrastructure", 12.9, 8.0, 4.9, 1], ["Robotics and automation", 10.5, 8.8, 1.7, 1], ["Ageing population", 11.1, 6.2, 5.0, 2], ["Dominant platforms", 7.5, 6.3, 1.2, 2], ["Growing young population", 12.3, 1.0, 11.2, 1], ["Cybersecurity", 7.9, 1.9, 6.0, 1], ["Cloud and compute", 4.9, 4.7, 0.2, 2], ["More migration", 8.6, 0.9, 7.6, 1], ["Higher interest rates", 3.4, 4.7, -1.3, 2], ["Trade in digital services", 6.7, 1.2, 5.5, 2], ["Income polarization", 4.1, 2.5, 1.6, 0], ["Other frontier technology", 4.8, 1.7, 3.2, 0], ["Slow global growth", 2.3, 4.0, -1.7, 1], ["Semiconductors", 3.3, 2.4, 0.9, 0], ["Industrial policy", 5.1, 0.3, 4.8, 0], ["New energy technology", 5.1, 0.3, 4.8, 2], ["Biotech and health technology", 4.7, 0.5, 4.2, 0], ["Climate rules", 4.3, 0.7, 3.6, 0], ["Conflict and tension", 3.0, 1.5, 1.6, 0], ["Less migration", 0.9, 2.7, -1.8, 2], ["Export controls", 2.2, 0.7, 1.4, 0], ["Tariffs", 1.6, 0.9, 0.6, 0], ["Investment restrictions", 2.2, 0.2, 2.0, 0], ["Fossil fuel energy", 1.7, 0.0, 1.7, 0]];
  C.yield = { alt: "Scatter chart of 25 trends. AI moves the most jobs, 37 million, and adds 0.4 million. A growing young population adds the most, 11.2 million.",
    draw: function (host) {
      scatter(host, { alt: C.yield.alt, xd: [0, 40], yd: [-3, 12], xt: [0, 10, 20, 30, 40], yt: [0, 4, 8, 12], xf: function (v) { return v ? v + "M" : "0"; }, yf: function (v) { return v ? v + "M" : "0"; }, xl: "Jobs moved: created plus displaced",
        under: function (svg, x, y, narrow, used) {
          el("line", { x1: x(0), y1: y(0), x2: x(12), y2: y(12), stroke: SOFT, "stroke-width": 1.5, "stroke-dasharray": "6 4" }, svg);
          if (!narrow) { txt(svg, x(12.4), y(11.7), "Every job moved is a job gained", { c: SOFT }); used.push([x(12), y(12), x(12) + 220, y(11.2)]); }
        },
        pts: TR.map(function (t) { var g = t[1] + t[2], ai = t[0].indexOf("Generative") === 0; return { x: g, y: t[3], name: t[0], show: t[4], b: ai || t[0] === "Cybersecurity", c: ai ? DOWN : t[0] === "Cybersecurity" ? UP : MUTE, r: ai || t[0] === "Cybersecurity" ? 9 : 6, tip: ["Created: " + t[1] + " million", "Displaced: " + t[2] + " million", "Net: " + sign(t[3]) + " million"] }; }) });
    },
    table: [["Trend", "Created (M)", "Displaced (M)", "Net (M)"]].concat(TR.map(function (t) { return [t[0], t[1].toFixed(1), t[2].toFixed(1), sign(t[3])]; })) };

  C.footprint = { alt: "AI footprint: 20 million jobs moved in the 2025 edition and 37 million in the 2027 edition. Per 1,000 workers covered: 17 and 25.",
    draw: function (host) {
      function pair(rowsIn, max, unit) { rows(host, { alt: C.footprint.alt, dom: [0, max], right: 70, h: 32, rows: rowsIn, draw: function (svg, r, x, m) { bar(svg, x(0), x(r.v), m - 9, 18, r.now ? DOWN : MUTE); txt(svg, x(r.v) + 8, m, r.v + unit, { b: r.now }); } }); }
      pair([{ g: "Raw count: up 85%" }, { label: "2025 edition", v: 20 }, { label: "2027 edition", v: 37, now: 1, b: 1 }], 40, "M");
      pair([{ g: "Per 1,000 workers covered: up 47%" }, { label: "2025 edition", v: 17 }, { label: "2027 edition", v: 25, now: 1, b: 1 }], 40, "");
    },
    table: [["Edition", "Jobs AI moves (M)", "Workers covered (bn)", "Moves per 1,000 workers"], ["2025", "20", "1.18", "17"], ["2027", "37", "1.48", "25"]] };

  C.tech = { alt: "Bar chart of 24 technology roles in five groups. Security management specialists grow 44 percent, web developers fall 22 percent.",
    draw: function (host) {
      legend(host, [["Jobs created", UP], ["Jobs displaced", DOWN], ["Net change", "#fff", "ring"]]);
      var list = []; DATA.tech.forEach(function (g) { list.push({ g: g.g }); g.rows.forEach(function (r) { list.push({ label: r[0], cr: r[1], di: r[2], net: r[3], tip: ["Created: " + Math.round(r[1]) + "% of today's jobs", "Displaced: " + Math.round(r[2]) + "%", "Net: " + pct(r[3])] }); }); });
      rows(host, { alt: C.tech.alt, dom: [-30, 46], ticks: [-20, 0, 20, 40], fmt: pct, right: 52, rows: list, h: 30, draw: function (svg, r, x, m) {
        bar(svg, x(0) - 1, x(-r.di), m - 7, 14, DOWN); bar(svg, x(0) + 1, x(r.cr), m - 7, 14, UP);
        el("circle", { cx: x(r.net), cy: m, r: 5, fill: "#fff", stroke: INK, "stroke-width": 2 }, svg); txt(svg, x(Math.max(r.cr, r.net)) + 10, m, pct(r.net));
      } });
    },
    table: function () { var t = [["Role", "Created", "Displaced", "Net"]]; DATA.tech.forEach(function (g) { g.rows.forEach(function (r) { t.push([r[0], Math.round(r[1]) + "%", Math.round(r[2]) + "%", pct(r[3])]); }); }); return t; } };

  C.strip = { alt: "Every one of 158 roles as a dot. The middle tech role grows 23 percent, the middle non tech role 8 percent. Tech runs from plus 44 to minus 22.",
    draw: function (host) {
      var W = host.clientWidth, L = 8, R = 16, r = W < 620 ? 4 : 5, lanes = [{ n: "24 tech roles", k: 1, c: UP, med: 23, h: 96 }, { n: "134 other roles", k: 0, c: MUTE, med: 8, h: W < 620 ? 190 : 170 }];
      var x = function (v) { return L + (v + 32) / 78 * (W - L - R); }, H = 26 + lanes[0].h + lanes[1].h + 74, svg = canvas(host, H, C.strip.alt), top = 30;
      [-30, -20, -10, 0, 10, 20, 30, 40].forEach(function (t) { if (W < 620 && t % 20) return; el("line", { x1: x(t), x2: x(t), y1: 20, y2: H, stroke: t ? GRID : MUTE }, svg); txt(svg, x(t), 9, pct(t), { a: "middle", c: SOFT }); });
      lanes.forEach(function (l) {
        txt(svg, 0, top + 6, l.n, { b: 1, halo: 1 }); var mid = top + 24 + l.h / 2, put = [];
        DATA.strip.filter(function (d) { return d[2] === l.k; }).sort(function (a, b) { return a[1] - b[1]; }).forEach(function (d) {
          var X = x(d[1]), k = 0, Y; for (; k < 60; k++) { Y = mid + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (r * 2 + 1) * 0.5; if (!put.some(function (q) { var a = q[0] - X, b = q[1] - Y; return a * a + b * b < (2 * r + 1) * (2 * r + 1); })) break; }
          put.push([X, Y]); el("circle", { cx: X, cy: Y, r: r, fill: l.c }, svg);
          hover(el("circle", { cx: X, cy: Y, r: r + 4, fill: "transparent" }, svg), d[0], ["Net change by 2032: " + pct(Math.round(d[1]))]);
        });
        el("line", { x1: x(l.med), x2: x(l.med), y1: mid - l.h / 2 + 2, y2: mid + l.h / 2, stroke: INK, "stroke-width": 1.5, "stroke-dasharray": "6 4" }, svg);
        (function (s) { var end = x(l.med) + 8 + width(s, 1) > W; txt(svg, x(l.med) + (end ? -6 : 6), mid + l.h / 2 - 4, s, { halo: 1, b: 1, a: end ? "end" : "start" }); })("Middle role: " + pct(l.med));
        top += l.h + 40;
      });
    },
    table: function () { return [["Role", "Net change"]].concat(DATA.strip.slice().sort(function (a, b) { return b[1] - a[1]; }).map(function (d) { return [d[0], pct(Math.round(d[1]))]; })); } };

  var IT = [["AI and ML specialists", 38, 45], ["Data analysts and scientists", 25, 26], ["Data engineers", 23, 23], ["Sales and account managers", 14, 16], ["Software and app developers", 8, 0], ["Administrative assistants", -22, -26]];
  C.itgap = { alt: "Expected job growth among all employers against IT companies. Software developers: plus 8 percent for all employers, zero inside IT.",
    draw: function (host) {
      legend(host, [["All employers", MUTE], ["IT industry only", UP]]);
      rows(host, { alt: C.itgap.alt, dom: [-30, 50], ticks: [-20, 0, 20, 40], fmt: pct, right: 44, pad: host.clientWidth < 620 ? 38 : 0, h: 38, rows: IT.map(function (d) { var s = d[0].indexOf("Software") === 0; return { label: d[0], a: d[1], z: d[2], b: s, s: s, tip: ["All employers: " + pct(d[1]), "IT industry: " + pct(d[2])] }; }),
        draw: function (svg, r, x, m) {
          el("line", { x1: x(r.a), x2: x(r.z), y1: m, y2: m, stroke: r.s ? DOWN : MUTE, "stroke-width": 3 }, svg);
          dot(svg, x(r.a), m, 7, MUTE); dot(svg, x(r.z), m, 7, r.s ? DOWN : UP);
          var up = r.z >= r.a; txt(svg, x(r.z) + (up ? 12 : -12), m, r.z === 0 ? "0%" : pct(r.z), { a: up ? "start" : "end", b: r.s, halo: 1 });
        } });
    },
    table: [["Role", "All employers", "IT industry"]].concat(IT.map(function (d) { return [d[0], pct(d[1]), d[2] ? pct(d[2]) : "0%"]; })) };

  var DP = [["System engineers", 2.72, 18, 2], ["DevOps engineers", 3.32, 18, 1], ["Software testers", 3.48, -16, 1], ["Credit and loans officers", 2.59, -2, 0], ["Training specialists", 3.18, 3, 2], ["Accountants", 3.03, -10, 2], ["Bank tellers", 2.75, -20, 2], ["Administrative assistants", 3.24, -22, 1], ["Customer service", 3.26, -16, 0], ["Cashiers", 2.28, -16, 1], ["Shop salespersons", 2.47, -2, 2], ["Sales representatives", 2.98, 11, 0], ["Agricultural workers", 2.8, 8, 0], ["Metal workers", 2.3, -1, 0], ["Food processing workers", 2.75, 10, 0], ["Factory workers", 2.75, 3, 0], ["Truck and bus drivers", 2.07, 11, 2], ["Electric vehicle specialists", 3.05, 28, 1], ["Project managers", 2.38, 14, 2], ["Operations managers", 2.83, 3, 0], ["Organisational development", 3.11, 14, 2], ["Mechanical engineers", 2.23, 11, 0], ["Drafters", 2.67, 6, 0], ["Renewable energy engineers", 2.9, 24, 2], ["Construction laborers", 2.2, 15, 0], ["Construction trades", 3.04, 14, 0], ["Food serving workers", 2.95, 8, 0], ["Graphic designers", 3.11, -10, 2], ["Lawyers", 2.57, 1, 2], ["Paralegals", 3.06, -7, 0], ["Social workers", 2.12, 20, 1], ["University teachers", 2.23, 11, 0], ["Vocational teachers", 2.33, 8, 0]];
  C.depth = { alt: "Scatter chart of 33 roles. How deeply AI is used shows no clear link with job growth.",
    draw: function (host) {
      scatter(host, { alt: C.depth.alt, xd: [1.95, 3.65], yd: [-26, 32], xt: [2, 2.5, 3, 3.5], yt: [-20, 0, 20], xf: function (v) { return host.clientWidth < 620 ? v : v === 2 ? "2: helps with tasks" : v === 3 ? "3: runs parts of the flow" : v; }, yf: pct, xl: "Expected depth of AI use by 2032 (4 = runs end to end)", xs: "Depth of AI use, 2 = helps, 4 = runs it",
        pts: DP.map(function (d) { var key = d[0] === "DevOps engineers" ? UP : d[0] === "Software testers" ? DOWN : null; return { x: d[1], y: d[2], name: d[0], show: d[3], b: !!key, c: key || MUTE, r: key ? 9 : 6, tip: ["AI depth: " + d[1], "Net job change: " + (d[2] ? pct(d[2]) : "0%")] }; }) });
    },
    table: [["Role", "AI depth", "Net change"]].concat(DP.map(function (d) { return [d[0], d[1].toFixed(2), pct(d[2])]; })) };

  function stack(host, alt, data, keys, cols, dark) {
    legend(host, keys.map(function (k, i) { return [k, cols[i]]; }));
    rows(host, { alt: alt, dom: [0, 100], right: 2, h: 40, rows: data.map(function (d) { return { label: d[0], v: d.slice(1), tip: keys.map(function (k, i) { return k + ": " + d[i + 1] + "%"; }) }; }),
      draw: function (svg, r, x, m) { var a = 0; r.v.forEach(function (v, i) { el("rect", { x: x(a) + (i ? 1 : 0), y: m - 11, width: Math.max(0, x(a + v) - x(a) - (i ? 1 : 0) - 1), height: 22, rx: 2, fill: cols[i] }, svg); if (x(a + v) - x(a) > 42) txt(svg, x(a + v / 2), m + 1, v + "%", { a: "middle", c: dark[i] ? "#fff" : INK }); a += v; }); } });
  }
  C.deploy = { alt: "Growing roles: AI helps in 44 percent and operates in 35 percent. Declining roles: helps in 27 percent, operates in 48 percent.",
    draw: function (host) { stack(host, C.deploy.alt, [["Growing roles", 44, 35, 21], ["Stable roles", 49, 32, 19], ["Declining roles", 27, 48, 25]], ["AI helps a person", "AI runs the work", "Little AI, or not decided"], [UP, DOWN, PALE], [1, 1, 0]); },
    table: [["Role outlook", "AI helps a person", "AI runs the work", "Little AI, or not decided"], ["Growing", "44%", "35%", "21%"], ["Stable", "49%", "32%", "19%"], ["Declining", "27%", "48%", "25%"]] };

  var TK = [["Use what AI produces", [["Interpret AI analysis and decide", 30], ["Create new products and tailored services", 19], ["Forecast, simulate and monitor", 17]]], ["Check it", [["Verify, test and correct AI output", 19], ["Audit and govern AI use", 15]]], ["Run it", [["Direct AI agents and mixed teams", 28], ["Operate robots and autonomous machines", 3]]], ["Shape it", [["Build, train and feed AI tools", 17], ["Redesign work around AI", 13]]]];
  C.tasks = { alt: "New kinds of work named by employers. Interpreting AI analysis 30 percent, directing agents 28 percent, verifying AI output 19 percent.",
    draw: function (host) { var l = []; TK.forEach(function (g) { l.push({ g: g[0] }); g[1].forEach(function (t) { l.push({ label: t[0], v: t[1] }); }); }); rows(host, { alt: C.tasks.alt, dom: [0, 32], right: 50, rows: l, h: 30, draw: function (svg, r, x, m) { bar(svg, x(0), x(r.v), m - 8, 16, UP); txt(svg, x(r.v) + 8, m, r.v + "%"); } }); },
    table: function () { var t = [["Group", "Task", "Share of answers"]]; TK.forEach(function (g) { g[1].forEach(function (k) { t.push([g[0], k[0], k[1] + "%"]); }); }); return t; } };

  var PG = [["Sub-Saharan Africa", 56], ["South-eastern Asia", 34], ["Central Asia", 27], ["Middle East and Northern Africa", 24], ["Latin America and the Caribbean", 23], ["Southern Asia", 0], ["Europe", 0], ["Northern America", -7], ["Eastern Asia", -12]];
  C.prog = { alt: "Net share of employers expecting more use of programming by region. Sub-Saharan Africa plus 56 points, Eastern Asia minus 12.",
    draw: function (host) { rows(host, { alt: C.prog.alt, dom: [-16, 60], ticks: [0, 20, 40, 60], fmt: function (v) { return v ? sign(v) : "0"; }, right: 34, pad: host.clientWidth < 620 ? 22 : 0, h: 30, rows: PG.map(function (d) { return { label: d[0], v: d[1] }; }), draw: function (svg, r, x, m) { bar(svg, x(0), x(r.v), m - 8, 16, r.v < 0 ? DOWN : UP); txt(svg, r.v < 0 ? x(r.v) - 8 : x(r.v) + 8, m, r.v ? sign(r.v) : "0", { a: r.v < 0 ? "end" : "start" }); } }); },
    table: [["Region", "Net share of employers (points)"]].concat(PG.map(function (d) { return [d[0], d[1] ? sign(d[1]) : "0"]; })) };

  var SHOW = { "AI literacy": 1, "AI, automation and data application": 1, "Cybersecurity and networks": 1, "Programming": 1, "Autonomous systems application and design": 2, "Verbal and written communication": 1, "Creative thinking": 1, "Analytical and systems thinking": 2, "Agility, flexibility and resilience": 2, "Technological literacy": 2, "Quality and risk management": 2, "Collaboration": 2, "Multilingualism": 2, "Customer service": 2, "Curiosity and lifelong learning": 2, "Leadership and social influence": 2, "Design and user experience": 2, "Mathematical and statistical thinking": 2 };
  var SHORT = { "AI, automation and data application": "Applied AI and data", "Agility, flexibility and resilience": "Resilience", "Analytical and systems thinking": "Analytical thinking", "Autonomous systems application and design": "Autonomous systems", "Cybersecurity and networks": "Cybersecurity", "Curiosity and lifelong learning": "Curiosity", "Verbal and written communication": "Writing and speaking", "Leadership and social influence": "Leadership", "Mathematical and statistical thinking": "Maths and statistics" };
  C.skills = { alt: "Scatter chart of 34 skills. Skills that matter today are also the ones expected to grow. Cybersecurity sits furthest above the line, communication furthest below.",
    draw: function (host) {
      scatter(host, { alt: C.skills.alt, xd: [0, 60], yd: [-5, 85], xt: [0, 20, 40, 60], yt: [0, 20, 40, 60, 80], xf: function (v) { return v + "%"; }, yf: function (v) { return v ? "+" + v : "0"; }, xl: "Employers calling it a core skill today", xs: "Employers calling it core today",
        under: function (svg, x, y) { el("line", { x1: x(3), y1: y(2.36 + 1.286 * 3), x2: x(58), y2: y(2.36 + 1.286 * 58), stroke: SOFT, "stroke-width": 1.5, "stroke-dasharray": "6 4" }, svg); },
        pts: DATA.skills.map(function (s) { var hot = s[0].indexOf("Cyber") === 0 || s[0].indexOf("Autonomous") === 0, cold = s[0] === "Programming" || s[0].indexOf("Verbal") === 0; return { x: s[1], y: s[2], name: SHORT[s[0]] || s[0], show: SHOW[s[0]], b: hot || s[0] === "Programming", c: hot ? UP : cold ? DOWN : MUTE, r: 3.2 + Math.sqrt(s[3]) * 1.7, tip: ["Core skill today: " + s[1] + "%", "Net rise by 2032: " + sign(s[2]) + " points", "Hard to hire: " + s[3] + "%"] }; }) });
    },
    table: function () { return [["Skill", "Core today", "Net rise by 2032", "Hard to hire"]].concat(DATA.skills.map(function (s) { return [s[0], s[1] + "%", s[2] ? sign(s[2]) : "0", s[3] + "%"]; })); } };

  C.index = { alt: "Skill pressure score. AI literacy 2.4 and applied AI 2.3 lead, then creative thinking, analytical thinking, resilience, leadership and cybersecurity. Programming scores minus 0.7.",
    draw: function (host) {
      var l = DATA.skills.slice().sort(function (a, b) { return b[7] - a[7]; }), top = l.slice(0, 12), pr = l.filter(function (s) { return s[0] === "Programming"; });
      rows(host, { alt: C.index.alt, dom: [-0.9, 2.5], right: 46, h: 30, rows: top.concat(pr).map(function (s) { return { label: s[0], v: s[7], b: s[0] === "Programming", tip: ["Core today: " + s[1] + "%", "Net rise: " + sign(s[2]) + " points", "Hard to hire: " + s[3] + "%"] }; }), draw: function (svg, r, x, m) { bar(svg, x(0), x(r.v), m - 8, 16, r.v < 0 ? DOWN : UP); txt(svg, x(Math.max(0, r.v)) + 8, m, (r.v < 0 ? "\u2212" : "+") + Math.abs(r.v).toFixed(1)); } });
    },
    table: function () { return [["Skill", "Pressure score"]].concat(DATA.skills.slice().sort(function (a, b) { return b[7] - a[7]; }).map(function (s) { return [s[0], sign(s[7])]; })); } };

  var GP = [["Moving to a new industry", 74, 26, "Applications sent to a different industry", "Hires that came from a different industry"], ["Cybersecurity skill", 68, 27, "Expect to need more of it", "Call it a core skill today"], ["Autonomous systems skill", 47, 11, "Expect to need more of it", "Call it a core skill today"], ["Redesigning work", 59, 26, "Plan to restructure jobs", "See redesign as a top route to AI gains"], ["Clean, governed data", 60, 33, "Expect AI to transform the business", "See better data as a top route to AI gains"], ["Skill erosion from AI", 53, 29, "Watching the risk, not acting", "Acting on the risk"], ["Quality and risk skill", 47, 26, "Expect to need more of it", "Call it a core skill today"]];
  C.gaps = { alt: "Seven gaps between what employers need and what is happening. The widest is moving between industries: 74 percent of applications, 26 percent of hires.",
    draw: function (host) {
      legend(host, [["Need or worry", DOWN], ["In place today", UP]]);
      rows(host, { alt: C.gaps.alt, dom: [0, 80], ticks: [0, 20, 40, 60, 80], fmt: function (v) { return v + "%"; }, right: host.clientWidth < 620 ? 30 : 24, pad: 8, h: 38, rows: GP.map(function (d) { return { label: d[0], a: d[1], z: d[2], tip: [d[3] + ": " + d[1] + "%", d[4] + ": " + d[2] + "%", "Gap: " + (d[1] - d[2]) + " points"] }; }),
        draw: function (svg, r, x, m, narrow) { el("line", { x1: x(r.z), x2: x(r.a), y1: m, y2: m, stroke: MUTE, "stroke-width": 3 }, svg); dot(svg, x(r.z), m, 7, UP); dot(svg, x(r.a), m, 7, DOWN); if (narrow) txt(svg, x(r.a) + 13, m, String(r.a - r.z), { b: 1, halo: 1 }); else txt(svg, (x(r.a) + x(r.z)) / 2, m - 11, (r.a - r.z) + " points", { a: "middle", halo: 1 }); } });
    },
    table: [["Gap", "Need or worry", "In place today", "Gap (points)"]].concat(GP.map(function (d) { return [d[0], d[3] + ": " + d[1] + "%", d[4] + ": " + d[2] + "%", String(d[1] - d[2])]; })) };

  var BA = [["Process automation specialists", 43], ["Digital transformation specialists", 25], ["Business intelligence analysts", 19], ["Risk management specialists", 17], ["Organisational development", 14], ["Project managers", 14], ["Strategic advisors", 14], ["Product managers", 11], ["Management and organisation analysts", 4.5], ["Compliance officers", 3], ["Business services managers", -4]];
  C.ba = { alt: "Growth of the jobs around a business analyst. Process automation plus 43 percent, digital transformation plus 25, management and organisation analysts plus 4.5.",
    draw: function (host) { rows(host, { alt: C.ba.alt, dom: [-6, 46], right: 50, h: 30, rows: BA.map(function (d) { var me = d[0].indexOf("Management and") === 0; return { label: d[0], v: d[1], b: me, me: me }; }), draw: function (svg, r, x, m) { bar(svg, x(0), x(r.v), m - 8, 16, r.v < 0 ? DOWN : r.me ? INK : UP); txt(svg, x(Math.max(0, r.v)) + 8, m, pct(r.v), { b: r.me }); } }); },
    table: [["Role", "Net change by 2032"]].concat(BA.map(function (d) { return [d[0], pct(d[1])]; })) };

  var BIG = [["Agricultural workers", 12], ["Construction trades workers", 10], ["Nurses", 8], ["Gardeners and nursery workers", 8], ["Food and drink servers", 7], ["Truck and bus drivers", 5], ["Social work and counselling", 5], ["Health technicians", 4]];
  var FAST = [["Security management specialists", 44], ["Process automation specialists", 43], ["AI and ML specialists", 38], ["Internet of things specialists", 35], ["Data warehousing specialists", 35], ["Information security analysts", 34], ["Mathematicians and statisticians", 33], ["Nurses", 33]];
  C.sprout = { alt: "Fastest growing jobs are mostly digital. The biggest gains in numbers are farm, building, care and food jobs. Nurses are on both lists.",
    draw: function (host) {
      function one(t, d, max, f) { rows(host, { alt: C.sprout.alt, left: width("Mathematicians and statisticians"), dom: [0, max], right: 60, h: 30, rows: [{ g: t }].concat(d.map(function (r) { return { label: r[0], v: r[1], b: r[0] === "Nurses" }; })), draw: function (svg, r, x, m) { bar(svg, x(0), x(r.v), m - 8, 16, r.b ? INK : UP); txt(svg, x(r.v) + 8, m, f(r.v), { b: r.b }); } }); }
      one("Fastest: growth as a share of today's jobs", FAST, 46, pct); one("Biggest: millions of jobs added", BIG, 13, function (v) { return "+" + v + "M"; });
    },
    table: [["Fastest growing", "Growth", "Biggest gain", "Jobs added"]].concat(FAST.map(function (d, i) { return [d[0], pct(d[1]), BIG[i][0], "+" + BIG[i][1] + "M"]; })) };

  var PT = [["Web developers", 8, 3], ["Software testers", 6, 3], ["Survey researchers", 11, 4], ["Recruiters", 5, 3], ["Graphic designers", 2, 1], ["Data entry clerks", 0, 2], ["Accountants and auditors", 2, 5], ["Administrative assistants", 0, 4], ["Financial analysts", 4, 8], ["Executive assistants", 0, 6]];
  C.paths = { alt: "Number of close growing jobs a worker could move into, today and by 2032. Web developers go from 8 to 3, executive assistants from 0 to 6.",
    draw: function (host) {
      legend(host, [["Today", MUTE], ["By 2032, fewer", DOWN], ["By 2032, more", UP]]);
      rows(host, { alt: C.paths.alt, dom: [0, 12], ticks: [0, 4, 8, 12], right: 20, pad: host.clientWidth < 620 ? 24 : 14, h: 34, rows: PT.map(function (d) { return { label: d[0], a: d[1], z: d[2], b: d[0].indexOf("Web") === 0 || d[0].indexOf("Software") === 0, tip: ["Close growing jobs today: " + d[1], "By 2032: " + d[2]] }; }),
        draw: function (svg, r, x, m) { var c = r.z < r.a ? DOWN : UP; el("line", { x1: x(r.a), x2: x(r.z), y1: m, y2: m, stroke: c, "stroke-width": 3 }, svg); dot(svg, x(r.a), m, 7, MUTE); dot(svg, x(r.z), m, 7, c); var s = r.z < r.a ? -1 : 1; txt(svg, x(r.a) - s * 13, m, r.a, { a: s < 0 ? "start" : "end", c: SOFT, halo: 1 }); if (!(s < 0 && x(r.z) < 24)) txt(svg, x(r.z) + s * 13, m, r.z, { a: s < 0 ? "end" : "start", b: 1, halo: 1 }); } });
    },
    table: [["Role", "Close growing jobs today", "By 2032"]].concat(PT.map(function (d) { return [d[0], String(d[1]), String(d[2])]; })) };

  var PL = [["Employers naming AI as a top force", 82, 60, 60], ["Growth in AI and ML specialist jobs", 60, 44, 38], ["Employers expecting to add staff", 45, 53, 49], ["Core skills that will change", 39, 42, 40], ["Roles set to change structurally", 28, 21, 23], ["Workers unlikely to get the training they need", 13, 17, 14]];
  C.place = { alt: "India, Ireland and the world on six measures. AI and ML jobs grow 60 percent in India, 44 in Ireland and 38 worldwide.",
    draw: function (host) {
      legend(host, [["India", DOWN], ["Ireland", UP], ["World", INK, "line"]]);
      rows(host, { alt: C.place.alt, dom: [0, 90], ticks: [0, 20, 40, 60, 80], fmt: function (v) { return v + "%"; }, right: 10, pad: 8, h: 40, rows: PL.map(function (d) { return { label: d[0], v: d.slice(1), tip: ["India: " + d[1] + "%", "Ireland: " + d[2] + "%", "World: " + d[3] + "%"] }; }),
        draw: function (svg, r, x, m) { el("line", { x1: x(Math.min.apply(0, r.v)), x2: x(Math.max.apply(0, r.v)), y1: m, y2: m, stroke: MUTE, "stroke-width": 2 }, svg); dot(svg, x(r.v[0]), m, 7, DOWN); dot(svg, x(r.v[1]), m, 7, UP); el("line", { x1: x(r.v[2]), x2: x(r.v[2]), y1: m - 11, y2: m + 11, stroke: "#fff", "stroke-width": 6 }, svg); el("line", { x1: x(r.v[2]), x2: x(r.v[2]), y1: m - 11, y2: m + 11, stroke: INK, "stroke-width": 3 }, svg); } });
    },
    table: [["Measure", "India", "Ireland", "World"]].concat(PL.map(function (d) { return [d[0], d[1] + "%", d[2] + "%", d[3] + "%"]; })) };

  /* put each chart in its place, with a table of the same numbers under it */
  function table(host, data) {
    var d = tag("details", "fj-data", host); tag("summary", "", d, "See the numbers");
    var box = tag("div", "fj-scroll", d), t = tag("table", "", box), h = tag("thead", "", t), b = tag("tbody", "", t);
    data.forEach(function (r, i) { var tr = tag("tr", "", i ? b : h); r.forEach(function (c) { tag(i ? "td" : "th", "", tr, c); }); });
  }
  var all = [].slice.call(document.querySelectorAll("[data-fj]"));
  all.forEach(function (host) {
    var c = C[host.getAttribute("data-fj")]; if (!c) return;
    host.textContent = "";
    var plot = tag("div", "fj-plot", host), was = 0;
    table(host, typeof c.table === "function" ? c.table() : c.table);
    function draw() { var w = plot.clientWidth; if (!w || w === was) return; was = w; plot.textContent = ""; c.draw(plot); }
    draw();
    if ("ResizeObserver" in window) new ResizeObserver(function () { requestAnimationFrame(draw); }).observe(plot); else window.addEventListener("resize", draw);
  });
  window.addEventListener("scroll", hideTip, { passive: true });
})();
