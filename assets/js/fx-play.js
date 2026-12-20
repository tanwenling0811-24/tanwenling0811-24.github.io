/* ===== fx-play.js — 模块化导航、手写体、可播放预览、三个彩蛋 ===== */
(function () {
  'use strict';
  var d = document;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };

  /* ---------- 1. 导航：PROJECTS / INTERACTIONS / ANIMATIONS / SKILLS ---------- */
  var MODS = {
    '#work': ['PROJECTS', '项目', '六个项目 · 五种能力'],
    '#process': ['INTERACTIONS', '交互', '三个案子 · 完整过程'],
    '#film': ['ANIMATIONS', '动效', '两支短片 · 分镜到成片'],
    '#about': ['SKILLS', '能力', '工具、方法、交付物'],
    '#contact': ['CONTACT', '联系', '邮箱 · PDF · 在线版']
  };
  $$('.nav-links a').forEach(function (a) {
    var key = (a.getAttribute('href') || '').trim();
    var m = MODS[key];
    if (!m) return;
    a.innerHTML = '<span class="nv"><i><b>' + m[0] + '</b> ' + m[1] + '</i><i>' + m[2] + '</i></span>';
    a.setAttribute('data-mod', key.replace('#', ''));
    a.setAttribute('aria-label', m[1] + ' · ' + m[2]);
  });

  /* ---------- 2. 手写体 Portfolio + 像素方块 ---------- */
  var eye = $('.hero-head .eyebrow');
  if (eye && eye.firstChild && eye.firstChild.nodeType === 3) {
    var txt = eye.firstChild.nodeValue;
    var idx = txt.indexOf('·');
    if (idx > -1) {
      var head = txt.slice(0, idx).trim();
      var rest = txt.slice(idx);
      eye.firstChild.nodeValue = '';
      var sp = d.createElement('span');
      sp.className = 'script';
      sp.textContent = head;
      eye.insertBefore(sp, eye.firstChild);
      eye.insertBefore(d.createTextNode(rest.replace(/^·\s*/, '')), sp.nextSibling);
    }
  }

  var px = d.createElement('span');
  px.className = 'px';
  px.setAttribute('role', 'button');
  px.setAttribute('tabindex', '0');
  px.setAttribute('aria-label', '装饰方块，点一下有东西');
  var order = [1, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0];
  for (var i = 0; i < 15; i++) {
    var s = d.createElement('span');
    if (order[i]) s.className = 'on';
    px.appendChild(s);
  }
  if (eye) eye.appendChild(px);

  /* 彩蛋 01：点像素块 */
  var egg1 = d.createElement('p');
  egg1.className = 'egg';
  egg1.innerHTML = '<b>彩蛋 01</b> — 这套版式是按 3369×4491 的画布一格一格对齐的；像素块是我给自己留的标尺。';
  var eggRow = d.createElement('div');
  eggRow.className = 'egg-row';
  eggRow.appendChild(egg1);
  if (eye && eye.parentNode) eye.parentNode.appendChild(eggRow);

  function hitPx() {
    if (reduce) { egg1.classList.toggle('on'); return; }
    px.classList.add('fx-hit');
    $$('span', px).forEach(function (b, k) { setTimeout(function () { b.style.transform = ''; }, 260 + k * 22); });
    setTimeout(function () { px.classList.remove('fx-hit'); }, 720);
    egg1.classList.toggle('on');
  }
  px.addEventListener('click', hitPx);
  px.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hitPx(); } });

  /* ---------- 3. 缩略图媒介标签（多媒介混排的读法） ---------- */
  function label(src) {
    var n = (src || '').split('/').pop().replace('.webp', '');
    if (/^xm-char/.test(n)) return '字体海报';
    if (/strategy/.test(n)) return '策略';
    if (/grid|colour/.test(n)) return '规范';
    if (/^xm-mock/.test(n)) return '落地延展';
    if (/^xm-cover/.test(n)) return '提案封面';
    if (/banmu-0?2|banmu-0?3/.test(n)) return '主视觉';
    if (/banmu-04|banmu-05/.test(n)) return '概念 / IP';
    if (/banmu-06|banmu-07|banmu-08/.test(n)) return '制图 / 字体';
    if (/banmu-09|banmu-12/.test(n)) return '物料';
    if (/banmu-13/.test(n)) return '空间';
    if (/banmu-14|banmu-15/.test(n)) return '样机';
    if (/arong-basic/.test(n)) return '三视图';
    if (/arong-proposal/.test(n)) return '提案板';
    if (/ip-board/.test(n)) return 'IP 板';
    if (/dieline|material|panel|finish/.test(n)) return '包装结构';
    if (/nova-0?1|positioning/.test(n)) return '品牌策略';
    if (/nova-0?3|logo/.test(n)) return '标志';
    if (/nova-0?4|colour/.test(n)) return '色彩';
    if (/nova-0?6|type/.test(n)) return '字体';
    if (/nova-1[0-4]|packaging|retail|series/.test(n)) return '结构 / 场景';
    if (/^dgr|^forest/.test(n)) return '分镜 / 美术';
    if (/^press/.test(n)) return '官方内容';
    return '作品';
  }
  if (matchMedia('(pointer:fine)').matches) {
    $$('.card-media figure img').forEach(function (img) {
      var f = img.closest('figure');
      if (!f || f.querySelector('.media-badge')) return;
      var b = d.createElement('span');
      b.className = 'media-badge';
      b.textContent = label(img.getAttribute('src'));
      f.appendChild(b);
    });
  }

  /* ---------- 4. 影像卡：悬停静音预览 ---------- */
  $$('[data-video]').forEach(function (box) {
    var v = $('video', box);
    if (!v) return;
    box.addEventListener('pointerenter', function () {
      if (box.classList.contains('playing')) return;
      box.classList.add('preview');
      v.muted = true;
      var p = v.play();
      if (p && p.catch) p.catch(function () { });
    });
    box.addEventListener('pointerleave', function () {
      box.classList.remove('preview');
      if (box.classList.contains('playing')) return;
      v.pause();
    });
  });

  /* ---------- 4b. 作品区手写 Contents ---------- */
  var workEye = $('#work .sec-head .eyebrow');
  if (workEye && workEye.parentNode) {
    var cs = d.createElement('div');
    cs.className = 'contents-script';
    var csTxt = d.createElement('span');
    csTxt.className = 'script';
    csTxt.textContent = 'Contents';
    cs.appendChild(csTxt);
    workEye.parentNode.insertBefore(cs, workEye);
  }

  /* ---------- 5. 停留彩蛋：作者注 ---------- */
  var NOTES = {
    '01': '半亩茶的斗笠小雀，第一版喙是朝左的；朝右之后，整张脸才像在迎客。',
    '02': 'NOVA 的盒盖留的那道缝，不是设计感——是给产线留的抓取位。',
    '03': '九个字里「腾」改到第七版，因为前六版的马腿和集美塔打架。',
    '04': '阿绒的九种表情里，只有一个是我照着自己加班时的脸画的。',
    '05': '水宝的三视图定完才发现，抱枕尺寸决定了它的头身比。'
  };
  $$('.card').forEach(function (card) {
    var idx = card.querySelector('.card-idx');
    if (!idx) return;
    var key = (idx.textContent || '').trim();
    var text = NOTES[key];
    if (!text) return;
    var pop = d.createElement('div');
    pop.className = 'note-pop';
    pop.innerHTML = '<b>停留 · 作者注</b>' + text;
    card.appendChild(pop);
    var t = null;
    card.addEventListener('pointerenter', function () {
      if (matchMedia('(pointer:coarse)').matches) return;
      t = setTimeout(function () { pop.classList.add('on'); }, 2600);
    });
    card.addEventListener('pointerleave', function () {
      clearTimeout(t); pop.classList.remove('on');
    });
  });

  /* ---------- 6. 彩蛋 02：钢笔尖点三下 ---------- */
  var nib = $('.hero-obj');
  if (nib) {
    var hits = 0, t2 = null;
    nib.style.cursor = 'pointer';
    nib.addEventListener('click', function () {
      hits++;
      clearTimeout(t2);
      t2 = setTimeout(function () { hits = 0; }, 1400);
      nib.style.transition = 'transform 1.1s cubic-bezier(.16,.84,.24,1)';
      nib.style.transform = 'rotate(' + (hits * 120) + 'deg)';
      if (hits >= 3) {
        hits = 0;
        nib.style.transform = 'rotate(720deg) scale(1.06)';
        setTimeout(function () { nib.style.transform = ''; }, 1200);
        if (window.__toast) window.__toast('彩蛋 02 — 笔尖是 3D 渲染后自己抠的，高光那圈没舍得修');
      }
    });
  }

  /* ---------- 7. 彩蛋 03：在首屏连按 5 次 B ---------- */
  var keys = '';
  addEventListener('keydown', function (e) {
    keys = (keys + (e.key || '').toLowerCase()).slice(-5);
    if (keys === 'banmu') {
      d.documentElement.style.setProperty('--accent', '#1E3A31');
      if (window.__toast) window.__toast('彩蛋 03 — 换成了半亩茶的深苔绿，刷新即还原');
    }
  });
  /* ---------- 8. 图片加载态（Uiverse: roroland / curly-stingray-36） ---------- */
  (function imgLoader () {
    var SEL = '.card-media img, .film-strip img, .post-media img, .stage-media img, .mq-item img';
    var imgs = $$(SEL);
    if (!imgs.length) return;

    function makeMask (img) {
      var host = img.parentElement;
      if (!host) return null;
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      var m = d.createElement('div');
      m.className = 'uv-loading';
      m.innerHTML = '<div class="uv-loader"><p class="uv-text">loading</p></div>';
      host.appendChild(m);
      return m;
    }
    function settle (img, mask) {
      mask.classList.add('gone');
      setTimeout(function () { if (mask.parentNode) mask.parentNode.removeChild(mask); }, 620);
    }
    function watch (img) {
      if (img.dataset.uvSkinned) return;
      img.dataset.uvSkinned = '1';
      if (img.complete && img.naturalWidth) return;      // 已在缓存里，不闪加载层
      var mask = makeMask(img);
      if (!mask) return;
      var done = function () { settle(img, mask); };
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    }

    if (!('IntersectionObserver' in window)) { imgs.forEach(watch); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { watch(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: '300px' });
    imgs.forEach(function (i) { io.observe(i); });
  })();
  /* ---------- 9. 封面环：点击跳到对应项目卡（Uiverse: ilkhoeri / swift-panda-38） ---------- */
  (function coverRing () {
    var ring = $('.uv-ring');
    if (!ring) return;
    ring.addEventListener('click', function (e) {
      var a = e.target.closest('.uv-ring-card');
      if (!a) return;
      e.preventDefault();
      var key = a.getAttribute('data-goto');
      var card = $('.work-grid .card[data-gallery="' + key + '"]');
      if (!card) return;
      card.scrollIntoView({ block: 'center', behavior: 'smooth' });
      card.classList.add('uv-flash');
      setTimeout(function () { card.classList.remove('uv-flash'); }, 1300);
    });
  })();
  /* ---------- 10. 首屏开场：名字撑满一行 + 主体随光标磁吸 ---------- */
  (function heroOpening () {
    var name = $('.hero-name');
    var wrap = $('.hp-name-wrap');
    function fitName () {
      if (!name || !wrap) return;
      var ws = $$('.hero-name > .w', name);
      if (!ws.length) return;
      var mobile = innerWidth < 761;
      var target = wrap.clientWidth - 4;
      var cap = mobile ? 96 : 320;

      function lineWidth (w) {
        var rng = document.createRange();
        rng.selectNodeContents(w);
        return rng.getBoundingClientRect().width;
      }
      function contentWidth () {
        if (mobile) {
          var max = 0;
          ws.forEach(function (w) { var v = lineWidth(w); if (v > max) max = v; });
          return max;
        }
        var first = ws[0].getBoundingClientRect();
        var last = ws[ws.length - 1].getBoundingClientRect();
        return last.right - first.left;
      }

      // 字体宽度非线性可预估，先按 100px 估一次，再迭代收敛两次
      var size = cap;
      name.style.fontSize = size + 'px';
      var w = contentWidth();
      if (!w) return;
      if (w > target) size = Math.min(cap, size * target / w);
      name.style.fontSize = size.toFixed(2) + 'px';
      for (var i = 0; i < 2; i++) {
        var now = contentWidth();
        if (!now || Math.abs(now - target) < 1.5) break;
        size = Math.min(cap, size * target / now);
        name.style.fontSize = size.toFixed(2) + 'px';
      }
    }
    fitName();
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(fitName);
    var t = null;
    addEventListener('resize', function () {
      clearTimeout(t); t = setTimeout(fitName, 140);
    }, { passive: true });

    var obj = $('#hpObj');
    if (!obj) return;
    var glare = $('.hp-glare', obj);
    if (reduce || !matchMedia('(pointer:fine)').matches) return;
    var raf = null, tx = 0, ty = 0, rx = 0, ry = 0;
    addEventListener('pointermove', function (e) {
      var r = obj.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (r.width / 2 + 300)));
      var ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (r.height / 2 + 300)));
      tx = nx * 18; ty = ny * 16; ry = nx * 9; rx = -ny * 7;
      if (glare) {
        glare.style.setProperty('--gx', (50 + nx * 26).toFixed(1) + '%');
        glare.style.setProperty('--gy', (42 + ny * 24).toFixed(1) + '%');
      }
      if (!raf) raf = requestAnimationFrame(function () {
        raf = null;
        obj.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) rotateX(' +
          rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      });
    }, { passive: true });
  })();
})();
