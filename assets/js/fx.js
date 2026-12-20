/* ===== fx.js — 展示型动效层（约 5KB，全部 rAF / IntersectionObserver，不阻塞首屏） ===== */
(function () {
  'use strict';
  var d = document;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer:fine)').matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };

  /* ---------- 装饰层：噪点 + 栅格 ---------- */
  var grain = d.createElement('div'); grain.className = 'fx-grain'; grain.setAttribute('aria-hidden', 'true');
  var lines = d.createElement('div'); lines.className = 'fx-lines'; lines.setAttribute('aria-hidden', 'true');
  d.body.appendChild(lines); d.body.appendChild(grain);

  /* ---------- 逐字揭示 ---------- */
  function splitNode(node) {
    var out = [];
    Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
      if (ch.nodeType === 3) {
        var txt = ch.nodeValue;
        if (!txt.trim()) { out.push(d.createTextNode(txt)); return; }
        var buf = '';
        for (var i = 0; i < txt.length; i++) {
          var c = txt[i];
          if (/\s/.test(c)) { buf += c; continue; }
          if (buf) { out.push(d.createTextNode(buf)); buf = ''; }
          var sp = d.createElement('span'); sp.className = 'fx-ch'; sp.textContent = c;
          out.push(sp);
        }
        if (buf) out.push(d.createTextNode(buf));
      } else if (ch.nodeType === 1) {
        out = out.concat([ch]);
      } else {
        out.push(ch);
      }
    });
    return out;
  }

  function prep(el) {
    if (!el || el.__fx) return;
    el.__fx = 1;
    var kids = splitNode(el);
    el.innerHTML = '';
    kids.forEach(function (k) { el.appendChild(k); });
    var chs = $$('.fx-ch', el);
    if (!chs.length) return;
    chs.forEach(function (c, i) { c.style.setProperty('--i', i); });
    el.classList.add('fx-split');
    // 父级行内已有动画的，直接放行
    if (el.closest('.reveal') && !el.closest('.reveal').classList.contains('in')) {
      el.classList.add('fx-in'); // reveal 负责整体，字符不再二次延迟
    }
  }

  var splitTargets = $$('.sec-title, .case-title, .h2, .about-line');
  if (!reduce) splitTargets.forEach(prep);

  /* ---------- hero 名字：整行遮罩上升 ---------- */
  var heroLines = $$('.hero-name > *');
  if (heroLines.length && !reduce) {
    heroLines.forEach(function (el, i) {
      el.classList.add('fx-rise');
      setTimeout(function () { el.classList.add('fx-in'); }, 120 + i * 110);
    });
  }

  /* ---------- 进场观察 ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('fx-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });

  splitTargets.forEach(function (el) { if (el.classList.contains('fx-split')) io.observe(el); });
  $$('.sec-head .rule, .hr, .foot .ln, .fx-rule').forEach(function (el) {
    el.classList.add('fx-rule'); io.observe(el);
  });

  /* ---------- 卡片 3D 倾斜 + 光斑 ---------- */
  if (fine && !reduce) {
    $$('.card').forEach(function (card) {
      var spot = d.createElement('span'); spot.className = 'fx-spot'; card.appendChild(spot);
      card.classList.add('fx-tilt');
      var raf = null, tx = 0, ty = 0;
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        tx = (py - 0.5) * -5.2;  // rotateX
        ty = (px - 0.5) * 6.4;   // rotateY
        card.classList.add('fx-live');
        if (!raf) raf = requestAnimationFrame(function () {
          raf = null;
          card.style.transform = 'perspective(1200px) rotateX(' + tx.toFixed(2) + 'deg) rotateY(' + ty.toFixed(2) + 'deg) translateZ(0)';
        });
      }, { passive: true });
      card.addEventListener('pointerleave', function () {
        card.classList.remove('fx-live');
        card.style.transform = '';
      });
    });
  }

  /* ---------- 磁性按钮 ---------- */
  if (fine && !reduce) {
    $$('.btn').forEach(function (b) {
      b.classList.add('fx-mag');
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.16;
        var y = (e.clientY - r.top - r.height / 2) * 0.22;
        b.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      }, { passive: true });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- 数字滚动 ---------- */
  function countUp(el) {
    if (el.__cnt) return;
    el.__cnt = 1;
    var raw = el.textContent.trim();
    var m = raw.match(/^([^\d]*)(\d[\d,]*)(.*)$/);
    if (!m) return;
    var pre = m[1], num = parseInt(m[2].replace(/,/g, ''), 10), post = m[3];
    var start = performance.now(), dur = 1100;
    el.classList.add('fx-num');
    (function tick(t) {
      var p = Math.min(1, (t - start) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(num * e) + post;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }
  var ioNum = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); ioNum.unobserve(e.target); } });
  }, { threshold: 0.6 });
  $$('.stat-n, .hero-stats .n').forEach(function (el) { ioNum.observe(el); });

  /* ---------- 走马灯：滚得快，跑得快 ---------- */
  var track = $('#mqTrack');
  if (track && !reduce) {
    var last = scrollY, vel = 0, base = 64, cur = base;
    addEventListener('scroll', function () {
      vel = Math.min(26, Math.abs(scrollY - last)); last = scrollY;
    }, { passive: true });
    (function loop() {
      vel *= 0.94;
      var target = Math.max(26, base - vel * 1.6);
      cur += (target - cur) * 0.08;
      track.style.animationDuration = cur.toFixed(1) + 's';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- 鼠标经过图片时的一点点推进（不改变裁切） ---------- */
  if (fine && !reduce) {
    $$('.card-media figure').forEach(function (f) {
      f.addEventListener('pointerenter', function () { f.style.zIndex = 3; });
      f.addEventListener('pointerleave', function () { f.style.zIndex = ''; });
    });
  }
})();
