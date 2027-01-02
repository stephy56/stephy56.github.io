/* Visitor statistics (Microsoft Clarity), only after the visitor says yes.
   Not included on: the letter, make-yours, contact, the children's book, the CPA tool.
   To stop using Clarity everywhere, empty PROJECT_ID. */
(function () {
  var PROJECT_ID = '102jqp58lfr';
  var HOSTS = ['stephyhsu.space', 'www.stephyhsu.space'];
  var KEY = 'site-stats';
  var html = document.documentElement;
  var controlsOnly = !!document.querySelector('[data-stats-controls]');
  var loaded = false;
  var T = {
    zh: { label: '訪客統計', text: '可以讓我看看大家在這裡逛了哪些地方嗎？我會用 Microsoft Clarity 記錄點擊和停留時間，好把網站整理得更好。不同意也完全沒關係。', yes: '可以', no: '不要', more: '隱私說明', on: '目前：你同意了訪客統計。', off: '目前：沒有記錄你的瀏覽。' },
    en: { label: 'Visitor statistics', text: 'May I see which parts of this site people wander through? I use Microsoft Clarity to record clicks and time spent, so I can make it better. Saying no is completely fine.', yes: 'Yes', no: 'No', more: 'Privacy', on: 'Right now: you have said yes to visitor statistics.', off: 'Right now: your visit is not being recorded.' }
  };

  function lang() { return /^zh/i.test(html.lang) ? 'zh' : 'en'; }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    if (loaded || controlsOnly || !PROJECT_ID || HOSTS.indexOf(location.hostname) < 0) return;
    loaded = true;
    document.body.setAttribute('data-clarity-mask', 'true'); // hide page text in recordings
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.clarity.ms/tag/' + PROJECT_ID;
    document.head.appendChild(s);
  }

  function clearCookies() {
    ['_clck', '_clsk'].forEach(function (n) {
      ['', ';domain=' + location.hostname, ';domain=.stephyhsu.space'].forEach(function (d) {
        document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
  }

  function choose(v) {
    set(v);
    if (v === 'yes') load(); else clearCookies();
    if (box) { box.remove(); box = null; }
    paint();
  }

  var box = null, painters = [];
  function paint() { painters.forEach(function (f) { f(T[lang()]); }); }
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function button(name, v) {
    var b = el('button', 'st-' + v); b.type = 'button';
    b.onclick = function () { choose(v); };
    painters.push(function (t) { b.textContent = t[name]; });
    return b;
  }

  function banner() {
    box = el('section', 'st-box');
    var art = el('img'); art.src = '/images/dream/swan.webp'; art.alt = '';
    var p = el('p'), a = el('a'), row = el('div', 'st-row'); a.href = '/privacy.html';
    row.append(button('yes', 'yes'), button('no', 'no'), a);
    box.append(art, p, row);
    var mine = box;
    painters.push(function (t) { mine.setAttribute('aria-label', t.label); p.textContent = t.text; a.textContent = t.more; });
    document.body.appendChild(box);
  }

  function footerLink() {
    var a = el('a', 'st-link'); a.href = '/privacy.html';
    painters.push(function (t) { a.textContent = t.more; });
    var f = document.querySelector('footer .footer-meta') || document.querySelector('footer.f .w');
    if (f) f.appendChild(a);
    else { var d = el('div', 'st-foot'); d.appendChild(a); document.body.appendChild(d); }
  }

  function init() {
    var css = el('style');
    css.textContent =
      '.st-box{position:fixed;left:18px;bottom:18px;z-index:4000;width:min(390px,calc(100vw - 36px));padding:24px 28px 20px;background:#faf9f5;color:#102B53;border-radius:34px 46px 30px 50px/42px 32px 48px 34px;box-shadow:0 18px 44px -14px rgba(16,43,83,.45);font:400 15px/1.7 Manrope,"Noto Sans TC","PingFang TC",sans-serif}' +
      '.st-box img{position:absolute;right:26px;bottom:calc(100% - 15px);width:92px;height:auto;pointer-events:none}' +
      '.st-box p{margin:0 0 12px}.st-row,.st-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
      '.st-yes,.st-no{font:600 15px/1 Manrope,"Noto Sans TC","PingFang TC",sans-serif;min-height:44px;min-width:84px;padding:0 20px;border-radius:24px 20px 26px 18px;border:1.5px solid #102B53;background:#e1cfe5;color:#102B53;cursor:pointer}' +
      '.st-yes:hover,.st-no:hover{background:#CEB5D4}.st-row a{color:#102B53;padding:12px 6px;font-size:14px}' +
      '.st-box :focus-visible,.st-controls :focus-visible{outline:3px solid #b896c0;outline-offset:3px}' +
      '.st-link{color:inherit}.st-foot{text-align:center;padding:18px;font-size:14px;color:#50698D}' +
      '@media print{.st-box{display:none}}';
    document.head.appendChild(css);
    footerLink();
    var ctl = document.querySelector('[data-stats-controls]');
    if (ctl) {
      var s = el('p'), r = el('div', 'st-controls'); s.setAttribute('role', 'status');
      r.append(button('yes', 'yes'), button('no', 'no')); ctl.append(s, r);
      painters.push(function (t) { s.textContent = get() === 'yes' ? t.on : t.off; });
    }
    var v = get();
    if (v === 'yes') load();
    else if (!v && !ctl && !navigator.globalPrivacyControl) banner();
    paint();
    new MutationObserver(paint).observe(html, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
