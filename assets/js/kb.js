/* TANG WENLIN · portfolio 2026 — interaction layer
   Palette / type system after the Kerbside build brief (Uiverse.io elements
   adapted: shy-sloth-91 button, afraid-sheep-52 stripe pattern). */

(function () {
  'use strict';
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var vw = window.innerWidth, vh = window.innerHeight;
  var root = document.documentElement;

  /* ---------------------------------------------------------------- fit -- */
  function isMobile() { return window.innerWidth <= 899; }

  function fit() {
    vw = window.innerWidth; vh = window.innerHeight;
    if (isMobile()) { root.style.setProperty('--u', '1'); return; }
    var u = Math.min(vw / 1440, vh / 900);
    u = Math.max(0.5, Math.min(2.2, u));
    root.style.setProperty('--u', String(u));
  }

  function fitHero() {
    var h1 = document.querySelector('.h1');
    var l1 = document.querySelector('.h1 .l1 .sc');
    var l2 = document.querySelector('.h1 .l2 .sc');
    if (!h1 || !l1 || !l2) return;
    if (isMobile()) { root.style.removeProperty('--hs'); return; }
    /* 直接量两行字的真实关系：中间至少留出 GAP，右边不许越界。
       之前用的是写死 1440 的宽度，窄一点的窗口两行就会压在一起。
       GAP 给到 200，两行不顶到边缘，四周留出呼吸，字也自然收小一档。 */
    var GAP = 56;
    function fits(size) {
      root.style.setProperty('--hs', size + 'px');
      var a = l1.getBoundingClientRect(), b = l2.getBoundingClientRect();
      /* 第 2 行是贴右对齐的，右边距天然固定；只需保证两行之间留出空隙 */
      return (b.left - a.right) >= GAP;
    }
    var lo = 40, hi = Math.max(120, Math.min(246, window.innerWidth * 0.2));
    for (var k = 0; k < 12; k++) {
      var mid = (lo + hi) / 2;
      if (fits(mid)) { lo = mid; } else { hi = mid; }
    }
    root.style.setProperty('--hs', (Math.floor(lo * 10) / 10) + 'px');
  }

  /* ------------------------------------------------------------ lightbox -- */
  var IMG = 'assets/img/';
  var GAL = {
    banmu: ['banmu-01-cover', 'banmu-02-kv-hills', 'banmu-03-kv-sign', 'banmu-04-about', 'banmu-05-ip',
      'banmu-06-grid', 'banmu-07-contrast', 'banmu-08-type', 'banmu-09-cards', 'banmu-12-gift',
      'banmu-13-space', 'banmu-14-mockups', 'banmu-15-posters'],
    xm: ['xm-cover', 'xm-brief', 'xm-strategy', 'xm-nine9',
      'xm-char-fu', 'xm-char-lu', 'xm-char-cai', 'xm-char-shun', 'xm-char-wen', 'xm-char-fa',
      'xm-char-chi', 'xm-char-teng', 'xm-char-jun',
      'xm-anatomy', 'xm-colour', 'xm-type', 'xm-grid', 'xm-rules',
      'xm-mock-1', 'xm-mock-2', 'xm-mock-3', 'xm-roadmap', 'xm-route'],
    nova: ['nova-01-overview', 'nova-02-positioning', 'nova-03-logo', 'nova-04-colour', 'nova-05-logo-rules',
      'nova-06-type', 'nova-07-applications', 'nova-08-packaging', 'nova-09-material', 'nova-10-dieline',
      'nova-11-panel', 'nova-12-finish', 'nova-13-series', 'nova-14-retail',
      'nova-detail-1', 'nova-detail-2', 'nova-detail-3', 'nova-detail-4', 'nova-detail-5', 'nova-detail-6'],
    arong: ['arong-summary', 'arong-01', 'arong-02', 'arong-03', 'arong-04', 'arong-05',
      'arong-06', 'arong-07', 'arong-goods'],
    shuibao: ['ip-board'],
    film: ['dgr-char', 'dgr-board1', 'dgr-board2', 'dgr-art1', 'dgr-art3', 'dgr-art4', 'dgr-scene1',
      'dgr-scene2', 'forest-char', 'forest-board1', 'forest-board2', 'forest-art2', 'forest-scene1'],
    press: ['press-1', 'press-2', 'press-3', 'press-4']
  };
  var NAMES = {
    banmu: '半亩茶 BANMU TEA', xm: '一城九福 CITY OF NINE', nova: 'NOVA 品牌与包装',
    arong: '阿绒 A RONG', shuibao: '景田水宝 GANTEN', film: '泡泡玛特短片 ×2', press: '官方视频号 · 已发布'
  };
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lbImg');
  var lbNum = document.getElementById('lbNum');
  var lbTitle = document.getElementById('lbTitle');
  var lbCap = document.getElementById('lbCap');
  var cur = { key: 'banmu', i: 0 };

  function render() {
    var list = GAL[cur.key] || [];
    var name = list[cur.i];
    if (!name) return;
    lb.classList.remove('tall');
    lbImg.src = IMG + name + '.webp';
    lbImg.alt = NAMES[cur.key] + ' ' + (cur.i + 1);
    lbNum.textContent = ('0' + (cur.i + 1)).slice(-2) + ' / ' + ('0' + list.length).slice(-2);
    lbTitle.textContent = NAMES[cur.key];
    lbCap.textContent = '← → 切换 · ESC 关闭';
  }
  /* 超长图（如电商详情页）在灯箱里改成整屏滚动，缩成一条就没法看了 */
  lbImg.addEventListener('load', function () {
    var tall = lbImg.naturalWidth > 0 && lbImg.naturalHeight / lbImg.naturalWidth > 2.4;
    lb.classList.toggle('tall', tall);
  });
  function openLb(key, start) {
    if (!GAL[key]) return;
    cur.key = key; cur.i = Math.max(0, Math.min(GAL[key].length - 1, start || 0));
    render(); lb.classList.add('open'); document.body.classList.add('lock');
  }
  function closeLb() { lb.classList.remove('open'); document.body.classList.remove('lock'); }
  function step(d) {
    var n = GAL[cur.key].length;
    cur.i = (cur.i + d + n) % n; render();
  }
  document.getElementById('lbClose').addEventListener('click', closeLb);
  document.getElementById('lbPrev').addEventListener('click', function () { step(-1); });
  document.getElementById('lbNext').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-gal]');
    if (!t) return;
    e.preventDefault();
    openLb(t.getAttribute('data-gal'), parseInt(t.getAttribute('data-start') || '0', 10));
  });

  /* ------------------------------------------------------------- scroll -- */
  var target = window.scrollY, animating = false, last = window.scrollY;

  function clampY(y) {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return Math.max(0, Math.min(max, y));
  }
  function glideTo(y, instant) {
    target = clampY(y);
    if (instant || RM) { window.scrollTo(0, target); return; }
    if (!animating) { animating = true; requestAnimationFrame(tick); }
  }
  var prevT = 0;
  function tick(t) {
    var now = performance.now();
    var dt = Math.min(0.05, prevT ? (now - prevT) / 1000 : 0.016);
    prevT = now;
    var y = window.scrollY, d = target - y;
    if (Math.abs(d) < 0.6) { animating = false; prevT = 0; window.scrollTo(0, target); return; }
    window.scrollTo(0, y + d * (1 - Math.exp(-6.3 * dt)));
    requestAnimationFrame(tick);
  }
  window.addEventListener('wheel', function (e) {
    if (RM || lb.classList.contains('open')) return;
    if (e.ctrlKey) return;
    if (e.target.closest('.track, .rail')) {
      var el = e.target.closest('.track, .rail');
      if (el.scrollWidth > el.clientWidth && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    }
    e.preventDefault();
    var d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * vh : e.deltaY;
    glideTo(target + d);
  }, { passive: false });

  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (!animating) { target = y; }
    if (Math.abs(y - last) > 0) {
      last = y;
      document.getElementById('nav').classList.toggle('stuck', y > 6);
      scrub(y);
      parallax(y);
    }
  }, { passive: true });

  /* --------------------------------------------------------------- nav -- */
  document.querySelectorAll('.nav a[href^="#"], .hero a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      var el = id && id !== '#' ? document.querySelector(id) : null;
      if (!el) return;
      e.preventDefault();
      document.getElementById('nav').classList.remove('open');
      glideTo(el.getBoundingClientRect().top + window.scrollY - (isMobile() ? 58 : 0));
    });
  });

  var menuBtn = document.getElementById('menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var nav = document.getElementById('nav');
      var on = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  }

  /* ------------------------------------------------- pinned work scrub -- */
  var work = document.getElementById('work');
  var track = document.getElementById('track');
  var wbar = document.getElementById('wbar');
  var shift = 0;

  function measureTrack() {
    if (!work || !track) return;
    if (isMobile()) {
      shift = 0;
      work.style.height = '';
      track.style.transform = '';
      if (wbar) wbar.style.transform = '';
      return;
    }
    var u = parseFloat(getComputedStyle(root).getPropertyValue('--u')) || 1;
    var tw = track.scrollWidth;
    shift = Math.max(0, tw - (1440 - 88)) * u;
    work.style.height = (window.innerHeight + shift) + 'px';
    scrub(window.scrollY);
  }
  function scrub(y) {
    if (!work || !track || isMobile()) return;
    var top = work.getBoundingClientRect().top + window.scrollY;
    var h = work.offsetHeight - window.innerHeight;
    if (h <= 0) return;
    var p = Math.max(0, Math.min(1, (y - top) / h));
    track.style.transform = 'translate3d(' + (-shift * p).toFixed(2) + 'px,0,0)';
    if (wbar) wbar.style.transform = 'scaleX(' + (0.14 + 0.86 * p).toFixed(4) + ')';
    if (wbar && wbar.parentNode) wbar.parentNode.style.setProperty('--wp', p.toFixed(4));
  }
  function parallax(y) {
    var stage = document.getElementById('heroStage');
    if (!stage || isMobile() || RM) return;
    var p = Math.max(0, Math.min(1, y / (window.innerHeight || 1)));
    var h1 = stage.querySelector('.h1');
    var l1 = stage.querySelector('.h1 .l1');
    var l2 = stage.querySelector('.h1 .l2');
    var obj = document.getElementById('heroObj');
    if (h1) h1.style.transform = 'translate3d(0,' + (-p * 46).toFixed(1) + 'px,0)';
    if (l1) l1.style.transform = 'translate3d(' + (-p * 16).toFixed(1) + 'px,0,0)';
    if (l2) l2.style.transform = 'translate3d(' + (p * 16).toFixed(1) + 'px,0,0)';
    if (obj) obj.style.transform = 'translate3d(0,' + (p * 76).toFixed(1) + 'px,0) scale(' + (1 + p * 0.035).toFixed(3) + ')';
  }

  /* drag the horizontal track (desktop: maps to page scroll) */
  if (track) {
    var drag = null, skipClick = false;
    track.addEventListener('pointerdown', function (e) {
      if (isMobile() || e.button !== 0) return;
      drag = { x: e.clientX, y0: window.scrollY, moved: 0 };
      skipClick = false;
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      drag.moved = Math.max(drag.moved, Math.abs(dx));
      if (drag.moved <= 6) return;          /* 小抖动不算拖拽，保留点击 */
      skipClick = true;
      var h = Math.max(1, work.offsetHeight - window.innerHeight);
      glideTo(drag.y0 - dx * (h / Math.max(1, shift)), true);
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      window.addEventListener(ev, function () { drag = null; });
    });
    /* 真拖过之后吞掉这一次 click，避免顺手打开灯箱 */
    track.addEventListener('click', function (e) {
      if (!skipClick) return;
      skipClick = false;
      e.preventDefault();
      e.stopPropagation();
    }, true);
  }

  /* -------------------------------------------------- concave carousel -- */
  /* 参考 React Bits Pro / Concave Carousel：一面绕着观众弯的展墙。
     每张卡按它离中心几张算角度，沿半径 R 的圆弧摆位并向内转，观众站在弧心看得见。 */
  var arc = document.getElementById('arc');
  var arcItems = arc ? [].slice.call(arc.querySelectorAll('.ccv-card')) : [];
  var arcName = document.getElementById('arcName');
  var arcTag = document.getElementById('arcTag');
  var arcGo = document.getElementById('arcGo');
  var arcCount = document.getElementById('arcCount');
  var arcIdx = 0;
  var ARC_STEP = 18;    /* 相邻两张之间的夹角 */
  var ARC_R = 1150;     /* 弧半径：间距够一张卡宽才不会互相压住，两端自然延伸出画面 */
  var arcHover = !window.matchMedia || window.matchMedia('(hover:hover)').matches;
  var arcJustDragged = false;

  function arcLayout() {
    var n = arcItems.length;
    if (!n) return;
    arcItems.forEach(function (card, i) {
      var d = ((i - arcIdx) % n + n) % n;
      if (d > n / 2) d -= n;                  /* 换算成 -2 … 2 的最短距离 */
      var ang = d * ARC_STEP;
      var rad = ang * Math.PI / 180;
      var x = ARC_R * Math.sin(rad);  /* 沿弧横向位置 */
      var z = ARC_R * (Math.cos(rad) - 1);     /* 离中心越远越往后退 */
      card.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' +
        (Math.abs(d) * 5).toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateY(' + ang.toFixed(2) + 'deg)';
      card.style.opacity = (1 - Math.min(0.5, Math.abs(d) * 0.19)).toFixed(2);
      card.style.zIndex = String(20 - Math.abs(d));
      card.classList.toggle('on', d === 0);
      card.setAttribute('aria-current', d === 0 ? 'true' : 'false');
      card.setAttribute('data-d', String(d));
    });
  }

  function arcSelect(i) {
    if (!arcItems.length) return;
    arcIdx = ((i % arcItems.length) + arcItems.length) % arcItems.length;
    arcLayout();
    var on = arcItems[arcIdx];
    if (on) {
      if (arcName) arcName.textContent = on.getAttribute('data-name') || '';
      if (arcTag) arcTag.textContent = on.getAttribute('data-tag') || '';
      if (arcGo) arcGo.textContent = on.getAttribute('data-go') || '';
    }
    if (arcCount) {
      arcCount.textContent = ('0' + (arcIdx + 1)).slice(-2) + ' / ' + ('0' + arcItems.length).slice(-2);
    }
  }

  var downIdx = -1;   /* 指针按下那一刻谁在中间：focus/click 都在 press 之后才发生，只能这样才能判断"点前是不是已经居中" */
  arcItems.forEach(function (card, i) {
    /* 悬停不转墙（鼠标横扫会带着墙乱转），只提亮；点一下才转过去 */
    card.addEventListener('pointerdown', function () { downIdx = arcIdx; });
    card.addEventListener('focus', function () { arcSelect(i); });
    card.addEventListener('click', function (e) {
      if (arcJustDragged) { e.preventDefault(); e.stopPropagation(); return; }
      var wasCentre = i === (downIdx >= 0 ? downIdx : arcIdx);
      downIdx = -1;
      /* 点的不是中间那张，就先把墙转到它那儿；已经在中间的才交给灯箱 */
      if (!wasCentre) {
        e.preventDefault(); e.stopPropagation();
        arcSelect(i);
      }
    });
  });

  /* 按住拖一下也能转墙：鼠标事件挂到文档上，拖出卡片也不会断 */
  var dragOn = false, dragFrom = 0, dragMoved = 0;
  if (arc && arcHover) {
    arc.addEventListener('mousedown', function (e) {
      dragOn = true; dragFrom = e.clientX; dragMoved = 0;
    });
    document.addEventListener('mousemove', function (e) {
      if (dragOn) dragMoved = e.clientX - dragFrom;
    });
    document.addEventListener('mouseup', function () {
      if (dragOn && Math.abs(dragMoved) > 42) {
        arcSelect(arcIdx + (dragMoved < 0 ? 1 : -1));
        arcJustDragged = true;
        setTimeout(function () { arcJustDragged = false; }, 90);
      }
      dragOn = false; dragFrom = 0;
    });
  }
  arcSelect(0);

  /* --------------------------------------------------------- text scatter -- */
  /* From React Bits Pro / Text Scatter - letters scatter, then fall back. */
  var canHover = !window.matchMedia || window.matchMedia('(hover:hover)').matches;
  if (canHover) {
    var SC_SKIP = '.h2cn, small, .h1-hint, .sc-ch';
    function scatterize(node, chars) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var t = n.nodeValue;
          if (!t || !t.trim()) return;                 /* 纯空白节点原样留着 */
          var frag = document.createDocumentFragment();
          Array.prototype.forEach.call(t, function (ch) {
            var it = document.createElement('i');
            it.className = 'sc-ch';
            it.textContent = ch;
            frag.appendChild(it);
            chars.push(it);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) {
          if (n.matches && n.matches(SC_SKIP)) return;  /* 副标、说明小字不拆 */
          scatterize(n, chars);
        }
      });
    }
    document.querySelectorAll('[data-scatter]').forEach(function (el) {
      if (!el.querySelector('.sc-ch')) {
        var seed = [];
        scatterize(el, seed);
        if (!seed.length) return;
      }
      /* 注意：入场遮罩动画会重写这些标题的 innerHTML，所以不能缓存字节点，
         每次悬停都现场取一遍，重建过也照样能散 */
      function kids() { return Array.prototype.slice.call(el.querySelectorAll('.sc-ch')); }
      var timer = null, fs = 0;
      function scatter() {
        clearTimeout(timer);
        var chars = kids();
        if (!chars.length) return;
        fs = parseFloat(getComputedStyle(el).fontSize) || 20;
        var hold = (0.55 + Math.min(0.55, fs / 160)) * 1000;
        /* 中文小标题只轻震；大标题要炸，但位移别超过一个字宽，超过字就散成碎片读不出来了 */
        var amp = fs < 34 ? fs * 0.34 : Math.min(fs * 0.62, 58);
        chars.forEach(function (ch) {
          /* 每个字围着自己原位炸开：横向不乱拉（会像掉字），主要靠上下错落和歪 */
          var dx = (Math.random() * 2 - 1) * amp * 0.12;
          var dy = (Math.random() * 2 - 1) * amp * 0.42;
          var rot = (Math.random() * 2 - 1) * Math.min(16, fs * (fs < 34 ? 0.24 : 0.24));
          ch.style.transitionDuration = (0.22 + Math.min(0.2, fs / 420)).toFixed(2) + 's';
          ch.style.transitionTimingFunction = 'cubic-bezier(.12,.9,.2,1)';
          ch.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) +
            'px) rotate(' + rot.toFixed(1) + 'deg)';
        });
        timer = setTimeout(reset, hold);
      }
      function reset() {
        clearTimeout(timer);
        var back = (0.85 + (fs || 20) / 110).toFixed(2) + 's';
        kids().forEach(function (ch) {
          ch.style.transitionDuration = back;
          ch.style.transitionTimingFunction = 'cubic-bezier(.16,1.12,.3,1)';
          ch.style.transform = '';
        });
      }
      el.addEventListener('mouseenter', scatter);
      el.addEventListener('mouseleave', reset);
      el.addEventListener('focusin', scatter);
      el.addEventListener('focusout', reset);
    });
  }

  /* --------------------------------------------------------------- rail -- */
  document.querySelectorAll('.rail').forEach(function (rail) {
    var key = rail.getAttribute('data-rail');
    var plate = document.querySelector('[data-plate="' + key + '"]');
    if (!plate) return;
    var imgs = plate.querySelectorAll('.frame > img');
    var forEls = plate.querySelectorAll('[data-for]');
    var capNo = plate.querySelector('.cap b');
    var capTx = plate.querySelector('.cap p');
    var btns = rail.querySelectorAll('button');
    function set(i) {
      btns.forEach(function (b, k) { b.classList.toggle('on', k === i); });
      imgs.forEach(function (im, k) { im.classList.toggle('on', k === i); });
      forEls.forEach(function (el) {
        var show = el.getAttribute('data-for').split(',').some(function (v) { return parseInt(v, 10) === i; });
        el.classList.toggle('off', !show);
      });
      var im = imgs[i];
      if (!im) {
        var s6 = plate.querySelector('.frame.six .six-stage img.on');
        if (capNo) capNo.textContent = ('0' + (i + 1)).slice(-2);
        if (capTx) capTx.textContent = (s6 && s6.getAttribute('data-cap')) || '';
        return;
      }
      if (capNo) capNo.textContent = ('0' + (i + 1)).slice(-2);
      if (capTx) capTx.textContent = im.getAttribute('data-cap') || '';
    }
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { set(i); });
    });
    set(0);
  });

  /* ------------------------------------------------------ slant button -- */
  /* 把按钮里的文字拆成单字，hover 时逐字轻抬（原版 Join Button 的字符节奏） */
  document.querySelectorAll('.btn.slant > span').forEach(function (sp) {
    var text = sp.textContent;
    if (!text || sp.querySelector('.ch')) return;
    sp.textContent = '';
    Array.prototype.forEach.call(text, function (c, i) {
      var s = document.createElement('span');
      s.className = 'ch';
      s.style.setProperty('--i', i);
      s.textContent = c === ' ' ? '\u00a0' : c;
      sp.appendChild(s);
    });
  });

  /* -------------------------------------------------------- frame tilt -- */
  var hoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (hoverFine && !RM) {
    document.querySelectorAll('.plate .frame:not(.six), .plate .six-stage').forEach(function (fr) {
      var raf = 0, tx = 0, ty = 0, live = false;
      function apply() {
        raf = 0;
        fr.style.transform = 'rotateX(' + ty.toFixed(2) + 'deg) rotateY(' + tx.toFixed(2) + 'deg)';
      }
      fr.addEventListener('mousemove', function (e) {
        var r = fr.getBoundingClientRect();
        if (!r.width) return;
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        tx = px * 12;   /* ±6deg */
        ty = -py * 18;  /* ±9deg */
        if (!live) { live = true; fr.style.transition = 'transform .13s ease-out'; }
        if (!raf) raf = requestAnimationFrame(apply);
      });
      fr.addEventListener('mouseleave', function () {
        live = false;
        fr.style.transition = 'transform .5s cubic-bezier(.2,.8,.3,1)';
        fr.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------- six shots -- */
  document.querySelectorAll('.frame.six').forEach(function (box) {
    var shots = box.querySelectorAll('.six-stage img');
    var navs = box.querySelectorAll('.six-nav button');
    var plate = box.closest('.plate');
    var capNo = plate ? plate.querySelector('.cap b') : null;
    var capTx = plate ? plate.querySelector('.cap p') : null;
    function go(k) {
      shots.forEach(function (im, i) { im.classList.toggle('on', i === k); });
      navs.forEach(function (b, i) {
        b.classList.toggle('on', i === k);
        b.setAttribute('aria-selected', i === k ? 'true' : 'false');
      });
      if (capNo) capNo.textContent = '06';
      if (capTx) capTx.textContent = shots[k].getAttribute('data-cap') || '';
    }
    navs.forEach(function (b, i) {
      b.addEventListener('click', function () { go(i); });
    });
    go(0);
  });

  /* -------------------------------------------------------------- video -- */
  document.querySelectorAll('.film').forEach(function (film) {
    var v = film.querySelector('video');
    var btn = film.querySelector('.play');
    if (!v) return;
    function play() {
      document.querySelectorAll('.film.playing').forEach(function (f) {
        if (f !== film) { var o = f.querySelector('video'); if (o) o.pause(); f.classList.remove('playing'); }
      });
      v.play().catch(function () {});
      film.classList.add('playing');
    }
    if (btn) btn.addEventListener('click', play);
    v.addEventListener('click', function () {
      if (v.paused) play(); else { v.pause(); film.classList.remove('playing'); }
    });
    v.addEventListener('ended', function () { film.classList.remove('playing'); });
  });

  /* --------------------------------------------------------------- copy -- */
  var toast = document.getElementById('toast');
  var tTimer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(tTimer);
    tTimer = setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var txt = b.getAttribute('data-copy');
      var done = function () { say('邮箱已复制：' + txt); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, function () { say('复制失败，请手动选中：' + txt); });
      } else { say('邮箱：' + txt); }
    });
  });

  /* ------------------------------------------------------------- reveal -- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (rows) {
      rows.forEach(function (r) {
        if (r.isIntersecting) { r.target.classList.add('vis'); io.unobserve(r.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('vis'); });
  }

  /* -------------------------------------------------- motion: rail/mask -- */
  var railx = document.querySelector('.railx');

  function railUpdate() {
    if (!railx) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
    railx.style.setProperty('--rp', p.toFixed(4));
    railx.classList.toggle('on', p > 0.012);
    railx.classList.toggle('gone', p > 0.955 || isMobile() && p > 0.98);
  }
  railUpdate();
  window.addEventListener('scroll', railUpdate, { passive: true });
  window.addEventListener('resize', railUpdate);

  /* 把大标题拆成「行」，每行一个遮罩，滚到视口时上行入场 */
  function maskify(el) {
    if (!el || el.getAttribute('data-mk')) return;
    var html = el.innerHTML.trim();
    var tail = '';
    var m = /<span class="h2cn">[\s\S]*?<\/span>\s*$/.exec(html);
    if (m) { tail = m[0]; html = html.slice(0, m.index); }
    var parts = html.split(/<br\s*\/?>/i);
    var out = parts.map(function (p) {
      return '<span class="mk"><span class="mi">' + p.trim() + '</span></span>';
    }).join('');
    el.innerHTML = out + tail;
    el.setAttribute('data-mk', '1');
    Array.prototype.forEach.call(el.querySelectorAll('.mk .mi'), function (mi, i) {
      if (i) mi.style.transitionDelay = (i * 0.11).toFixed(2) + 's';
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.shead h2, .w-title, .c-big'), maskify);

  Array.prototype.forEach.call(document.querySelectorAll('.eyebrow, .shead > p, .w-sub'), function (el) {
    el.classList.add('rise');
  });

  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (rows) {
      rows.forEach(function (r) {
        if (!r.isIntersecting) return;
        r.target.classList.add('on');
        io2.unobserve(r.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });
    Array.prototype.forEach.call(document.querySelectorAll('.mk, .rise'), function (el) { io2.observe(el); });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll('.mk, .rise'), function (el) { el.classList.add('on'); });
  }

  /* ------------------------------------------------------- film portal -- */
  var pfull = document.getElementById('pfull');
  var pfullVid = document.getElementById('pfullVid');
  var pfullX = document.getElementById('pfullX');
  var pfullName = document.getElementById('pfullName');
  var vids = Array.prototype.slice.call(document.querySelectorAll('.vid[data-src]'));
  var ppLocked = false;

  if (pfull && vids.length) {
    /* 每块窗口：进视区自动静音循环（当预告片），离开暂停；指针在上方时跟着手微微转 */
    vids.forEach(function (box) {
      var v = box.querySelector('video');
      if (!v) return;
      if ('IntersectionObserver' in window) {
        var ioV = new IntersectionObserver(function (rows) {
          rows.forEach(function (r) {
            if (r.isIntersecting) {
              var play = v.play();
              if (play && play.catch) play.catch(function () {});
            } else {
              v.pause();
            }
          });
        }, { threshold: 0.3 });
        ioV.observe(box);
      }
      var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
      function tilt() {
        cx += (tx - cx) * 0.14;
        cy += (ty - cy) * 0.14;
        box.style.setProperty('--rx', (cy * -3.2).toFixed(2) + 'deg');
        box.style.setProperty('--ry', (cx * 4).toFixed(2) + 'deg');
        raf = (Math.abs(tx - cx) > 0.0006 || Math.abs(ty - cy) > 0.0006) ? requestAnimationFrame(tilt) : 0;
      }
      box.addEventListener('pointermove', function (e) {
        if (isMobile() || RM) return;
        var r = box.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width - 0.5;
        ty = (e.clientY - r.top) / r.height - 0.5;
        if (!raf) raf = requestAnimationFrame(tilt);
      });
      box.addEventListener('pointerleave', function () {
        tx = ty = 0;
        if (!raf) raf = requestAnimationFrame(tilt);
      });
    });

    /* 点窗口 = 从这块圆角矩形扩到铺满 */
    function openFull(box) {
      var src = box.getAttribute('data-src');
      var r = box.getBoundingClientRect();
      pfull.style.setProperty('--pl', r.left + 'px');
      pfull.style.setProperty('--pt', r.top + 'px');
      pfull.style.setProperty('--pr', (window.innerWidth - r.right) + 'px');
      pfull.style.setProperty('--pb', (window.innerHeight - r.bottom) + 'px');
      pfull.style.setProperty('--prd', '40px');
      if (pfullVid.getAttribute('src') !== src) pfullVid.setAttribute('src', src);
      if (pfullName) pfullName.textContent = box.getAttribute('data-name') || '';
      pfull.classList.add('open');
      document.body.classList.add('lock');
      ppLocked = true;
      var p = pfullVid.play();
      if (p && p.catch) p.catch(function () {});
    }
    function closeFull() {
      pfull.classList.remove('open');
      document.body.classList.remove('lock');
      ppLocked = false;
      pfullVid.pause();
    }
    vids.forEach(function (box) {
      box.addEventListener('click', function (e) { e.preventDefault(); openFull(box); });
    });
    if (pfullX) pfullX.addEventListener('click', closeFull);
    pfull.addEventListener('click', function (e) { if (e.target === pfull) closeFull(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && ppLocked) closeFull();
    });
  }

  /* ----------------------------------------------------------- cursor -- */
  var curEl = document.getElementById('cur');
  var curLabel = document.getElementById('curLabel');
  if (curEl && window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches && !RM) {
    document.documentElement.classList.add('hascursor');
    var mx = window.innerWidth / 2, my = window.innerHeight / 2;
    var rx = mx, ry = my, started = false, running = false;
    var dot = curEl.querySelector('.cur-dot');
    var ring = curEl.querySelector('.cur-ring');
    /* Smooth Cursor 手写版：一串弹簧点接成一条由粗到细、由实到虚的拖尾，
       头点贴手当触点。参数参照 React Bits Pro 默认值再按站点收短：
       26 点 / 弹簧 0.52 / 阻尼 0.46 / 悬停 0.5 / 按下 0.7 */
    var cvEl = document.getElementById('curTrail');
    var cctx = cvEl && cvEl.getContext ? cvEl.getContext('2d') : null;
    var tipEl = document.getElementById('curTip');
    var tctx = tipEl && tipEl.getContext ? tipEl.getContext('2d') : null;
    var PN = 26, SPRING = 0.52, DAMP = 0.46;
    var px = [], pv = [], press = 1, pressT = 1, cdpr = 1;
    function sizeCur() {
      if (!cctx) return;
      cdpr = Math.min(2, window.devicePixelRatio || 1);
      cvEl.width = Math.round(window.innerWidth * cdpr);
      cvEl.height = Math.round(window.innerHeight * cdpr);
      cvEl.style.width = window.innerWidth + 'px';
      cvEl.style.height = window.innerHeight + 'px';
      cctx.setTransform(cdpr, 0, 0, cdpr, 0, 0);
      if (tctx) {
        tipEl.width = Math.round(window.innerWidth * cdpr);
        tipEl.height = Math.round(window.innerHeight * cdpr);
        tipEl.style.width = window.innerWidth + 'px';
        tipEl.style.height = window.innerHeight + 'px';
        tctx.setTransform(cdpr, 0, 0, cdpr, 0, 0);
      }
    }
    function seedCur() {
      for (var i = 0; i < PN; i++) { px[i].x = mx; px[i].y = my; pv[i].x = 0; pv[i].y = 0; }
    }
    if (cctx) {
      sizeCur();
      for (var ci = 0; ci < PN; ci++) { px.push({ x: mx, y: my }); pv.push({ x: 0, y: 0 }); }
      window.addEventListener('resize', function () { sizeCur(); seedCur(); });
      document.addEventListener('mousedown', function () { pressT = 0.7; }, { passive: true });
      document.addEventListener('mouseup', function () { pressT = 1; }, { passive: true });
    }
    function clearCur() {
      if (cctx) cctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (tctx) tctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
    /* 段与段用相邻点中点衔接，避免折角 */
    function segPath(a, b) {
      var i, x0, y0;
      if (a > 0) {
        x0 = (px[a].x + px[a - 1].x) / 2; y0 = (px[a].y + px[a - 1].y) / 2;
      } else { x0 = px[0].x; y0 = px[0].y; }
      cctx.beginPath();
      cctx.moveTo(x0, y0);
      for (i = a; i < b; i++) {
        cctx.quadraticCurveTo(px[i].x, px[i].y, (px[i].x + px[i + 1].x) / 2, (px[i].y + px[i + 1].y) / 2);
      }
      cctx.lineTo(px[b].x, px[b].y);
      cctx.stroke();
    }
    function trailCur() {
      if (!cctx) { running = false; return; }
      var i, s;
      press += (pressT - press) * 0.26;
      /* 瞬移（换窗口、甩出视口）时直接收链，别拉出一根贯穿全屏的直线 */
      if (Math.abs(mx - px[0].x) > 320 || Math.abs(my - px[0].y) > 320) seedCur();
      px[0].x += (mx - px[0].x) * 0.6;
      px[0].y += (my - px[0].y) * 0.6;
      for (i = 1; i < PN; i++) {
        var p = px[i], v = pv[i], q = px[i - 1];
        v.x = (v.x + (q.x - p.x) * SPRING) * DAMP;
        v.y = (v.y + (q.y - p.y) * SPRING) * DAMP;
        p.x += v.x; p.y += v.y;
      }
      var dx = px[0].x - px[PN - 1].x, dy = px[0].y - px[PN - 1].y;
      var span = Math.sqrt(dx * dx + dy * dy);
      var wide = (curEl.classList.contains('is-focus') ? 0.5 : 1) * press * (1 + Math.min(0.5, span / 34));
      cctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      cctx.lineCap = 'round';
      cctx.lineJoin = 'round';
      /* 六段：宽 → 窄，实 → 虚 */
      var W = [8.6, 7, 5.2, 3.4, 2, 1.1], A = [0.34, 0.32, 0.28, 0.22, 0.15, 0.09];
      for (s = 0; s < 6; s++) {
        var a = Math.round(s * (PN - 1) / 6), b = Math.round((s + 1) * (PN - 1) / 6);
        if (b <= a) continue;
        cctx.lineWidth = Math.max(0.7, W[s] * wide);
        cctx.strokeStyle = 'rgba(255,255,255,' + (A[s] * (0.55 + 0.45 * press)) + ')';
        segPath(a, b);
      }
      /* 触点：单独一层正常混合，墨黑实心 + 米白细边（按下压成横扁） */
      if (tctx) {
        var hx = px[0].x, hy = px[0].y;
        tctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        var g = tctx.createRadialGradient(hx, hy, 0, hx, hy, 13 * press);
        g.addColorStop(0, 'rgba(21,25,25,0.14)');
        g.addColorStop(1, 'rgba(21,25,25,0)');
        tctx.beginPath();
        tctx.arc(hx, hy, 13 * press, 0, 6.2832);
        tctx.fillStyle = g;
        tctx.fill();
        tctx.beginPath();
        tctx.ellipse(hx, hy, 3.6 * press * 1.16, 3.6 * press * 0.84, 0, 0, 6.2832);
        tctx.fillStyle = '#151919';
        tctx.fill();
        tctx.lineWidth = 1;
        tctx.strokeStyle = 'rgba(236,234,231,0.9)';
        tctx.stroke();
      }
      var tail = pv[PN - 1];
      var moving = Math.abs(tail.x) > 0.03 || Math.abs(tail.y) > 0.03 ||
                   Math.abs(mx - px[0].x) > 0.3 || Math.abs(my - px[0].y) > 0.3 ||
                   Math.abs(press - pressT) > 0.004;
      running = moving ? requestAnimationFrame(trailCur) : false;
    }
    document.addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY;
      curEl.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      if (!started) { started = true; curEl.classList.add('on'); if (cvEl) cvEl.classList.add('on'); if (tipEl) tipEl.classList.add('on'); }
      if (!running) running = requestAnimationFrame(trailCur);
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      if (!e.relatedTarget) {
        curEl.classList.remove('on');
        if (cvEl) cvEl.classList.remove('on');
        if (tipEl) tipEl.classList.remove('on');
        clearCur();
      }
    }, { passive: true });
    document.addEventListener('pointerenter', function () {
      if (started) { curEl.classList.add('on'); if (cvEl) cvEl.classList.add('on'); if (tipEl) tipEl.classList.add('on'); }
    }, { passive: true });
    /* 指向可点区域时放大一圈并给出动作词 */
    var HINTS = [
      ['.vid, .vopen', '全屏'],
      ['.card, .thumbs img, [data-gal]', '打开'],
      
      ['.btn, .nav a, .pdf', '前往'],
      ['.ccv-card', '切换']
    ];
    document.addEventListener('pointerover', function (e) {
      var t = e.target, label = '';
      for (var i = 0; i < HINTS.length; i++) {
        if (t.closest && t.closest(HINTS[i][0])) { label = HINTS[i][1]; break; }
      }
      if (label) {
        curLabel.textContent = label;
        curEl.classList.add('is-focus');
      } else {
        curEl.classList.remove('is-focus');
      }
    }, { passive: true });
  }

  /* ----------------------------------------------------------------- pad -- */
  /* From Uiverse.io by GreyD097 - https://uiverse.io/GreyD097/great-rat-93
     MIT License, Copyright (c) GreyD097 */
  var pad = document.getElementById('pad');
  if (pad && !isMobile()) {
    var padQ = pad.querySelectorAll('.pad-q [data-dir]');
    var SECS = ['#top', '#work', '#process', '#film', '#press', '#about', '#contact'];
    function cardStep() {
      var cs = document.querySelectorAll('#track .card');
      if (cs.length > 1) return Math.round(cs[1].offsetLeft - cs[0].offsetLeft);
      return 460;
    }
    function padGo(d) {
      if (d === 'l' || d === 'r') {
        if (arcItems.length) { arcSelect(arcIdx + (d === 'r' ? 1 : -1)); return; }
        window.scrollBy({ top: (d === 'r' ? 1 : -1) * cardStep(), behavior: 'smooth' });
        return;
      }
      var idx = 0;
      for (var i = 0; i < SECS.length; i++) {
        var s = document.querySelector(SECS[i]);
        if (s && s.getBoundingClientRect().top <= window.innerHeight * 0.35) idx = i;
      }
      var t = Math.max(0, Math.min(SECS.length - 1, idx + (d === 'd' ? 1 : -1)));
      var el = document.querySelector(SECS[t]);
      if (!el) return;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + 1, behavior: 'smooth' });
    }
    Array.prototype.forEach.call(padQ, function (b) {
      var d = b.getAttribute('data-dir');
      b.addEventListener('pointerenter', function () { pad.setAttribute('data-dir', d); });
      b.addEventListener('pointerleave', function () { if (pad.getAttribute('data-dir') === d) pad.removeAttribute('data-dir'); });
      b.addEventListener('focus', function () { pad.setAttribute('data-dir', d); });
      b.addEventListener('blur', function () { pad.removeAttribute('data-dir'); });
      b.addEventListener('click', function (e) { e.preventDefault(); padGo(d); });
    });
    if (work && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) pad.classList.add('on');
        else { pad.classList.remove('on'); pad.removeAttribute('data-dir'); }
      }, { threshold: 0.05 }).observe(work);
    } else {
      pad.classList.add('on');
    }
  }

  /* --------------------------------------------------------------- boot -- */
  function all() {
    fit(); fitHero(); measureTrack();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { fitHero(); measureTrack(); });
    }
  }
  all();
  /* 过场幕布播完就摘掉，别留在 DOM 里 */
  var kbl = document.getElementById('kbl');
  if (kbl) {
    kbl.addEventListener('animationend', function (e) {
      if (e.animationName === 'kbl-out') kbl.remove();
    });
    setTimeout(function () { if (kbl.parentNode) kbl.remove(); }, 2600);
  }
  window.addEventListener('resize', function () {
    fit(); fitHero(); measureTrack();
  });
  window.addEventListener('load', function () { fit(); fitHero(); measureTrack(); });
})();
