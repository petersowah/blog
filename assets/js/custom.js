(function () {
  'use strict';

  var root = document.documentElement;

  /* Theme */
  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme');
      if (!current) {
        current = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      }
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* Mobile navigation */
  var navToggle = document.getElementById('nav-toggle');
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        navToggle.click();
        navToggle.focus();
      }
    });
  }

  var setScrolled = function () { root.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', setScrolled, { passive: true });
  setScrolled();

  var navList = document.getElementById('nav-list');
  if (navList) {
    navList.addEventListener('click', function (e) {
      if (e.target.closest('a') && document.body.classList.contains('nav-open')) navToggle.click();
    });
  }

  var graph = document.getElementById('graph');
  if (graph) {
    if ('IntersectionObserver' in window) {
      var gio = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { graph.classList.add('is-drawn'); gio.disconnect(); }
      }, { threshold: 0.15 });
      gio.observe(graph);
    } else {
      graph.classList.add('is-drawn');
    }
  }

  var links = Array.prototype.filter.call(document.querySelectorAll('.nav__link'), function (a) {
    return a.hash && a.pathname === window.location.pathname && document.querySelector(a.hash);
  });
  if (links.length && 'IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.hash.slice(1)] = a; });
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('is-active'); });
        var link = byId[entry.target.id];
        if (link) link.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) { sio.observe(document.getElementById(id)); });
  }

  /* Reading progress */
  var bar = document.getElementById('progress');
  if (bar) {
    var tick = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? window.scrollY / h : 0;
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
    };
    var queued = false;
    window.addEventListener('scroll', function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { tick(); queued = false; });
    }, { passive: true });
    tick();
  }

  /* Copy link */
  var copy = document.getElementById('copy-link');
  if (copy && navigator.clipboard) {
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(copy.dataset.url).then(function () {
        var label = copy.textContent;
        copy.textContent = 'Link copied';
        setTimeout(function () { copy.textContent = label; }, 2000);
      });
    });
  }

  /* Wide tables scroll instead of breaking the measure */
  document.querySelectorAll('.prose table').forEach(function (table) {
    if (table.parentElement.classList.contains('table-wrap')) return;
    var wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });

  /* Responsive video embeds */
  document.querySelectorAll('iframe[src*="youtube.com"], iframe[src*="vimeo.com"]').forEach(function (frame) {
    frame.style.aspectRatio = '16 / 9';
    frame.style.width = '100%';
    frame.style.height = 'auto';
  });
})();
