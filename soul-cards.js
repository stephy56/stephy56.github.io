/* Soul Cards invitation (Artsoulogy). Adds the menu link on every page that
   loads this file, and the welcome pop-up on the homepage. The pop-up shows
   once per device and stops by itself on POPUP_ENDS. */
(function () {
  var URL_BASE = 'https://www.artsoulogy.com/soul-cards/';
  var POPUP_ENDS = new Date(2027, 1, 1); // 1 February 2027
  var KEY = 'soul-cards-pop', PREVIEW = !!window.SOUL_CARDS_PREVIEW;

  function setLinks() {
    var zh = document.documentElement.lang === 'zh-Hant';
    document.querySelectorAll('[data-soul-cards]').forEach(function (a) { a.href = URL_BASE + '?lang=' + (zh ? 'zh' : 'en'); });
  }

  function addMenu(list) {
    if (!list || list.querySelector('[data-soul-cards]')) return;
    var li = document.createElement('li');
    li.innerHTML = '<a data-soul-cards target="_blank" rel="noopener" data-en="Soul Cards" data-zh="抽一張牌">Soul Cards</a>';
    var contact = list.querySelector('a[href$="contact.html"]');
    list.insertBefore(li, contact ? contact.parentNode : null);
  }

  function popup() {
    var seen = false;
    try { seen = !!localStorage.getItem(KEY); } catch (e) {}
    if (!PREVIEW && (seen || new Date() >= POPUP_ENDS)) return;
    var img = function (n) { return '<img src="images/soul-cards/face-' + n + '.webp" alt="" width="600" height="840">'; };
    var pop = document.createElement('div');
    pop.className = 'sc-pop';
    pop.innerHTML = '<div class="sc-panel" role="dialog" aria-modal="true" aria-labelledby="sc-title">' +
      '<button type="button" class="sc-x" data-en-aria="Close" data-zh-aria="關閉" aria-label="Close"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>' +
      '<div class="sc-art"><span class="sc-fan">' + img('explorer') + img('witness') + img('mender') + '</span></div>' +
      '<div class="sc-copy"><h2 id="sc-title" data-en="Come and play. A card is waiting." data-zh-html="來玩吧，<br>有一張牌在等你"></h2>' +
      '<p data-en="Look back at 2026, pick a card, and draw your 2027." data-zh-html="回頭看看 2026，<br>選一張牌，畫下你的 2027。"></p>' +
      '<a class="btn btn-primary btn-arrow sc-go" data-soul-cards target="_blank" rel="noopener" data-en="Pick your card" data-zh="選一張牌"></a>' +
      '<button type="button" class="sc-later" data-en="Maybe later" data-zh="先逛逛網站"></button></div></div>';
    document.body.appendChild(pop);
    var before;
    function close() {
      pop.classList.remove('sc-open');
      try { localStorage.setItem(KEY, 'seen'); } catch (e) {}
      document.removeEventListener('keydown', keys);
      if (before && before.focus) before.focus({ preventScroll: true });
    }
    function keys(e) {
      if (e.key === 'Escape') return close();
      if (e.key !== 'Tab') return;
      var f = pop.querySelectorAll('a,button'), a = document.activeElement;
      if (!pop.contains(a) || (e.shiftKey && a === f[0]) || (!e.shiftKey && a === f[f.length - 1])) {
        e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus();
      }
    }
    function open() {
      before = document.activeElement;
      pop.classList.add('sc-open');
      document.addEventListener('keydown', keys);
      setTimeout(function () { pop.querySelector('.sc-go').focus({ preventScroll: true }); }, 60);
    }
    pop.addEventListener('click', function (e) { if (e.target === pop || e.target.closest('.sc-x,.sc-later,.sc-go')) close(); });
    setTimeout(open, 1200);
    window.openSoulCards = open;
  }

  function init() {
    addMenu(document.querySelector('.nav-links'));
    addMenu(document.querySelector('#mobileMenu ul'));
    if (document.querySelector('.home-hero')) popup();
    new MutationObserver(setLinks).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    if (window.setSiteLang) window.setSiteLang(document.documentElement.lang === 'zh-Hant' ? 'zh' : 'en');
    setLinks();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
