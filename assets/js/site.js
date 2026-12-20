/* 汤文琳 · 作品集 2026 — interactions */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---------------- galleries ---------------- */
  var G = {
    banmu: [
      ['banmu-01-cover', '品牌封面 · 半亩茶 BANMU TEA'],
      ['banmu-02-kv-hills', '主视觉展示板 · 茶山、角色动作与包装陈列'],
      ['banmu-03-kv-sign', '导视与茶点应用 · 招牌灯箱与茶点纸托'],
      ['banmu-04-about', '品牌介绍 · 山涧新芽，本味清鲜'],
      ['banmu-05-ip', 'IP 设定 · 场景主视觉、三视图、表情与主题海报'],
      ['banmu-06-grid', '标准制图 · 字标网格、徽章与标准色'],
      ['banmu-07-contrast', '反白与明度适配 · 底色使用规则'],
      ['banmu-08-type', '标准字体 · 字体家族与字号层级'],
      ['banmu-09-cards', '品牌名片与茶句卡片'],
      ['banmu-12-gift', '礼盒与茶礼包装 · 内衬与三款茶礼盒'],
      ['banmu-13-space', '门店空间 · 街角店招与室内茶席'],
      ['banmu-14-mockups', '应用样机 · 手提袋、纸杯、茶瓶、茶器与标签'],
      ['banmu-15-posters', '茶文化视觉 · 手绘茶篮、品牌海报与茶单']
    ],
    xm: [
      ['xm-char-fu', '福 · 沙坡尾'],
      ['xm-char-lu', '禄 · 鼓浪屿'],
      ['xm-char-cai', '财 · 思明'],
      ['xm-char-shun', '顺 · 思明'],
      ['xm-char-jun', '骏 · 朝天宫'],
      ['xm-char-chi', '驰 · 思明'],
      ['xm-char-teng', '腾 · 集美'],
      ['xm-char-wen', '稳 · 海沧大桥'],
      ['xm-char-fa', '发 · 鼓浪屿'],
      ['xm-ninesheet', '九个吉祥字 · 联排'],
      ['xm-cover', '提案封面 · 一城九福 / 马上到厦门'],
      ['xm-strategy', '一页策略 · 目标、洞察、定位、创意、机制、衡量'],
      ['xm-colour', '色彩系统 · 五种颜色定比'],
      ['xm-grid', '网格 · 一个竖版三个比例'],
      ['xm-mock-1', '延展 ① 灯箱 · 一条街的九个字'],
      ['xm-mock-2', '延展 ② 文创 · 冰箱贴、帆布袋、红包'],
      ['xm-mock-3', '延展 ③ 片头 · 三秒落一个字']
    ],
    nova: [
      ['nova-01-overview', '项目概览 · 家用美容仪品牌视觉系统'],
      ['nova-02-positioning', '品牌定位 · 临床 / 日常 × 情绪 / 功能 四象限'],
      ['nova-03-logo', '标志设计 · 主版、竖版与图标版'],
      ['nova-04-colour', '色彩系统 · 暖白、石墨、医疗绿与浅砂'],
      ['nova-05-logo-rules', '标志规范 · 安全区、最小尺寸与禁用示例'],
      ['nova-06-type', '字体与版式 · Inter × Noto Sans SC 与字号层级'],
      ['nova-07-applications', '应用版式 · 名片、工牌、包装标签与社媒头像'],
      ['nova-08-packaging', '包装系统 · 把光装进一个哑光的盒子'],
      ['nova-09-material', '材质概念 · 哑光纸、亮面覆膜与磨砂亚克力'],
      ['nova-10-dieline', '包装结构 · 天地盖盒型展开、尺寸与切割参数'],
      ['nova-11-panel', '板面信息 · 正面、顶面与背面的三层阅读层级'],
      ['nova-12-finish', '工艺方案 · 四种表面手感、叠层剖面与成本梯度'],
      ['nova-13-series', '系列规范 · 一条内壁色带贯穿三个型号'],
      ['nova-14-retail', '货架场景 · 陈列、样机与量产参数示意']
    ],
    arong: [
      ['arong-basic', 'IP 形象设计 · 档案、三视图、配色、元素分析与表情延展'],
      ['arong-proposal', '羊年 IP 商品化提案 · 主视觉、识别系统、包装与传播场景']
    ],
    shuibao: [['ip-board', '景田「水宝」IP 形象设计完整提案板']],
    film: [
      ['dgr-char', '打工人 · 角色设定'],
      ['dgr-board1', '打工人 · 分镜脚本'],
      ['dgr-art3', '打工人 · 影视美术 ②'],
      ['dgr-art1', '打工人 · 影视美术 ①'],
      ['dgr-art2', '打工人 · 影视美术 ③'],
      ['dgr-scene1', '打工人 · 场景设定'],
      ['dgr-scene2', '打工人 · 场景设定（全景）'],
      ['forest-art2', '森林治愈 · 影视美术'],
      ['forest-char', '森林治愈 · 角色设定'],
      ['forest-scene1', '森林治愈 · 场景设计'],
      ['forest-board1', '森林治愈 · 分镜脚本'],
      ['forest-scene2', '森林治愈 · 场景']
    ],
    press: [
      ['press-1', '秀马宇宙音乐生活节 · 黄子弘凡祝福｜赞 481 / 转 158 / 收藏 362 / 评论 35'],
      ['press-2', '纵使曾是枯木，亦能逢春再发｜赞 72 / 转 51 / 收藏 58 / 评论 18'],
      ['press-3', '「青春无价」林夏薇重返厦门双十中学｜赞 1.4K / 转 2K / 收藏 1K / 评论 96'],
      ['press-4', '厦门有约 · 马年幸运签｜赞 244 / 转 1.3K / 收藏 270 / 评论 31']
    ]
  };
  function srcOf(name) { return 'assets/img/' + name + '.webp'; }

  /* ---------------- progress + nav ---------------- */
  var progress = $('.progress'), nav = $('#nav');
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement;
      var p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      progress.style.width = (p * 100).toFixed(2) + '%';
      nav.classList.toggle('solid', h.scrollTop > 40);
      ticking = false;
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var navLinks = $$('.nav-links a');
  var secs = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { navIO.observe(s); });
  }

  /* ---------------- reveal ---------------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el, i) { el.style.setProperty('--d', (i % 3) * 70 + 'ms'); io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------------- counters ---------------- */
  var counters = $$('[data-count]');
  var counted = false;
  function runCounters() {
    if (counted) return; counted = true;
    counters.forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var suf = el.getAttribute('data-suffix') || '';
      if (reduce) { el.textContent = target + suf; return; }
      var t0 = performance.now(), dur = 1100;
      (function step(t) {
        var k = Math.min(1, (t - t0) / dur);
        var e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(target * e) + suf;
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { runCounters(); cio.disconnect(); } });
    }, { threshold: 0.4 });
    var stats = $('.hero-stats'); if (stats) cio.observe(stats);
  } else runCounters();

  /* ---------------- hero name auto-fit ----------------
     新版首屏（.hp-name-wrap）的字体贴合由 fx-play.js 的 heroOpening() 统一处理，
     这里只在旧结构下兜底，避免两套逻辑互改字号导致溢出 */
  var heroName = $('.hero-name');
  if (heroName && !$('.hp-name-wrap')) {
  function fitName() {
    if (!heroName) return;
    var words = $$('.w', heroName);
    if (!words.length) return;
    var avail = heroName.parentNode.clientWidth - 2;
    words.forEach(function (w) { w.style.fontSize = '100px'; });
    var stack = getComputedStyle(heroName).flexDirection === 'column';
    var first = words[0].getBoundingClientRect();
    var last = words[words.length - 1].getBoundingClientRect();
    var ref = stack
      ? Math.max.apply(null, words.map(function (w) { return w.getBoundingClientRect().width; }))
      : last.right - first.left;
    if (!ref) return;
    var size = Math.min(260, (avail / ref) * 100);
    size = Math.max(stack ? 40 : 34, Math.floor(size));
    var apply = function (s) { words.forEach(function (w) { w.style.fontSize = s + 'px'; }); };
    apply(size);
    // 二次校准，避免字距导致的 1–3px 溢出
    for (var pass = 0; pass < 2; pass++) {
      var f2 = words[0].getBoundingClientRect();
      var l2 = words[words.length - 1].getBoundingClientRect();
      var w2 = stack ? Math.max.apply(null, words.map(function (w) { return w.getBoundingClientRect().width; })) : (l2.right - f2.left);
      if (w2 <= avail) break;
      size = Math.floor(size * (avail / w2)) - 1;
      apply(size);
    }
  }
  fitName();
  addEventListener('resize', function () { clearTimeout(fitName._t); fitName._t = setTimeout(fitName, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(fitName, 60); });
  }

  /* ---------------- cursor ---------------- */
  if (fine && !reduce) {
    var dot = $('.cursor-dot'), ring = $('.cursor-ring');
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    var cursorOn = false;
    addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!cursorOn) { cursorOn = true; document.body.classList.add('cursor-on'); }
      dot.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0) translate(-50%,-50%)';
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0) translate(-50%,-50%)';
      requestAnimationFrame(loop);
    })();
    var hotSel = 'a,button,[data-gallery],[data-cursor],[data-zoom],.rail-item';
    addEventListener('mouseover', function (e) {
      if (e.target.closest(hotSel)) document.body.classList.add('hot');
    });
    addEventListener('mouseout', function (e) {
      if (e.target.closest(hotSel)) document.body.classList.remove('hot');
    });
    addEventListener('mousedown', function () { document.body.classList.add('press'); });
    addEventListener('mouseup', function () { document.body.classList.remove('press'); });
  }

  /* ---------------- ripple ---------------- */
  document.addEventListener('pointerdown', function (e) {
    var el = e.target.closest('.btn,.chip,.rail-item,.film-play');
    if (!el || reduce) return;
    var r = el.getBoundingClientRect();
    var d = Math.max(r.width, r.height) * 2.2;
    var s = document.createElement('span');
    s.className = 'ripple';
    s.style.width = s.style.height = d + 'px';
    s.style.left = (e.clientX - r.left) + 'px';
    s.style.top = (e.clientY - r.top) + 'px';
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.appendChild(s);
    setTimeout(function () { s.remove(); }, 640);
  });

  /* ---------------- hero parallax ---------------- */
  var heroObj = $('.hero-obj'), heroName = $('.hero-name'), hero = $('.hero');
  if (hero && fine && !reduce) {
    var tx = 0, ty = 0, cx = 0, cy = 0;
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5);
      ty = ((e.clientY - r.top) / r.height - 0.5);
    });
    (function pl() {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      if (heroObj) heroObj.style.transform = 'translate3d(' + (cx * -26) + 'px,' + (cy * -18) + 'px,0) rotate(' + (-6 + cx * 5) + 'deg)';
      if (heroName) heroName.style.transform = 'translate3d(' + (cx * 10) + 'px,' + (cy * 6) + 'px,0)';
      requestAnimationFrame(pl);
    })();
  }

  /* ---------------- marquee ---------------- */
  var track = $('#mqTrack');
  if (track) {
    var items = Array.prototype.slice.call(track.children);
    items.forEach(function (it) {
      var c = it.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c);
    });
  }

  /* ---------------- filters ---------------- */
  var chips = $$('.chip'), cards = $$('#workGrid .card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.classList.remove('on'); c.setAttribute('aria-selected', 'false'); });
      chip.classList.add('on'); chip.setAttribute('aria-selected', 'true');
      cards.forEach(function (card) {
        var tags = (card.getAttribute('data-tags') || '').split(' ');
        var show = f === 'all' || tags.indexOf(f) > -1;
        card.classList.toggle('hidden', !show);
        if (show) { card.classList.remove('in'); void card.offsetWidth; card.classList.add('in'); }
      });
    });
  });

  /* ---------------- process stages ---------------- */
  var STAGES = {
    banmu: [
      { n: '01', t: '品牌判断', p: ['不先画标志，先写清楚这个品牌<em>要留在谁的记忆里</em>。半亩茶的答案是：清晨山涧的茶园、扁平嫩芽、豆香清鲜——所以整套视觉放弃浓烈堆砌，改用深苔绿、茶褐、米纸与朱砂，把留白当成产品的一部分。', '这一步的产出不是图，是一句能反复检验的判断：<em>不做浓烈堆砌，保留茶的本色与留白</em>。后面每一张图，都要能对着这句话自证。'] },
      { n: '02', t: '标志与制图', p: ['主标识是「斗笠小雀捧茶盏」的徽记 + 「半亩茶」字标。先用几何网格把字标的外框、笔画粗细、字距锁死，再画徽章与标准色——这样别人拿着文件放大十倍也不会变形。', '交付里同时给出主标识、竖版、单色版与徽记独立使用，覆盖门头、杯身、标签、包装四种尺度的最小可辨尺寸。'] },
      { n: '03', t: '识别规范', p: ['茶品牌的物料底色很杂：深绿礼盒、米白纸卡、朱砂年节。所以<em>反白与明度适配</em>是这套系统里最容易被做坏的一环——我按底色明度给出三档用法，并标注禁用示例。', '字体层级同样写成规则：标题用隶书骨架的定制字，正文用思源黑体，字号与行距按 A4、杯身、门头三种阅读距离分别给值。'] },
      { n: '04', t: 'IP 与物料', p: ['小雀「阿雀」承担品牌的人格：三视图锁定形体比例，六种表情覆盖日常情绪，再延展成主题海报。<em>它不是贴纸，是可以复用的角色资产</em>。', '物料层把识别落到手感上：白描茶句卡片、哑光纸名片、礼盒内衬与三款茶礼盒——每一件都能对上供应链的材质清单。'] },
      { n: '05', t: '空间与样机', p: ['最后一步是把平面放进真实尺度：街角店招、室内茶席、手提袋、纸杯、冷泡茶瓶、粗陶茶器与杯贴。', '到这一步才会发现哪些决定要改：杯身太小放不下完整字标，于是拆成徽记 + 短字；门头灯箱要远看，字距反而要放。'] }
    ],
    xm: [
      { n: '01', t: '一页策略', p: ['城市提案最容易做成「好看但没法用」。所以第一页就把话说死：<em>单字识别成本最低、不需要翻译</em>，九个刚好铺满一面墙、一列灯箱、一张九宫格——只要换地名与一句注解，其余全部锁定。', '这句话同时决定了后面的字体策略：字必须<em>单字可读、成组能排</em>，所以用书法骨架承载地标插画，马与浪作为九个字之间的共笔，让它们既是九个字，也是一套系统。'] },
      { n: '02', t: '九个字', p: ['福、禄、财、顺、骏、驰、腾、稳、发——每个字对上一个厦门点位：沙坡尾、鼓浪屿、思明、朝天宫、集美、海沧大桥。书法骨架里嵌进建筑、浪、船、马，让字本身就是插画。', '关键是<em>共笔</em>：马与浪在九个字之间反复出现，形成家族相似性。单看是一个字，一起排是一套系统。'] },
      { n: '03', t: '色彩与网格', p: ['五种颜色定比：宣纸作底、朱砂为主色、石青压冷调、泥金点节庆、墨收边。比例写死，是为了让九张海报摆在一起时不打架。', '网格是一个竖版、三个比例——海报、灯箱、片头，共用同一套安全区与边距，换介质不用重排。'] },
      { n: '04', t: '三种落地', p: ['灯箱：一条街的九个字，夜里看是一个连续的节奏；文创：冰箱贴、帆布袋、红包，把「福」带走；片头：三秒落一个字，配马蹄声。', '三种介质反过来校验字体——最小到 15mm 的冰箱贴还认得出来，方案才算成立。'] }
    ],
    nova: [
      { n: '01', t: '定位四象', p: ['家用美容仪的两难：走「临床器械」让人紧张，走「日常护肤品」又没有专业感。我先画了一张四象限——横轴临床↔日常，纵轴功能↔情绪，把竞品一个个放上去。', '结果很清楚：<em>「功能 + 情绪」那个区间是空的</em>。NOVA 就站在那里：专业感保留，但不冷。后面所有颜色、材质、字体，都是为这个位置服务的。'] },
      { n: '02', t: '标志与色彩', p: ['开口环——像相机开启时的光圈，也像一个还没闭合的圆，正好对应「临床但不必冷」。三版式覆盖横排、竖排与头像位。', '四色克制到只有四种：暖白、石墨、医疗绿、浅砂。饱和度全部压低，<em>专业感靠明度关系撑，不靠亮色</em>。'] },
      { n: '03', t: '规范与字体', p: ['把标志写成可执行的文件：安全区为高度的 1/2，最小尺寸 16mm / 24px，不可拉伸、不可改色、不可加描边——每条都配一张错误示例。', '字体用 Inter × Noto Sans SC：拉丁端克制、中文端稳。字号层级按「包装正面 3m 阅读 / 侧面 1m / 说明 30cm」三种距离给值。'] },
      { n: '04', t: '结构与刀模', p: ['一个盒子是怎么展开的：225×120×30mm 天地盖，白卡 350g 裱 1mm 灰板，含切割线与压痕线参数。', '结构先定，成本才有得谈。这里把「把光装进一个哑光的盒子」这句话，翻译成了<em>可切割的图纸</em>。'] },
      { n: '05', t: '工艺与货架', p: ['四种手感、四种成本：AG 砂面、内壁丝印、热弯、火抛光。同一条内壁色带贯穿 41 / 58 / 72 三个型号——<em>系列感来自这一条线</em>，而不是三个盒子长得一样。', '最后回到货架：三个盒子并排，￥34 的单盒在灯下还认得出是 NOVA，这一步才算验证完。'] }
    ]
  };

  $$('.rail').forEach(function (rail) {
    var key = rail.getAttribute('data-rail');
    var stage = $('[data-stage-for="' + key + '"]');
    if (!stage) return;
    var imgs = $$('img', stage), cap = $('.stage-cap', stage.parentNode) || $('.stage-cap', stage);
    var btns = $$('.rail-item', rail);
    var data = STAGES[key] || [];
    var num = $('.num', stage);
    var stageBox = $('.stage-media', stage) || stage;
    function fitStage(i) {
      var im = imgs[i];
      if (!im) return;
      function apply() {
        if (!im.naturalWidth || !im.naturalHeight) return;
        stageBox.style.aspectRatio = im.naturalWidth + ' / ' + im.naturalHeight;
        stageBox.style.maxWidth = (im.naturalWidth / im.naturalHeight < 1) ? '440px' : '620px';
        stageBox.style.height = 'auto';
        stageBox.style.minHeight = '0';
      }
      if (im.complete && im.naturalWidth) apply();
      else im.addEventListener('load', apply, { once: true });
    }
    function paintNum(i) {
      if (!num) return;
      var p = function (n) { return (n < 9 ? '0' : '') + (n + 1); };
      num.textContent = 'PLATE ' + p(i) + ' / ' + p(data.length - 1);
    }
    fitStage(0);
    paintNum(0);
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = parseInt(btn.getAttribute('data-stage'), 10);
        btns.forEach(function (b) { b.classList.toggle('on', b === btn); });
        imgs.forEach(function (im, k) { im.classList.toggle('on', k === i); });
        fitStage(i);
        paintNum(i);
        var d = data[i];
        if (d && cap) {
          $('h4', cap).innerHTML = '<span>' + d.n + '</span>' + d.t;
          var box = cap.lastElementChild;
          box.innerHTML = d.p.map(function (t) { return '<p>' + t + '</p>'; }).join('');
        }
      });
    });
  });

  /* ---------------- lightbox ---------------- */
  var lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  var gal = [], gi = 0, lastFocus = null;
  var lbStrip = null, lbCount = null, lbBar = null;

  function ensureLbUi() {
    if (lbStrip) return;
    lbCount = document.createElement('div');
    lbCount.className = 'lb-count';
    lb.appendChild(lbCount);

    lbBar = document.createElement('div');
    lbBar.className = 'lb-bar';
    lbBar.appendChild(document.createElement('i'));
    lb.appendChild(lbBar);

    lbStrip = document.createElement('div');
    lbStrip.className = 'lb-strip';
    lb.appendChild(lbStrip);

    var hint = document.createElement('div');
    hint.className = 'lb-hint';
    hint.innerHTML = '<kbd>←</kbd><kbd>→</kbd> 切换　<kbd>ESC</kbd> 关闭　点下方缩略图直达';
    lb.appendChild(hint);

    lbStrip.addEventListener('click', function (e) {
      var b = e.target.closest('[data-i]');
      if (!b) return;
      gi = parseInt(b.getAttribute('data-i'), 10);
      renderLb();
    });
  }

  function buildStrip() {
    lbStrip.innerHTML = gal.map(function (it, k) {
      return '<button type="button" class="lb-thumb" data-i="' + k + '" aria-label="第 ' + (k + 1) + ' 张：' + it.cap + '">' +
        '<img src="' + it.src + '" alt="" loading="lazy" decoding="async"></button>';
    }).join('');
  }

  function renderLb() {
    var it = gal[gi]; if (!it) return;
    lbImg.src = it.src; lbImg.alt = it.cap; lbCap.textContent = it.cap;
    lbCount.textContent = ('0' + (gi + 1)).slice(-2) + ' / ' + ('0' + gal.length).slice(-2);
    lbBar.firstChild.style.width = ((gi + 1) / gal.length * 100) + '%';
    $$('.lb-thumb', lbStrip).forEach(function (b, k) {
      b.classList.toggle('on', k === gi);
      if (k === gi && b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center' });
    });
  }

  function openLb(key, idx) {
    var arr = G[key]; if (!arr) return;
    gal = arr.map(function (a) { return { src: srcOf(a[0]), cap: a[1] }; });
    gi = Math.min(Math.max(0, idx || 0), gal.length - 1);
    lastFocus = document.activeElement;
    document.body.classList.add('locked');
    lb.classList.add('on');
    ensureLbUi(); buildStrip(); renderLb();
  }
  function closeLb() {
    lb.classList.remove('on');
    document.body.classList.remove('locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function move(d) { if (!gal.length) return; gi = (gi + d + gal.length) % gal.length; renderLb(); }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-gallery]');
    if (t && !t.classList.contains('hidden')) {
      var gkey = t.getAttribute('data-gallery');
      var gidx = parseInt(t.getAttribute('data-index') || '-1', 10);
      if (gidx < 0 && G[gkey]) {
        /* 点哪张图就从哪张开：用文件名反查索引，不再一律从第一张开始 */
        var clk = e.target.closest('img');
        var nm = clk ? (clk.getAttribute('src') || '').split('/').pop().replace(/\.(webp|jpg|png)$/i, '') : '';
        if (nm) G[gkey].forEach(function (a, k) { if (a[0] === nm) gidx = k; });
      }
      openLb(gkey, gidx < 0 ? 0 : gidx);
      return;
    }
    var z = e.target.closest('[data-zoom]');
    if (z) {
      var stage = z.closest('[data-stage-for]');
      var key = stage ? stage.getAttribute('data-stage-for') : null;
      var on = z.querySelector('img.on');
      if (key && G[key] && on) {
        var name = (on.getAttribute('src') || '').split('/').pop().replace('.webp', '');
        var idx = -1;
        G[key].forEach(function (a, k) { if (a[0] === name) idx = k; });
        openLb(key, idx < 0 ? 0 : idx);
      }
      return;
    }
    var b = e.target.closest('[data-lb]');
    if (b) {
      var act = b.getAttribute('data-lb');
      if (act === 'close') closeLb();
      if (act === 'prev') move(-1);
      if (act === 'next') move(1);
      return;
    }
    if (e.target === lb) closeLb();
  });

  addEventListener('keydown', function (e) {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  });

  /* ---------------- video ---------------- */
  $$('[data-video]').forEach(function (box) {
    var v = $('video', box), btn = $('.film-play', box);
    btn.addEventListener('click', function () {
      if (v.paused) {
        $$('[data-video] video').forEach(function (o) { if (o !== v) { o.pause(); o.closest('[data-video]').classList.remove('playing'); } });
        v.muted = false; v.controls = true;
        var p = v.play();
        if (p && p.catch) p.catch(function () { v.muted = true; v.play(); });
        box.classList.add('playing');
        btn.setAttribute('aria-label', '暂停');
      } else {
        v.pause(); box.classList.remove('playing'); btn.setAttribute('aria-label', '播放');
      }
    });
    v.addEventListener('pause', function () { box.classList.remove('playing'); });
    v.addEventListener('play', function () { box.classList.add('playing'); });
  });

  /* ---------------- copy + toast ---------------- */
  var toast = $('#toast'), tt;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add('on');
    clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('on'); }, 1900);
  }
  window.__toast = showToast;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b) return;
    var txt = b.getAttribute('data-copy');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { showToast('已复制 ' + txt); },
        function () { showToast('邮箱：' + txt); });
    } else { showToast('邮箱：' + txt); }
  });
})();
