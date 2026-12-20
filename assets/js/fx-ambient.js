/* ===== 背景氛围：注入极光/点阵/微光，滚动与指针轻微联动（不阻塞首屏） ===== */
(function () {
  'use strict';
  var d = document;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer:fine)').matches;

  var aurora = d.createElement('div');
  aurora.className = 'fx-aurora';
  aurora.setAttribute('aria-hidden', 'true');
  aurora.innerHTML = '<i></i><i></i><i></i><i></i>';
  var dots = d.createElement('div');
  dots.className = 'fx-dots';
  dots.setAttribute('aria-hidden', 'true');
  d.body.insertBefore(aurora, d.body.firstChild);
  d.body.insertBefore(dots, aurora.nextSibling);

  if (reduce) return;

  /* 滚动：极光整体缓慢位移，做出「背景比内容慢」的层次 */
  var y = 0, cur = 0;
  addEventListener('scroll', function () { y = scrollY; }, { passive: true });
  (function loop() {
    cur += (y - cur) * 0.06;
    var s = Math.min(1, cur / innerHeight);
    aurora.style.transform = 'translate3d(0,' + (-cur * 0.06).toFixed(1) + 'px,0)';
    dots.style.transform = 'translate3d(0,' + (-cur * 0.02).toFixed(1) + 'px,0)';
    aurora.style.opacity = (0.92 - s * 0.25).toFixed(3);
    requestAnimationFrame(loop);
  })();

  /* 桌面端：一团暖光跟着指针（低透明度，仅作呼吸感） */
  if (fine) {
    var glow = d.createElement('div');
    glow.className = 'fx-glow';
    glow.setAttribute('aria-hidden', 'true');
    d.body.appendChild(glow);
    var mx = innerWidth / 2, my = innerHeight / 2, gx = mx, gy = my, on = false;
    addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!on) { on = true; d.body.classList.add('fx-glow-on'); }
    }, { passive: true });
    addEventListener('mouseleave', function () { d.body.classList.remove('fx-glow-on'); });
    (function gl() {
      gx += (mx - gx) * 0.08; gy += (my - gy) * 0.08;
      glow.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,' + (gy + scrollY * 0).toFixed(1) + 'px,0)';
      requestAnimationFrame(gl);
    })();
  }
})();
