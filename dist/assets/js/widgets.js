/* ============================================================
   QHGCNL TERMINAL — primitives + interactive widgets
   ============================================================ */
(function () {
  "use strict";
  var QH = (window.QH = window.QH || {});
  var el = (QH.el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; });
  var $ = (QH.$ = function (s, r) { return (r || document).querySelector(s); });
  var $$ = (QH.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); });
  var esc = (QH.esc = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); });
  var shuffle = (QH.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; });
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  QH.store = store;

  /* ================= PRIMITIVES ================= */
  QH.callout = function (html, amber) { return el("div", "callout" + (amber ? " amberc" : ""), html); };
  QH.chinaBox = function (text) {
    return el("aside","callout china-box",'<a href="#china">Chuyên đề Trung Quốc</a><p>'+text+'</p>');
  };
  QH.credit = function (name) {
    const credit = (window.CREDITS || {})[name];
    if (!credit) return "";
    const link = (url,label) => '<a target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(label)+'</a>';
    return '<div class="credit">'+link(credit.url,credit.author)+' · '+(credit.licenseUrl?link(credit.licenseUrl,credit.license):esc(credit.license))+'</div>';
  };
  QH.statRow = function (items) {
    var row = el("div", "stat-row");
    items.forEach(function (s) { row.appendChild(el("div", "stat", '<div class="v">' + s[0] + '</div><div class="k">' + s[1] + '</div>' + (s[2] ? '<div class="s">' + s[2] + "</div>" : ""))); });
    return row;
  };
  QH.tbl = function (head, rows, first) {
    var w = el("div", "tbl-wrap"), t = el("table", "tbl");
    if (head && head.length) { var trh = el("tr"); head.forEach(function (h) { trh.appendChild(el("th", "", h)); }); t.appendChild(trh); }
    (rows || []).forEach(function (r) {
      var tr = el("tr");
      r.forEach(function (c, j) { tr.appendChild(el("td", first && j === 0 ? "em" : "", c == null ? "" : c)); });
      t.appendChild(tr);
    });
    w.appendChild(t);
    return w;
  };
  QH.timeline = function (items) {
    var tl = el("div", "timeline");
    items.forEach(function (it) { tl.appendChild(el("div", "tl-item", '<div class="tl-date">' + esc(it[0]) + '</div><div class="tl-body">' + it[1] + "</div>")); });
    return tl;
  };
  QH.videoSlot = function (v, cap) {
    const box=el("div","video-card");
    const slot=el("button","video-slot",'<img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg"><span class="playbtn" aria-hidden="true">&#9654;</span>');
    slot.setAttribute("aria-label","Phát "+v.t);
    $("img",slot).onerror = function(){this.hidden=true};
    box.append(slot,el("div","vt",esc(v.t)),el("div","vs",esc(v.s)+(cap ? " · "+esc(cap):"")),el("div","credit",'<a href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener">Xem trên YouTube</a>'));
    slot.onclick=function(){
      const f=document.createElement("iframe");
      f.src="https://www.youtube-nocookie.com/embed/"+v.id+"?autoplay=1&rel=0&hl=vi";
      f.title=v.t; f.allowFullscreen=true; f.allow="autoplay; encrypted-media; picture-in-picture";
      f.referrerPolicy="strict-origin-when-cross-origin";
      slot.replaceWith(f);
    };
    return box;
  };
  QH.mediaGrid = function (items) {
    var g = el("div", "media-grid " + (items.length >= 3 ? "m3" : "m2"));
    items.forEach(function (it) {
      if (it[0] === "img") {
        var f = el("figure", "media");
        var img = document.createElement("img");
        img.loading = "lazy"; img.alt = it[2] || ""; img.src = window.IMG + it[1];
        img.onerror = function () { f.innerHTML = "<div class='img-offline'>[ ẢNH KHÔNG TẢI ĐƯỢC ]</div>"; };
        f.appendChild(img);
        f.appendChild(el("figcaption", "", (it[2] || "") + QH.credit(it[1])));
        g.appendChild(f);
      } else if (it[0] === "vid" && window.VIDEO[it[1]]) {
        g.appendChild(QH.videoSlot(window.VIDEO[it[1]], it[2]));
      }
    });
    return g;
  };
  QH.tabs = function (defs) {
    var wrap = el("div", "tabs-wrap"), bar = el("div", "tabs"), panes = [];
    defs.forEach(function (d, i) {
      var b = el("button", "tab-btn" + (i === 0 ? " active" : ""), d.label);
      var pane = el("div", "tab-pane" + (i === 0 ? " active" : ""));
      if (d.build) d.build(pane);
      b.addEventListener("click", function () {
        $$(".tab-btn", bar).forEach(function (x) { x.classList.remove("active"); });
        panes.forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active"); pane.classList.add("active");
      });
      bar.appendChild(b); panes.push(pane);
    });
    wrap.appendChild(bar); wrap.append(...panes);
    return wrap;
  };
  QH.flip = function (front, back) {
    var f = el("div", "flip", '<div class="flip-inner"><div class="flip-face flip-front">' + front + '<span class="flip-hint">[ bấm để lật ]</span></div><div class="flip-face flip-back">' + back + "</div></div>");
    f.setAttribute("role", "button"); f.tabIndex = 0;
    f.setAttribute("aria-pressed","false");
    function tog() { f.setAttribute("aria-pressed",String(f.classList.toggle("flipped"))); }
    f.addEventListener("click", tog);
    f.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tog(); } });
    return f;
  };
  QH.selectDetail = function (items, render, opts) {
    opts = opts || {};
    var wrap = el("div", "sd " + (opts.cls || ""));
    var nav = el("div", "sd-nav"), det = el("div", "sd-detail"), btns = [];
    function pick(i) {
      btns.forEach(function (b) { b.classList.remove("active"); });
      btns[i].classList.add("active");
      det.innerHTML = "";
      render(det, items[i], i);
    }
    items.forEach(function (it, i) {
      var b = el("button", "sd-btn", opts.label ? opts.label(it, i) : esc(it.name || it.n || it.t || it.k || ""));
      b.addEventListener("click", function () { pick(i); });
      btns.push(b); nav.appendChild(b);
    });
    wrap.appendChild(nav); wrap.appendChild(det);
    if (items.length) pick(0);
    return wrap;
  };
  QH.accordion = function (items, openFirst) {
    var wrap = el("div", "acc-wrap");
    items.forEach(function (it, i) {
      var acc = el("div", "acc" + (openFirst && i === 0 ? " open" : ""));
      var head = el("button", "acc-head", '<span class="qno">' + (it.tag || "") + '</span><span>' + it.t + '</span><span class="chev">&#9654;</span>');
      var body = el("div", "acc-body");
      it.build(body);
      head.setAttribute("aria-expanded",String(openFirst && i===0)); head.addEventListener("click", function () {
        var was = acc.classList.contains("open");
        $$(".acc", wrap).forEach(function (x) { x.classList.remove("open"); });
        if (!was) acc.classList.add("open"); $$(".acc-head",wrap).forEach(x=>x.setAttribute("aria-expanded",String(x.parentNode.classList.contains("open"))));
      });
      acc.appendChild(head); acc.appendChild(body); wrap.appendChild(acc);
    });
    return wrap;
  };
  QH.sorter = function (root, items, opts, onDone) {
    var deck = shuffle(items), i = 0, right = 0, lock = false;
    function labelOf(k) { for (var j = 0; j < opts.length; j++) if (opts[j].k === k) return opts[j].label; return k; }
    var wrap = el("div", "sorter"), prog = el("div", "sorter-prog"), q = el("div", "sorter-q"), btns = el("div", "sorter-btns"), fb = el("div", "sorter-fb");
    var next = el("button", "mini-btn", "Tiếp theo");
    next.addEventListener("click", function () { i++; show(); });
    function finish() {
      var pct = Math.round(right / deck.length * 100);
      wrap.innerHTML = '<div class="sorter-done"><div class="big">HOÀN TẤT — ' + right + " / " + deck.length + "</div><p>" + (pct === 100 ? "Chính xác toàn bộ." : pct >= 70 ? "Khá tốt — xem lại các mục sai rồi thử lại." : "Nên ôn lại phần lý thuyết rồi làm lại.") + '</p><button class="mini-btn" id="sorter-restart">&#8635; Làm lại</button></div>';
      $("#sorter-restart", wrap).addEventListener("click", function () { deck = shuffle(items); i = 0; right = 0; wrap.innerHTML = ""; wrap.appendChild(prog); wrap.appendChild(q); wrap.appendChild(btns); wrap.appendChild(fb); wrap.appendChild(next); show(); });
      if (onDone) onDone(pct);
    }
    function show() {
      if (i >= deck.length) return finish();
      var it = deck[i]; lock = false;
      prog.textContent = "MỤC " + (i + 1) + " / " + deck.length + " · ĐÚNG " + right;
      q.innerHTML = "&gt; " + esc(it.t);
      fb.textContent = ""; fb.className = "sorter-fb";
      btns.innerHTML = ""; next.style.display = "none";
      opts.forEach(function (o) {
        var b = el("button", "ans", o.label);
        b.addEventListener("click", function () {
          if (lock) return; lock = true;
          if (o.k === it.k) { b.classList.add("right"); right++; fb.innerHTML = "&#10003; CHÍNH XÁC"; fb.classList.add("ok"); }
          else { b.classList.add("wrong"); fb.innerHTML = "&#10007; CHƯA ĐÚNG — đáp án: " + labelOf(it.k).toUpperCase(); fb.classList.add("no"); }
          $$(".ans", btns).forEach(function (x) { if (x !== b && !(o.k === it.k)) x.classList.add("dim"); x.disabled = true; });
          if (o.k !== it.k) $$(".ans", btns).forEach(function (x) { if (x.textContent === labelOf(it.k)) x.classList.add("right"); });
          next.style.display = "inline-block"; next.focus();
        });
        btns.appendChild(b);
      });
    }
    wrap.appendChild(prog); wrap.appendChild(q); wrap.appendChild(btns); wrap.appendChild(fb); wrap.appendChild(next);
    root.appendChild(wrap);
    show();
  };

  /* ================= DOT MAP ================= */
  var PCOLOR = { 0: "#1d6a41", 1: "#8dffc4", 2: "#ffcf6b", 3: "#5fd7ff", 4: "#c77dff", 5: "#45ff9a", 6: "#4d9dff" };
  var PLABEL = { 1: "MỸ", 2: "TRUNG QUỐC", 3: "NGA", 4: "NHẬT BẢN", 5: "ẤN ĐỘ", 6: "EU" };
  function project(lon, lat) {
    var k = window.MAP_DATA.proj, l = lon * Math.PI / 180, p = lat * Math.PI / 180, p2 = p * p, p4 = p2 * p2;
    return [k.tx + k.s * l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))),
            k.ty - k.s * p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))];
  }
  QH.maps = [];
  QH.pauseMaps = function () { QH.maps = QH.maps.filter(function (m) { if (!document.body.contains(m.canvas)) { m.stop(); return false; } m.stop(); return true; }); };
  QH.resumeMaps = function () { QH.maps.forEach(function (m) { if (!document.hidden) m.start(); }); };
  QH.qlinks = function (arr) {
    if (!arr || !arr.length) return "";
    return '<div class="tagrow">' + arr.map(function (n) { return '<a class="chip click" href="#q' + n + '">Vấn đề ' + n + "</a>"; }).join("") + "</div>";
  };
  QH.mountMap = function (root, opts) {
    opts = opts || {};
    var D = window.MAP_DATA;
    if (!D) { root.appendChild(el("p", "muted", "[Không nạp được dữ liệu bản đồ]")); return null; }
    var mode = opts.mode || "powers";
    var shell = el("div", "map-shell");
    var canvas = document.createElement("canvas");
    canvas.className = "map-canvas"; canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Bản đồ chấm thế giới");
    var tip = el("div", "map-tip");
    shell.appendChild(canvas); shell.appendChild(tip);
    root.appendChild(shell);

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = D.w * dpr; canvas.height = D.h * dpr;
    var ctx = canvas.getContext("2d");
    var base = document.createElement("canvas");
    base.width = D.w * dpr; base.height = D.h * dpr;
    var bctx = base.getContext("2d");
    var HOT = (mode === "hotspots" ? window.MAPHOTSPOTS : []).map(function (h) { var p = project(h.lon, h.lat); return { h: h, x: p[0], y: p[1] }; });
    var st = { sel: null, hs: null, running: false, raf: 0, canvas: canvas, mode: mode };

    function renderBase() {
      bctx.setTransform(1, 0, 0, 1, 0, 0); bctx.clearRect(0, 0, base.width, base.height);
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (var i = 0; i < D.dots.length; i++) {
        var d = D.dots[i], c = d[2], dim = st.sel !== null && c !== st.sel;
        bctx.globalAlpha = c === 0 ? (dim ? 0.25 : 0.9) : (dim ? 0.2 : 1);
        bctx.fillStyle = PCOLOR[c] || PCOLOR[0];
        bctx.beginPath(); bctx.arc(d[0], d[1], c === 0 ? 1.75 : 2.1, 0, 6.2832); bctx.fill();
      }
      bctx.globalAlpha = 1;
    }
    function draw(t) {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.drawImage(base, 0, 0, D.w, D.h);
      Object.keys(D.caps).forEach(function (k) {
        var p = D.caps[k], code = Number(k), on = st.sel === null || st.sel === code;
        var r = on ? 7 + Math.sin(t / 480 + code) * 2 : 5;
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = on ? PCOLOR[code] : "rgba(130,160,140,0.4)";
        ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 6.2832); ctx.stroke();
        ctx.fillStyle = on ? PCOLOR[code] : "rgba(130,160,140,0.6)";
        ctx.beginPath(); ctx.arc(p[0], p[1], 2.8, 0, 6.2832); ctx.fill();
        if (mode === "powers") {
          ctx.font = '700 10px "JetBrains Mono", Consolas, monospace';
          ctx.fillStyle = on ? PCOLOR[code] : "rgba(150,180,160,0.65)";
          ctx.fillText(PLABEL[code], p[0] + 11, p[1] - 8);
        }
      });
      HOT.forEach(function (o, i) {
        var on = st.hs === null || st.hs === i;
        var r = on ? 6 + Math.sin(t / 380 + i * 1.7) * 2 : 4;
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = on ? "rgba(255,207,107,0.9)" : "rgba(255,207,107,0.35)";
        ctx.beginPath(); ctx.arc(o.x, o.y, r + 3, 0, 6.2832); ctx.stroke();
        ctx.fillStyle = on ? "#ffcf6b" : "rgba(255,207,107,0.5)";
        ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(Math.PI / 4); ctx.fillRect(-2.6, -2.6, 5.2, 5.2); ctx.restore();
        if (on && st.hs === i) {
          ctx.font = '700 10px "JetBrains Mono", Consolas, monospace';
          ctx.fillStyle = "#ffe2a6";
          ctx.fillText(o.h.name, Math.min(o.x + 12, D.w - 170), o.y + 16);
        }
      });
    }
    var last = -100;
    function loop(t) {
      if (!st.running) return;
      if(t-last>48) {
        const r=canvas.getBoundingClientRect();
        if (r.bottom>0 && r.top<window.innerHeight) draw(t);
        last=t;
      }
      st.raf = requestAnimationFrame(loop);
    }
    st.start = function () { if (st.running) return; st.running = true; renderBase(); draw(0); if(matchMedia("(prefers-reduced-motion: reduce)").matches) return; st.raf = requestAnimationFrame(loop); };
    st.stop = function () { st.running = false; cancelAnimationFrame(st.raf); };
    QH.maps.push(st);

    var panel = el("div", "map-panel"); panel.setAttribute("aria-live","polite");
    var legend = el("div", "map-legend");
    Object.keys(window.MAPPOWERS).forEach(function (k) {
      var pw = window.MAPPOWERS[k];
      var b = el("button", "lg-item", '<span class="dot" style="background:' + pw.color + '"></span>' + esc(pw.name));
      b.dataset.code = k;
      b.addEventListener("click", function () { selectPower(Number(k)); });
      legend.appendChild(b);
    });
    if (mode === "hotspots") {
      (window.MAPHOTSPOTS || []).forEach(function (h, i) {
        var b = el("button", "lg-item hot", '<span class="dot dia"></span>' + esc(h.name));
        b.dataset.hs = i;
        b.addEventListener("click", function () { selectHS(i); });
        legend.appendChild(b);
      });
    }
    root.appendChild(legend);
    root.appendChild(panel);

    function markActive(attr, val) { $$(".lg-item", legend).forEach(function (x) { x.classList.toggle("active", x.dataset[attr] === String(val)); }); }
    function selectPower(code) {
      st.sel = code; st.hs = null; renderBase(); draw(0); markActive("code", code);
      var pw = window.MAPPOWERS[code];
      panel.className = "map-panel active";
      panel.innerHTML = "<h4><span class='dot' style='background:" + pw.color + "'></span> " + esc(pw.name) + " <span class='muted small'>· " + esc(pw.cap) + " · " + esc(pw.tier) + "</span></h4><p>" + pw.short + "</p>" +
        (pw.q && pw.q.length ? "<div class='small muted' style='margin-bottom:6px'>Xuất hiện trong:</div>" + QH.qlinks(pw.q) : "");
    }
    function selectHS(i) {
      st.hs = i; st.sel = "none"; renderBase(); draw(0); markActive("hs", i);
      var h = window.MAPHOTSPOTS[i];
      panel.className = "map-panel active";
      panel.innerHTML = "<h4 class='amber'>&#9670; " + esc(h.name) + "</h4><p class='small'>" + h.desc + (h.id==="ukraine"?QH.cite([...DOCUMENTS.ukraine, USA.refs.gar, ...DOCUMENTS.vnUkraine],"Nguồn đối chiếu"):"") + "</p>" +
        (h.img ? "<img class='map-img' src='" + window.IMG + h.img + "' alt='" + esc(h.name) + "'>" + QH.credit(h.img) : "") +
        (h.q && h.q.length ? "<div class='small muted' style='margin:6px 0'>Nội dung liên quan:</div>" + QH.qlinks(h.q) : "");
    }
    function pt(e) { var r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * (D.w / r.width), y: (e.clientY - r.top) * (D.h / r.height) }; }
    function hit(x, y) {
      var i, dx, dy;
      for (i = 0; i < HOT.length; i++) { dx = HOT[i].x - x; dy = HOT[i].y - y; if (dx * dx + dy * dy < 121) return { hs: i }; }
      var best = null, bd = 169;
      for (i = 0; i < D.dots.length; i++) { var d = D.dots[i]; dx = d[0] - x; dy = d[1] - y; var q = dx * dx + dy * dy; if (q < bd) { bd = q; best = d; } }
      return best && best[2] ? { code: best[2] } : null;
    }
    canvas.addEventListener("mousemove", function (e) {
      var p = pt(e), h = hit(p.x, p.y), html = "";
      if (h && h.hs !== undefined) html = "<b class='amber'>&#9670; " + esc(HOT[h.hs].h.name) + "</b><br><span class='muted'>bấm để xem chi tiết</span>";
      else if (h && h.code) { var pw = window.MAPPOWERS[h.code]; html = "<b>" + esc(pw.name) + "</b><br><span class='muted'>" + esc(pw.tier) + " — bấm để xem</span>"; }
      if (!html) { tip.style.display = "none"; canvas.style.cursor = "default"; return; }
      tip.style.display = "block"; tip.innerHTML = html; canvas.style.cursor = "pointer";
      var r = canvas.getBoundingClientRect();
      var px = p.x / D.w * r.width, py = p.y / D.h * r.height;
      tip.style.left = Math.min(px + 14, r.width - 230) + "px";
      tip.style.top = Math.max(py - 14, 6) + "px";
    });
    canvas.addEventListener("mouseleave", function () { tip.style.display = "none"; });
    canvas.addEventListener("click", function (e) { var p = pt(e), h = hit(p.x, p.y); if (!h) return; if (h.hs !== undefined) selectHS(h.hs); else selectPower(h.code); });
    st.selectPower = selectPower; st.selectHS = selectHS;
    st.start();
    if(opts.select) selectPower(opts.select);
    return st;
  };

  var W = (QH.W = {});
  var ul = function (arr) { return "<ul>" + arr.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; };

  /* ================= Q1 ================= */
  W.twoaxis = function (root) {
    var items = [
      { t: "LỚN VỀ MẶT NÀO?", s: "Các nguồn lực tạo nên sức mạnh tổng hợp", d: "Xem xét dân số, lãnh thổ, tài nguyên, kinh tế, quân sự, khoa học công nghệ và sức hút của một nước.", ex: "Mỹ chiếm khoảng 33% chi tiêu quân sự toàn cầu năm 2025. Chỉ báo này phản ánh một mặt của sức mạnh." },
      { t: "LỚN SO VỚI AI?", s: "Chiều so sánh: tầm ảnh hưởng tới quan hệ quốc tế", d: "Trả lời bằng vị thế: chủ thể đứng ở đâu trong phân bố quyền lực, có được các nước lớn khác thừa nhận không, có khả năng định hình luật chơi không.", ex: "Nga sau 1991 mất địa vị siêu cường nhưng vẫn là cường quốc. Tây Ban Nha thế kỷ 16 là nước lớn, nay không còn." },
      { t: "Ở THỜI ĐIỂM NÀO?", s: "Đặt cùng một chỉ tiêu trong bối cảnh lịch sử", d: "Vị thế có thể thay đổi dù quy mô tuyệt đối của nền kinh tế tiếp tục tăng.", ex: "GDP theo giá hiện hành của Mỹ gấp gần 8,4 lần Trung Quốc năm 2000 và khoảng 1,58 lần năm 2025." },
    ];
    root.appendChild(QH.selectDetail(items, function (det, it) {
      det.innerHTML = "<div class='sd-title'>" + it.t + "</div><div class='muted small'>" + it.s + "</div><p>" + it.d + "</p><div class='callout'><b>Ví dụ:</b> " + it.ex + "</div>";
    }, { cls: "sd-3" }));
  };
  W.scholars = function (root, qd) {
    var g = el("div", "grid g3");
    qd.scholars.forEach(function (s) {
      g.appendChild(el("div", "card", '<div class="c-tag">' + s.tag + "</div><h4>" + s.n + '</h4><div class="en">' + s.en + "</div>" + ul(s.pts)));
    });
    root.appendChild(g);
  };
  W.conditions = function (root, qd) {
    var c = qd.conditions;
    var g = el("div", "grid g3");
    c.items.forEach(function (it) { g.appendChild(el("div", "cond", "<h4 class='hl'>" + it.t + "</h4><p class='small'>" + it.d + "</p>")); });
    root.appendChild(g);
    var mark = { 2: "<span class='mk ok'>&#10003;</span>", 1: "<span class='mk mid'>&#9678;</span>", 0: "<span class='mk no'>&#10007;</span>" };
    var w = el("div", "tbl-wrap"), t = el("table", "tbl matrix");
    t.innerHTML = "<tr><th>Chủ thể</th>" + c.cols.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "<th>Ghi chú</th></tr>";
    c.rows.forEach(function (r) {
      var tr = el("tr");
      tr.innerHTML = "<td class='em'>" + r[0] + "</td>" + r[1].map(function (v) { return "<td class='ctr'>" + mark[v] + "</td>"; }).join("") + "<td class='small'>" + r[2] + "</td>";
      tr.addEventListener("mouseenter", function () { $$(".ctr", tr).forEach(function (td) { td.classList.add("hl-cell"); }); });
      tr.addEventListener("mouseleave", function () { $$(".ctr", tr).forEach(function (td) { td.classList.remove("hl-cell"); }); });
      t.appendChild(tr);
    });
    w.appendChild(t); root.appendChild(w);
    root.appendChild(el("div", "legend-row", c.legend.map(function (l) { return "<span>" + l[0].replace("✓", "<span class='mk ok'>✓</span>").replace("◐", "<span class='mk mid'>◐</span>").replace("✗", "<span class='mk no'>✗</span>") + " " + l[1] + "</span>"; }).join("") + "<span class='muted'>· " + c.note + "</span>"));
  };
  W.formation = function (root, qd) {
    var g = el("div", "grid g3");
    qd.formation.forEach(function (h) {
      g.appendChild(el("div", "term-box", '<div class="corner"></div><h4 class="hl">' + h.t + "</h4>" + ul(h.k)));
    });
    root.appendChild(g);
    root.appendChild(QH.callout("<b>Công thức:</b> " + qd.formula));
  };
  W["map-powers"] = function (root) { QH.mountMap(root, { mode: "powers" }); };
  W["map-hotspots"] = function (root) { QH.mountMap(root, { mode: "hotspots" }); };

  /* ================= Q2 ================= */
  W["tier-scatter"] = function (root, qd) {
    var wrap = el("div", "scatter-wrap");
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 640 380"); svg.setAttribute("class", "scatter");
    function add(tag, attrs, txt) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (txt != null) e.textContent = txt; svg.appendChild(e); return e; }
    var X = function (v) { return 70 + v * 5.3; }, Y = function (v) { return 330 - v * 2.9; };
    [[0, 100, "x"], [0, 100, "y"]].forEach(function (g) {
      for (var v = 0; v <= 100; v += 25) {
        if (g[2] === "x") add("line", { x1: X(v), x2: X(v), y1: Y(0), y2: Y(100), stroke: "#123a22", "stroke-width": 1 });
        else add("line", { x1: X(0), x2: X(100), y1: Y(v), y2: Y(v), stroke: "#123a22", "stroke-width": 1 });
      }
    });
    add("line", { x1: X(50), x2: X(50), y1: Y(0), y2: Y(100), stroke: "#2f9e5a", "stroke-dasharray": "4 5" });
    add("line", { x1: X(0), x2: X(100), y1: Y(50), y2: Y(50), stroke: "#2f9e5a", "stroke-dasharray": "4 5" });
    add("text", { x: X(50), y: 362, fill: "#6f8f7b", "font-size": 11, "font-family": "monospace", "text-anchor": "middle" }, "PHẠM VI ẢNH HƯỞNG  →  khu vực … toàn cầu");
    var yl = add("text", { x: 18, y: Y(50), fill: "#6f8f7b", "font-size": 11, "font-family": "monospace", "text-anchor": "middle", transform: "rotate(-90 18 " + Y(50) + ")" }, "ĐỘ TOÀN DIỆN CỦA NGUỒN LỰC  →  chuyên biệt … toàn diện");
    var info = el("div", "sd-detail");
    var bubbles = [];
    qd.scatter.forEach(function (b) {
      var g = document.createElementNS(NS, "g");
      g.setAttribute("class", "bub"); g.style.cursor = "pointer";
      g.setAttribute("tabindex","0"); g.setAttribute("role","button");
      g.onkeydown = function (e) { if (e.key==="Enter" || e.key===" ") { e.preventDefault(); g.dispatchEvent(new Event("click")); } };
      var c = window.MAPPOWERS[b.k].color;
      var circ = document.createElementNS(NS, "circle");
      circ.setAttribute("cx", X(b.x)); circ.setAttribute("cy", Y(b.y)); circ.setAttribute("r", b.k === 1 ? 30 : 22); circ.setAttribute("fill", c); circ.setAttribute("fill-opacity", 0.18); circ.setAttribute("stroke", c); circ.setAttribute("stroke-width", 2);
      var tx = document.createElementNS(NS, "text");
      tx.setAttribute("x", X(b.x)); tx.setAttribute("y", Y(b.y) + 4); tx.setAttribute("text-anchor", "middle"); tx.setAttribute("fill", c); tx.setAttribute("font-size", 11); tx.setAttribute("font-weight", 700); tx.setAttribute("font-family", "monospace");
      tx.textContent = b.n.toUpperCase();
      g.appendChild(circ); g.appendChild(tx); svg.appendChild(g);
      bubbles.push(g);
      g.addEventListener("click", function () {
        bubbles.forEach(function (x) { x.classList.remove("on"); });
        g.classList.add("on");
        info.innerHTML = "<div class='sd-title' style='color:" + c + "'>" + b.n + "</div><p class='small'>" + b.note + "</p>";
      });
    });
    wrap.appendChild(svg); wrap.appendChild(info);
    root.appendChild(wrap);
    root.appendChild(el("p", "muted small", "Vị trí chỉ mang tính minh họa khái niệm, không phải số liệu; thứ bậc dịch chuyển theo thời gian."));
    bubbles[0].dispatchEvent(new Event("click"));
  };
  W["tier-pyramid"] = function (root, qd) {
    var wrap = el("div", "pyr-wrap");
    var py = el("div", "pyr");
    var det = el("div", "sd-detail");
    var rows = [];
    var widths = [58, 76, 100, 100];
    qd.tiers.forEach(function (t, i) {
      if (t.k === "issue") py.appendChild(el("p","muted small","Xét riêng theo lĩnh vực, có thể áp dụng cho cả ba nhóm trên"));
      var b = el("button", "pyr-row", '<span class="pyr-en">' + t.en + "</span>" + t.n);
      b.style.width = widths[i] + "%";
      b.style.background = ["#8dffc4", "#5fd7ff", "#c77dff", "#ffcf6b"][i];
      b.addEventListener("click", function () { rows.forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); det.innerHTML = "<div class='sd-title'>" + t.n + " <span class='muted small'>(" + t.en + ")</span></div>" +
        "<p class='small muted'>" + t.from + "</p>" +
        [["Định nghĩa", t.def], ["Nguồn lực", t.res], ["Phạm vi ảnh hưởng", t.scope], ["Quan hệ với luật chơi", t.rule], ["Ví dụ", t.ex]].map(function (r) { return "<p><b class='hl'>" + r[0] + ":</b> " + r[1] + "</p>"; }).join(""); });
      rows.push(b); py.appendChild(b);
    });
    wrap.appendChild(py); wrap.appendChild(det);
    root.appendChild(wrap);
    rows[0].click();
  };
  W["tier-confuse"] = function (root) {
    var items = [
      ["Siêu cường ≠ Cường quốc", "Ở khả năng kết hợp nhiều nguồn lực và duy trì ảnh hưởng toàn cầu.", "Một cường quốc có thể nổi trội ở vài mặt mà chưa có tầm với toàn cầu như Mỹ."],
      ["Cường quốc ≠ Cường quốc khu vực", "Ở phạm vi ảnh hưởng: vượt khỏi khu vực và được tính đến ở tầm toàn cầu hay không.", "Trọng tâm là ảnh hưởng với các nước láng giềng. Một nước có thể đồng thời vươn ra ngoài khu vực."],
      ["Cường quốc ≠ Cường quốc lĩnh vực", "Ở cấu trúc nguồn lực: tổng hợp hay thiên lệch.", "Một chủ thể có thể đặt chuẩn toàn cầu trong một ngành dù ảnh hưởng ở các ngành khác còn hẹp."],
    ];
    var g = el("div", "grid g3");
    items.forEach(function (it) {
      g.appendChild(QH.flip("<h4>" + it[0] + "</h4>", "<p class='small'><b class='hl'>Khác ở:</b> " + it[1] + "</p><p class='small'>" + it[2] + "</p>"));
    });
    root.appendChild(g);
  };
  W["tier-sort"] = function (root, qd) {
    QH.sorter(root, qd.sort, [
      { k: "super", label: "Siêu cường" }, { k: "great", label: "Cường quốc" },
      { k: "regional", label: "Cường quốc khu vực" }, { k: "issue", label: "Cường quốc lĩnh vực" },
    ], function (pct) { if (pct >= 80) QH.markDone && QH.markDone(2, "sort"); });
  };

  /* ================= Q3 ================= */
  W["csdn-formula"] = function (root) {
    var nodes = [
      { t: "BỐI CẢNH QUỐC TẾ", d: "Cấu trúc quyền lực, luật chơi và thể chế, mạng lưới toàn cầu hóa. Đây là ràng buộc bên ngoài: ví dụ các cú sốc 1991, 2001, 2008 làm nhiều cặp quan hệ chuyển giai đoạn cùng lúc." },
      { t: "LỢI ÍCH VÀ SỨC MẠNH", d: "Lợi ích an ninh, phát triển và vị thế định hướng mục tiêu. Nguồn lực huy động được giúp xác định những phương án khả thi." },
      { t: "CHÍNH SÁCH ĐỐI NGOẠI", d: "Kết quả của bối cảnh và mục tiêu: nước lớn hoạch định chính sách để theo đuổi lợi ích và vị thế trong điều kiện ràng buộc của hệ thống." },
      { t: "ĐỐI TƯỢNG · CÔNG CỤ · CÁCH THỨC", d: "Đối tượng: nước lớn nào, khu vực nào. Công cụ: liên minh, thể chế, kinh tế, quân sự, quy chuẩn. Cách thức: đơn phương, song phương, tiểu đa phương, đa phương." },
      { t: "PHẢN ỨNG CỦA ĐỐI TÁC", d: "Đối tác có thể thương lượng, đáp lại trong lĩnh vực khác hoặc tìm nguồn cung thay thế. Điều này làm thay đổi chi phí của chính sách ban đầu." },
      { t: "TRẠNG THÁI QUAN HỆ", d: "Hợp tác, hỗn hợp hoặc căng thẳng — rồi trở thành điều kiện đầu vào cho giai đoạn sau." },
    ];
    var flow = el("div", "flow");
    var btns = [];
    var det = el("div", "sd-detail");
    nodes.forEach(function (n, i) {
      var b = el("button", "flow-node", n.t);
      b.addEventListener("click", function () { btns.forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); det.innerHTML = "<div class='sd-title'>" + n.t.replace("<br>", " ") + "</div><p class='small'>" + n.d + "</p>"; });
      btns.push(b); flow.appendChild(b);
      if (i < nodes.length - 1) flow.appendChild(el("span", "flow-sep", i === 0 ? "+" : "&rarr;"));
    });
    root.appendChild(flow); root.appendChild(det);
    btns[0].click();
  };
  W.surplus = function (root) {
    var wrap = el("div", "surplus", "<div class=muted>Diện tích màu xanh biểu thị phần dư sức mạnh sau khi đáp ứng nhu cầu an ninh sinh tồn. Tỷ lệ chỉ để minh họa.</div>");
    [["Nước vừa và nhỏ", 86, "Khi nguồn lực hạn chế, liên kết theo vấn đề có thể giúp tăng tiếng nói trong xây dựng quy tắc."],
     ["Nước lớn", 34, "Phần dư sức mạnh lớn: mở rộng tầm với địa chiến lược, theo đuổi vị thế, luật chơi và ảnh hưởng."]].forEach(function (r) {
      var row = el("div", "surplus-row");
      row.innerHTML = "<div class='surplus-name'>" + r[0] + "</div><div class='surplus-bar'><div class='surplus-surv' style='width:" + r[1] + "%'></div><div class='surplus-rest' style='width:" + (100 - r[1]) + "%'></div></div><div class='small muted'>" + r[2] + "</div>";
      wrap.appendChild(row);
    });
    root.appendChild(wrap);
    root.appendChild(el("p", "muted small", "Minh họa khái niệm, không phải số liệu."));
  };
  W.features = function (root, qd) {
    var g = el("div", "grid g2");
    qd.features.forEach(function (f) {
      g.appendChild(QH.flip('<div class="c-tag">' + f.tag + "</div><h4>" + f.n + "</h4>", ul(f.pts)));
    });
    root.appendChild(g);
  };
  W.mechanisms = function (root, qd) {
    qd.mechanisms.forEach(function (m) {
      var row = el("div", "mech");
      row.innerHTML = "<div class='mech-k'><b>" + m.k + "</b><span class='en'>" + m.en + "</span></div><div class='mech-d'><p>" + m.d + "</p></div>";
      var ex = el("div", "mech-ex", "<b>Ví dụ:</b> " + m.ex);
      ex.style.display = "none";
      row.appendChild(ex);
      row.setAttribute("role", "button"); row.tabIndex = 0;
      function tog() { ex.style.display = ex.style.display === "none" ? "block" : "none"; row.classList.toggle("open"); }
      row.addEventListener("click", tog);
      row.addEventListener("keydown", function (e) { if (e.key === "Enter") tog(); });
      root.appendChild(row);
    });
    root.appendChild(el("p", "muted small", "Bấm vào từng cơ chế để xem ví dụ."));
  };
  W.paradox = function (root, qd) {
    var g = el("div", "grid g3");
    qd.paradox.forEach(function (p) {
      g.appendChild(QH.flip("<h4>" + p.who + "</h4><p class='small'><b class='hl'>Nguồn lực:</b> " + p.res + "</p><p class='small'><b class='amber'>Ảnh hưởng:</b> " + p.infl + "</p>", "<p class='small'><b class='hl'>Vì sao?</b> " + p.why + "</p>"));
    });
    root.appendChild(g);
  };

  /* ================= Q4 ================= */
  W.phases = function (root, qd) {
    root.appendChild(QH.tabs(qd.phases.map(function (p) {
      return { label: p.tab, build: function (pane) {
        pane.appendChild(el("div", "sec-tag", p.title.toUpperCase()));
        var gg = el("div", "gauge");
        gg.innerHTML = "<div class='gauge-l'>PHẦN DƯ SỨC MẠNH CỦA MỸ — <span class='hl'>" + p.gaugeLabel.toUpperCase() + "</span></div><div class='gauge-bar'><div class='gauge-fill' style='width:" + p.gauge + "%'></div></div><div class='muted small'>Minh họa khái niệm, không phải số liệu.</div>";
        pane.appendChild(gg);
        pane.appendChild(QH.callout("<b>Mở đầu:</b> " + p.open));
        pane.appendChild(el("h3", "sub", "Chính sách của Mỹ"));
        pane.appendChild(QH.tbl(["", "Nội dung"], p.us, true));
        pane.appendChild(el("h3", "sub", "Phản ứng của các nước lớn khác"));
        pane.appendChild(QH.tbl(["Chủ thể", "Phản ứng"], p.react, true));
        pane.appendChild(QH.callout("<b>Kết quả:</b> " + p.result, true));
      } };
    })));
  };
  W["sipri-bars"] = function (root, qd) {
    var wrap = el("div", "bars");
    var max = qd.sipri[0][1];
    qd.sipri.forEach(function (s, i) {
      var col = ["#8dffc4", "#ffcf6b", "#5fd7ff", "#4d9dff"][i];
      wrap.appendChild(el("div", "bar-row", "<div class='bar-name'>" + s[0] + "</div><div class='bar'><div class='bar-fill' style='width:" + Math.round(s[1] / max * 100) + "%;background:" + col + "'></div></div><div class='bar-val'>" + s[1] + " tỷ USD <span class='muted'>(" + s[2] + ")</span></div>"));
    });
    root.appendChild(wrap);
    root.appendChild(el("p", "muted small", "Nguồn: SIPRI Fact Sheet 4/2026 (số liệu năm 2025). Trung Quốc: số liệu ước tính của SIPRI."));
  };
  W.matrix = function (root, qd) {
    var M = qd.matrix;
    root.appendChild(QH.tabs(Object.keys(M.powers).map(function (k) {
      var pw = M.powers[k];
      return { label: pw.name, build: function (pane) {
        if (!pw.cells) { return; }
        pane.appendChild(QH.tbl(["Giai đoạn", "Bối cảnh và tương quan sức mạnh", "Mục tiêu chiến lược cốt lõi", "Học thuyết và công cụ chủ đạo"],
          M.cols.map(function (c, j) { return [c, pw.cells[j][0], pw.cells[j][1], pw.cells[j][2]]; }), true));
      } };
    })));
  };

  /* ================= Q5 ================= */
  W["glob-formula"] = function (root, qd) {
    root.appendChild(QH.selectDetail(qd.glob, function (det, it) {
      det.innerHTML = "<div class='sd-title'>Toàn cầu hóa tác động tới: " + it.k + " <span class='muted small'>— " + it.sub + "</span></div>" + ul(it.items);
    }, { label: function (it) { return it.k; }, cls: "sd-5" }));
  };
  W.chokepoints = function (root) {
    var g = el("div", "choke");
    g.innerHTML =
      '<div class="choke-col"><div class="choke-h">NÚT THẮT DO MỸ VÀ PHƯƠNG TÂY GIỮ</div><ul><li>USD: 56,77% dự trữ ngoại hối (quý IV/2025)</li><li>Hạ tầng thanh toán quốc tế</li><li>Chip tiên tiến: quy tắc sản phẩm trực tiếp từ nước ngoài</li><li>Tiêu chuẩn kỹ thuật: hiệu ứng Brussels</li></ul></div>' +
      '<div class="choke-mid"><div>&#8646;</div><p class="small">Mỗi bên nắm một điểm nghẽn<br><b class="hl">=&gt; phụ thuộc bất đối xứng thành đòn bẩy</b><br>=&gt; tạo động cơ đàm phán để hạ nhiệt căng thẳng</p></div>' +
      '<div class="choke-col right"><div class="choke-h">NÚT THẮT DO CÁC NƯỚC MỚI NỔI GIỮ</div><ul><li>Đất hiếm và khoáng sản chiến lược</li><li>Công đoạn chế biến, tinh luyện</li><li>Năng lực sản xuất và thị trường tiêu thụ</li><li>Hành lang năng lượng, vận tải</li></ul></div>';
    root.appendChild(g);
    root.appendChild(el("p", "muted small", "“Mỹ dễ tổn thương ở đất hiếm, Trung Quốc ở chip tiên tiến. Mỗi bên nắm một điểm nghẽn.”"));
  };

  /* ================= Q6 ================= */
  W["spectrum-mini"] = function (root) {
    var S = [
      { n: "Hài hòa", en: "harmony", d: "Mỗi bên theo đuổi lợi ích riêng, không bên nào cần điều chỉnh chính sách.", ex: "Hiếm gặp giữa các nước lớn." },
      { n: "Hợp tác", en: "cooperation", d: "Các bên điều chỉnh chính sách để cùng đạt mục tiêu, lợi ích chung.", ex: "New START (2010); hợp tác khí hậu tại COP." },
      { n: "Cạnh tranh", en: "competition", d: "Cùng theo đuổi một thứ khan hiếm, không thể đủ cho tất cả.", ex: "Cạnh tranh chip, chuỗi cung ứng, tiêu chuẩn." },
      { n: "Xung đột", en: "conflict", d: "Một bên đưa ra chính sách, hành động nhằm ngăn bên kia đạt mục tiêu.", ex: "Thuế quan, trừng phạt, kiểm soát xuất khẩu." },
      { n: "Chiến tranh", en: "war", d: "Ở đây xét chiến tranh trực tiếp quy mô lớn.", ex: "Chưa xảy ra giữa hai trong sáu chủ thể được xét trong giai đoạn 1991–2026. Vẫn có đụng độ ở phạm vi hạn chế." },
    ];
    root.appendChild(QH.selectDetail(S, function (det, it) {
      det.innerHTML = "<div class='sd-title'>" + it.n + " <span class='muted small'>(" + it.en + ")</span></div><p>" + it.d + "</p><p class='small'><b>Ví dụ:</b> " + it.ex + "</p>";
    }, { cls: "sd-5" }));
    root.appendChild(el("p", "muted small", "“Kiềm chế” không nằm trong phổ: đó là chiến lược của một nước, còn phổ mô tả trạng thái của quan hệ (Keohane 1984; Correlates of War; Uppsala Conflict Data Program)."));
  };
  W.simulator = function (root, qd) {
    var F = qd.simFactors, state = F.map(function () { return 0; }), note = "";
    var wrap = el("div", "sim");
    var meter = el("div", "sim-meter");
    meter.innerHTML = '<div class="sim-track"><div class="sim-zone ok"></div><div class="sim-zone mid"></div><div class="sim-zone no"></div><div class="sim-th th-l" style="left:10%"></div><div class="sim-th th-r" style="left:90%"></div><div class="sim-pin"></div></div>' +
      '<div class="sim-lbl"><span>LIÊN MINH</span><span>VỪA HỢP TÁC VỪA CẠNH TRANH</span><span>CHIẾN TRANH</span></div><div class="sim-verdict"></div>';
    wrap.appendChild(meter);
    var rows = el("div", "sim-rows");
    var cells = [];
    F.forEach(function (f, i) {
      var row = el("div", "sim-row");
      row.innerHTML = "<div class='sim-k'><b>" + f.no + "</b> " + f.n + '<div class="small muted">Hợp tác: ' + f.c + '<br>Xung đột: ' + f.x + "</div></div>";
      var seg = el("div", "sim-seg");
      var cs = [];
      [["HỢP TÁC", -1], ["TRUNG TÍNH", 0], ["XUNG ĐỘT", 1]].forEach(function (o) {
        var b = el("button", "sim-opt " + (o[1] < 0 ? "ok" : o[1] > 0 ? "no" : ""), o[0]);
        b.addEventListener("click", function () { state[i] = o[1]; note = ""; render(); });
        cs.push(b); seg.appendChild(b);
      });
      cells.push(cs); row.appendChild(seg); rows.appendChild(row);
    });
    wrap.appendChild(rows);
    var pres = el("div", "chips");
    pres.appendChild(el("span", "muted small", "Chọn sẵn: "));
    qd.simPresets.forEach(function (p) {
      var b = el("button", "chip click", p.n);
      b.addEventListener("click", function () { state = p.v.slice(); note = p.note; render(); });
      pres.appendChild(b);
    });
    var rst = el("button", "chip click", "&#8635; Về trung tính");
    rst.addEventListener("click", function () { state = F.map(function () { return 0; }); note = ""; render(); });
    pres.appendChild(rst);
    wrap.appendChild(pres);
    var info = el("div", "sd-detail sim-info");
    wrap.appendChild(info);
    function score() { var s = 0; state.forEach(function (v, i) { s += v * F[i].w; }); return Math.max(-72, Math.min(72, s)); }
    function render() {
      var sc = score();
      $(".sim-pin", meter).style.left = (50 + sc / 2) + "%";
      var v = $(".sim-verdict", meter);
      v.className = "sim-verdict " + (sc <= -45 ? "ok" : sc >= 45 ? "no" : "mid");
      v.innerHTML = sc <= -45 ? "THIÊN HỢP TÁC MẠNH" : sc <= -15 ? "THIÊN HỢP TÁC" : sc < 15 ? "VỪA HỢP TÁC VỪA CẠNH TRANH" : sc < 45 ? "THIÊN XUNG ĐỘT" : "THIÊN XUNG ĐỘT MẠNH";
      cells.forEach(function (cs, i) { cs.forEach(function (b, j) { b.classList.toggle("on", state[i] === j - 1); }); });
      info.innerHTML = (note ? "<p class='small'><b class='hl'>Ghi chú:</b> " + note + "</p>" : "") + "<p class='small muted'>Đang đẩy về hợp tác: " + (function () { var a = []; state.forEach(function (x, i) { if (x < 0) a.push(F[i].no); }); return a.join(", ") || "không có"; })() + " · Đang đẩy về xung đột: " + (function () { var a = []; state.forEach(function (x, i) { if (x > 0) a.push(F[i].no); }); return a.join(", ") || "không có"; })() + "</p>";
    }
    root.appendChild(wrap);
    render();
  };
  W.thresholds = function (root, qd) {
    var t = qd.thresholds, g = el("div", "grid g2");
    [["NGƯỠNG HỢP TÁC · liên minh phòng thủ chính thức mới", t.up, "ok"], ["NGƯỠNG XUNG ĐỘT · chiến tranh trực tiếp quy mô lớn", t.down, "no"]].forEach(function (p) {
      var box = el("div", "term-box " + p[2]);
      box.innerHTML = '<div class="corner"></div><h4 class="' + (p[2] === "ok" ? "hl" : "amber") + '">' + p[0] + "</h4>" + p[1].map(function (r) { return "<p class='small'><b>" + r[0] + "</b><br>" + r[1] + "</p>"; }).join("");
      g.appendChild(box);
    });
    root.appendChild(g);
  };
  W["case-usru"] = function (root, qd) {
    root.appendChild(QH.accordion(qd.caseUsRu.map(function (c) {
      return { tag: "", t: c.t, build: function (b) { b.appendChild(QH.timeline(c.events)); b.appendChild(QH.callout("<b>Phân tích theo sáu điều kiện:</b> " + c.why)); } };
    }), true));
  };
  W["case-six"] = function (root, qd) {
    var c = qd.caseSix;
    root.appendChild(el("p", "small muted", "Một chu kỳ: đồng thuận và mâu thuẫn nối nhau (10/2002 – 4/2009). Bấm để mở từng giai đoạn."));
    root.appendChild(QH.accordion(c.stages.map(function (s) {
      return { tag: s[0], t: s[1], build: function (b) { b.appendChild(el("p", "small", s[2])); } };
    }), true));
    root.appendChild(el("h3", "sub", "Lợi ích và mục tiêu của từng chủ thể"));
    root.appendChild(QH.tbl(["Chủ thể", "Muốn", "Tránh"], c.actors, true));
    root.appendChild(el("h3", "sub", "Ba điều rút ra"));
    root.appendChild(QH.tbl(["", "Nội dung"], c.lessons, true));
  };

  /* ================= Q7 ================= */
  W.loop = function (root, qd) {
    var i = 0;
    var wrap = el("div", "loop");
    var card = el("div", "loop-card"), dots = el("div", "loop-dots");
    var prev = el("button", "mini-btn", "Lùi"), nxt = el("button", "mini-btn", "Tiếp");
    function render() {
      var s = qd.loop[i];
      card.innerHTML = "<div class='loop-n'>BƯỚC " + (i + 1) + " / " + qd.loop.length + "</div><h4 class='hl'>" + s.t + "</h4><p class='small'>" + s.d + "</p>" + (i === qd.loop.length - 1 ? "<p class='amber small' style='margin-bottom:0'>&#8635; Rồi quay lại bước 3: chính sách tiếp theo của cả hai bên đã bị ràng buộc.</p>" : "");
      card.className = "loop-card step-" + i;
      dots.innerHTML = "";
      qd.loop.forEach(function (x, j) { dots.appendChild(el("span", "loop-dot" + (j === i ? " on" : ""))); });
      prev.disabled = i === 0; nxt.disabled = i === qd.loop.length - 1;
    }
    prev.addEventListener("click", function () { if (i > 0) { i--; render(); } });
    nxt.addEventListener("click", function () { if (i < qd.loop.length - 1) { i++; render(); } });
    wrap.appendChild(card); wrap.appendChild(dots);
    var ctr = el("div", "loop-ctrl"); ctr.appendChild(prev); ctr.appendChild(nxt); wrap.appendChild(ctr);
    root.appendChild(wrap);
    render();
  };
  W["power-limits"] = function (root, qd) {
    var L = qd.limits;
    root.appendChild(QH.tabs(Object.keys(L).map(function (k) {
      return { label: L[k].name, build: function (pane) {
        pane.appendChild(QH.tbl(["", "Biểu hiện"], L[k].rows, true));
        if (L[k].note) pane.appendChild(el("p", "muted small", L[k].note));
      } };
    })));
  };
  W["eu-sort"] = function (root, qd) {
    QH.sorter(root, qd.euSort, [{ k: "chu", label: "EU khởi xướng" }, { k: "ung", label: "EU phản ứng" }], function () {});
    var note = el("div", "coming small");
    note.innerHTML = "Mở rộng và đặt chuẩn là hai ví dụ EU có thể chủ động. Trong chính sách đối ngoại, yêu cầu đồng thuận ở nhiều quyết định có thể khiến phản ứng chung chậm hơn.";
    note.style.marginTop = "14px";
    root.appendChild(note);
  };

  /* ================= Q8 ================= */
  W["35years"] = function (root) { root.appendChild(QH.statRow([["35", "năm (1991 – 2026)", null], ["0", "cuộc chiến tranh trực tiếp quy mô lớn giữa sáu chủ thể được xét", null], ["5", "đặc điểm cụ thể của mâu thuẫn", null], [String(window.MAPHOTSPOTS.length), "điểm nóng trên bản đồ", null]])); };
  W["conflict-features"] = function (root, qd) {
    var g = el("div", "grid g2");
    qd.features.forEach(function (f) { g.appendChild(el("div", "card", '<div class="c-tag">' + f.tag + "</div><h4>" + f.n + "</h4>" + ul(f.pts))); });
    root.appendChild(g);
  };
  W.ladder = function (root, qd) {
    var rows = qd.ladder; // index 0 = ít thù địch nhất
    var wrap = el("div", "ladder-wrap");
    var lad = el("div", "ladder");
    var det = el("div", "sd-detail");
    var btns = [];
    for (var i = rows.length - 1; i >= 0; i--) {
      (function (r, idx) {
        var level = idx + 1;
        var marker = r.stop ? "▲" : idx === 4 ? "↔" : level;
        var b = el("button", "rung lv-" + level + (r.stop ? " stop" : ""), '<span class="rung-lv">' + marker + "</span><span class='rung-n'>" + esc(r.n) + "</span>");
        b.style.marginLeft = (rows.length - 1 - idx) * 3 + "%";
        b.addEventListener("click", function () {
          btns.forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on");
          det.innerHTML = "<div class='sd-title'>" + r.n + "</div><p class='small'>" + r.d + "</p><div class='callout" + (r.stop ? " amberc" : "") + "'><b>Ví dụ:</b> " + r.ex + "</div>";
        });
        btns.push(b); lad.appendChild(b);
      })(rows[i], i);
    }
    wrap.appendChild(lad); wrap.appendChild(det);
    root.appendChild(wrap);
    if (btns[4]) btns[4].click();
  };

  /* ================= Q9 ================= */
  W.party = function (root, qd) {
    var g = el("div", "grid g3");
    qd.party.forEach(function (p, i) {
      g.appendChild(el("div", "term-box party", '<div class="corner"></div><div class="sec-tag">' + p[0].toUpperCase() + '</div><p class="small">' + p[1] + "</p>"));
    });
    root.appendChild(g);
    var trend = el("div", "trend");
    trend.innerHTML = '<div class="trend-l">XU HƯỚNG</div><div class="trend-bar"><div>HỢP TÁC</div><div class="trend-mid">VỪA HỢP TÁC VỪA CẠNH TRANH</div><div>CẠNH TRANH GAY GẤT HƠN</div></div><div class="trend-arrow">&#9654; từ Đại hội XII &#8594; XIII &#8594; XIV: cùng ghi nhận “vừa hợp tác vừa cạnh tranh”, mức độ cạnh tranh tăng dần</div>';
    root.appendChild(trend);
  };
  W.twothresholds = function (root, qd) {
    var wrap = el("div", "twothr");
    var col = el("div", "ladder");
    var det = el("div", "sd-detail");
    var btns = [];
    function btn(label, cls, data) {
      var b = el("button", "rung " + cls, '<span class="rung-n">' + label + "</span>");
      b.addEventListener("click", function () { btns.forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); det.innerHTML = data; });
      btns.push(b); col.appendChild(b);
      return b;
    }
    col.appendChild(el("div", "thr-line", "▲ NGƯỠNG LIÊN MINH · nhiều đối tác mới còn dè dặt"));
    qd.coopScale.forEach(function (r, i) { btn(r[0], "coop", "<div class='sd-title'>" + r[0] + "</div><p class='small'>" + r[1] + "</p><div class='callout'><b>Ví dụ:</b> " + r[2] + "</div>" + (i === 0 ? '<p class="alliance-note">Trong phạm vi sáu chủ thể đang xét, sau Chiến tranh Lạnh chưa hình thành liên minh phòng thủ chính thức mới giữa các nước lớn này. NATO mở rộng thành viên nhưng vẫn là liên minh có từ năm 1949. Bộ Tứ là cơ chế hợp tác. Điều 9 của hiệp ước Nga – Trung Quốc năm 2001 quy định tham vấn khi có đe dọa an ninh.' + QH.cite(DOCUMENTS.alliance,"Đối chiếu cam kết") + '</p>' : '')); });
    col.appendChild(el("div", "thr-mid", "VÙNG ĐAN XEN — nơi hầu hết các cặp quan hệ vận hành"));
    var conf = window.QDATA[8].ladder.filter(r=>!r.stop).map(r=>[r.n,r.d,r.ex]);
    conf.forEach(function (r, i) { btn(r[0], "conf c" + i, "<div class='sd-title'>" + r[0] + "</div><p class='small'>" + r[1] + "</p><div class='callout'><b>Ví dụ:</b> " + r[2] + "</div>"); });
    col.appendChild(el("div", "thr-line down", "NGƯỠNG CHIẾN TRANH TRỰC TIẾP QUY MÔ LỚN &#9660;"));
    wrap.appendChild(col); wrap.appendChild(det);
    root.appendChild(wrap);
    btns[0].click();
  };
  W.twogoals = function (root) {
    var g = el("div", "grid g2");
    g.appendChild(el("div", "term-box", '<div class="corner"></div><h4 class="red">&#9888; ĐỐI THỦ</h4><p class="small">Cạnh tranh vị thế, quyền đặt luật chơi, sức ảnh hưởng <b>=&gt; kéo quan hệ về phía xung đột</b>.</p>'));
    g.appendChild(el("div", "term-box", '<div class="corner"></div><h4 class="hl">&#9678; ĐỒNG QUẢN TRỊ</h4><p class="small">Tránh chiến tranh toàn cầu, kiểm soát khủng hoảng, giữ luật chơi chung <b>=&gt; kéo quan hệ về phía hợp tác</b>.</p>'));
    root.appendChild(g);
  };
  W["issue-matrix"] = function (root) {
    var pairs = window.PAIRS.filter(function (p) { return ["us-cn", "us-ru", "us-eu", "ru-eu", "us-in"].indexOf(p.id) !== -1; });
    root.appendChild(QH.selectDetail(pairs, function (det, p) {
      det.innerHTML = "<div class='sd-title'>" + p.name + "</div><div class='grid g2'>" +
        "<div class='term-box'><h4 class='hl'>HỢP TÁC</h4>" + ul(p.coop) + "</div>" +
        "<div class='term-box'><h4 class='amber'>MÂU THUẪN</h4>" + ul(p.conf) + "</div></div>" + QH.pairEvidence(p,2);
    }, { cls: "sd-4" }));
  };
  W.tiers = function (root, qd) {
    var wrap = el("div", "tiers");
    var widths = [100, 82, 64, 46];
    qd.tiers.forEach(function (t, i) {
      var row = el("div", "tier", '<div class="tier-lbl">' + t[0] + "</div><div class='tier-body'><b>" + t[1] + "</b><span class='muted'> — " + t[2] + "</span></div>");
      row.style.width = widths[i] + "%";
      row.style.marginLeft = (100 - widths[i]) / 2 + "%";
      wrap.appendChild(row);
    });
    root.appendChild(wrap);
    root.appendChild(el("p", "muted small", "Từ trên xuống: toàn cầu &#8594; theo nhóm &#8594; khu vực &#8594; tiểu đa phương."));
  };
  W.pairs = function (root, options) {
    var pairs = options?.focusPower ? window.PAIRS.filter(p=>p.a===options.focusPower||p.b===options.focusPower) : window.PAIRS, cur = 0, per = 2;
    var PER = ["1991–2000", "2001–2008", "Từ 2008"];
    var NAME = { "-2": "XUNG ĐỘT CHI PHỐI", "-1": "THIÊN XUNG ĐỘT", "0": "VỪA HỢP TÁC VỪA XUNG ĐỘT", "1": "THIÊN HỢP TÁC", "2": "HỢP TÁC CHẶT" };
    var wrap = el("div", "pairx");
    var chips = el("div", "chips"), pers = el("div", "tabs"), body = el("div", "pair-body");
    var pbtns = [], tbtns = [];
    pairs.forEach(function (p, i) {
      var b = el("button", "chip click", p.name);
      b.addEventListener("click", function () { cur = i; render(); });
      pbtns.push(b); chips.appendChild(b);
    });
    PER.forEach(function (t, i) {
      var b = el("button", "tab-btn", t);
      b.addEventListener("click", function () { per = i; render(); });
      tbtns.push(b); pers.appendChild(b);
    });
    wrap.appendChild(chips); wrap.appendChild(pers); wrap.appendChild(body);
    function render() {
      pbtns.forEach(function (b, i) { b.classList.toggle("on", i === cur); });
      tbtns.forEach(function (b, i) { b.classList.toggle("active", i === per); });
      var p = pairs[cur], sc = p.score[per];
      body.innerHTML = '<div class="thermo"><div class="thermo-track"><div class="thermo-pin ' + (sc >= 1 ? "ok" : sc <= -1 ? "no" : "") + '" style="left:' + ((2 - sc) * 25) + '%"></div></div><div class="thermo-lbl"><span>HỢP TÁC</span><span>ĐAN XEN</span><span>XUNG ĐỘT</span></div></div>' +
        '<div class="pair-verdict ' + (sc >= 1 ? "ok" : sc <= -1 ? "no" : "") + '">' + NAME[String(sc)] + "</div>" +
        "<p class='small'>" + p.sum[per] + QH.eventEvidence(p,per) + "</p>" + QH.pairEvidence(p,per) +
        '<div class="grid g2"><div class="term-box"><h4 class="hl">MẶT HỢP TÁC</h4>' + ul(p.coop) + '</div><div class="term-box"><h4 class="amber">MẶT MÂU THUẪN</h4>' + ul(p.conf) + "</div></div>";
    }
    root.appendChild(wrap);
    render();
  };

  /* ================= Q10 ================= */
  W["impact-matrix"] = function (root, qd) {
    qd.impacts.forEach(function (im) {
      var box = el("div", "impact");
      box.appendChild(el("h3", "sub", im.k));
      var bar = el("div", "tabs"), pane = el("div", "impact-pane");
      var bpos = el("button", "tab-btn active", "MẶT TÍCH CỰC");
      var bneg = el("button", "tab-btn", "MẶT TIÊU CỰC");
      function show(pos) {
        bpos.classList.toggle("active", pos); bneg.classList.toggle("active", !pos);
        pane.innerHTML = (pos ? im.pos : im.neg).map(function (r) { return "<div class='impact-item " + (pos ? "ok" : "no") + "'><b>" + r[0] + "</b><p class='small'>" + r[1] + "</p></div>"; }).join("");
      }
      bpos.addEventListener("click", function () { show(true); });
      bneg.addEventListener("click", function () { show(false); });
      bar.appendChild(bpos); bar.appendChild(bneg);
      box.appendChild(bar); box.appendChild(pane);
      if (im.media && (im.media[0] === "vid" || im.media[0] === "img")) box.appendChild(QH.mediaGrid([im.media]));
      root.appendChild(box);
      show(true);
    });
  };
  W.balance = function (root, qd) {
    root.appendChild(el("p","muted small","Thanh trượt minh họa một kịch bản. Độ dài các thanh biểu thị xu hướng giả định. Mức độ tác động thực tế còn tùy lĩnh vực và lựa chọn của các bên."));
    var B = qd.balance, wrap = el("div", "balance");
    wrap.innerHTML = '<div class="bal-lbl"><span>THIÊN HỢP TÁC</span><span class="muted">Kéo thanh trượt</span><span>THIÊN ĐỐI ĐẦU</span></div><input type="range" min="0" max="100" value="40" class="bal-range" aria-label="Mức độ đối đầu giữa các nước lớn"><div class="bal-row"><div class="bal-name">Hàng hóa công <span class="muted small">(ổn định, thể chế, thị trường mở)</span></div><div class="bar"><div class="bar-fill ok"></div></div></div><div class="bal-row"><div class="bal-name">Phân mảnh và bất ổn <span class="muted small">(bảo hộ, phân tuyến, chạy đua)</span></div><div class="bar"><div class="bar-fill no"></div></div></div><ul class="bal-list"></ul>';
    var range = $(".bal-range", wrap), fills = $$(".bar-fill", wrap), list = $(".bal-list", wrap);
    function upd() {
      var v = Number(range.value);
      fills[0].style.width = (100 - v) + "%";
      fills[1].style.width = v + "%";
      list.innerHTML = (v < 35 ? B.low : v < 65 ? B.mid : B.high).map(function (x) { return "<li>" + x + "</li>"; }).join("");
    }
    range.addEventListener("input", upd);
    root.appendChild(wrap);
    upd();
  };
  W.vietnam = function (root, qd) {
    var V = qd.vietnam, g = el("div", "grid g3");
    g.appendChild(el("div", "term-box", '<div class="corner"></div><h4 class="amber">THÁCH THỨC</h4>' + ul(V.thach)));
    g.appendChild(el("div", "term-box", '<div class="corner"></div><h4 class="hl">CƠ HỘI</h4>' + ul(V.coho)));
    g.appendChild(el("div", "term-box", '<div class="corner"></div><h4 class="cyan">PHƯƠNG CHÂM VÀ BƯỚC CỤ THỂ</h4>' + ul(V.phuongcham)));
    root.appendChild(g);
    root.appendChild(el("p", "muted small", "Số liệu về đối tác chiến lược toàn diện tính đến giữa năm 2025."));
  };
})();
