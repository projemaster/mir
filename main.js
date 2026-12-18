/**
 * MİR ELEKTRİK PROJE OFİSİ - HAFİF ETKİLEŞİM VE ANINDA ÖN YÜKLEME SCRIPTI
 * Boyut: < 3 KB | Sıfır Bağımlılık | Tüm Ekranlar İçin Erişilebilir
 */
document.addEventListener('DOMContentLoaded', function () {
  // 1. Mobil Menü Aç / Kapa
  var toggleBtn = document.querySelector('.menu-toggle');
  var siteNav = document.querySelector('.site-nav');

  if (toggleBtn && siteNav) {
    toggleBtn.addEventListener('click', function () {
      var isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', !isExpanded);
      siteNav.classList.toggle('active');
    });
  }

  // 2. Mobil / Dokunmatik Ekranda Açılır Menü Desteği
  var dropdownParents = document.querySelectorAll('.has-dropdown > .nav-link');
  dropdownParents.forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      if (window.innerWidth <= 1024) {
        var parentLi = trigger.parentElement;
        if (!parentLi.classList.contains('open')) {
          e.preventDefault();
          document.querySelectorAll('.has-dropdown.open').forEach(function (el) {
            if (el !== parentLi) el.classList.remove('open');
          });
          parentLi.classList.add('open');
        }
      }
    });
  });

  // 3. Teknik Rehber Sekmeleri (Tabs)
  var tabButtons = document.querySelectorAll('.tab-btn[data-tab]');
  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var container = btn.closest('.tabs-container');
      if (!container) return;
      var targetId = btn.getAttribute('data-tab');
      container.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
      container.querySelectorAll('.tab-panel').forEach(function (p) { p.classList.remove('active'); });
      btn.classList.add('active');
      var panel = container.querySelector('#' + targetId);
      if (panel) panel.classList.add('active');
    });
  });

  // 4. Tarayıcı Seviyesinde Hızlı Ön Yükleme (Instant Prefetch)
  var prefetchedUrls = new Set();
  function prefetchLink(url) {
    if (!url || prefetchedUrls.has(url) || url.startsWith('http') || url.startsWith('#') || url.startsWith('tel:') || url.startsWith('mailto:')) {
      return;
    }
    prefetchedUrls.add(url);
    var linkEl = document.createElement('link');
    linkEl.rel = 'prefetch';
    linkEl.href = url;
    document.head.appendChild(linkEl);
  }

  var internalLinks = document.querySelectorAll('a[href^="/"], a[href$=".html"]');
  internalLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    link.addEventListener('mouseenter', function () {
      prefetchLink(href);
    }, { passive: true });
    link.addEventListener('touchstart', function () {
      prefetchLink(href);
    }, { passive: true });
  });
});
