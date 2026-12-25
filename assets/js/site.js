/*
 * BISage guides: shared page behaviour.
 *
 * Every page carries the same empty shells:
 *   <nav class="sidebar" id="sidebar"></nav>   the guide's navigation, drawn from NAV below
 *   <aside class="toc" id="toc"></aside>       "On this page", drawn from the page's <h2>s
 *   <div id="pager"></div>                     previous / next page, in NAV order
 * so adding a page means adding one line to NAV, and nothing else is copied between pages.
 */
(function () {
  'use strict';

  // ---- light / dark ----
  // The reader's choice is kept in the browser; until they make one, follow the system setting.
  var KEY = 'bisage-guides-theme';
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var stored = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var chosen = stored();
  var themeButton = document.createElement('button');
  themeButton.type = 'button';
  themeButton.className = 'theme-toggle';
  function applyTheme() {
    var dark = chosen ? chosen === 'dark' : system.matches;
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    themeButton.textContent = dark ? '\u2600 Light' : '\u263E Dark';
    themeButton.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' mode');
  }
  applyTheme();
  system.addEventListener('change', applyTheme);
  themeButton.addEventListener('click', function () {
    chosen = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, chosen); } catch (e) { /* private window: keep it for this page */ }
    applyTheme();
  });
  var header = document.querySelector('.site-header');
  if (header) header.appendChild(themeButton);

  // The site root, worked out from this script's own address (…/assets/js/site.js).
  // It is right both on GitHub Pages (https://<owner>.github.io/<repo>/) and when a page
  // is opened straight from disk or a local server, so no base path is written anywhere.
  var ROOT = new URL('../../', document.currentScript.src);

  var NAV = [
    { section: 'Job Card', pages: [
      { href: 'job-card/index.html', title: 'Overview' },
      { href: 'job-card/walkthrough.html', title: 'Walkthrough: one vehicle\'s visit' },
    ]},
    { section: 'Using job cards', pages: [
      { href: 'job-card/list.html', title: 'The job card list' },
      { href: 'job-card/form.html', title: 'The job card form' },
      { href: 'job-card/stages.html', title: 'Stages and moves' },
      { href: 'job-card/printing.html', title: 'Printing and paper floor entry' },
      { href: 'job-card/phone.html', title: 'On the phone: floor board' },
      { href: 'job-card/gate-pass.html', title: 'Gate Pass' },
    ]},
    { section: 'Settings', pages: [
      { href: 'job-card/setting.html', title: 'Job Card Setting' },
      { href: 'job-card/master-lists.html', title: 'Master Lists' },
    ]},
    { section: 'Reports', pages: [
      { href: 'job-card/report.html', title: 'Job Card Report' },
    ]},
    { section: 'Help', pages: [
      { href: 'job-card/permissions.html', title: 'Permissions' },
      { href: 'job-card/troubleshooting.html', title: 'Troubleshooting' },
    ]},
    { section: 'Pharmacy', pages: [
      { href: 'pharmacy/index.html', title: 'Overview' },
      { href: 'pharmacy/walkthrough.html', title: 'Walkthrough: one medicine' },
      { href: 'pharmacy/licence.html', title: 'Drug licence numbers' },
      { href: 'pharmacy/items.html', title: 'Medicine details' },
      { href: 'pharmacy/attributes.html', title: 'Where details show' },
    ]},
    { section: 'Daily work', pages: [
      { href: 'pharmacy/purchase.html', title: 'Buying medicines' },
      { href: 'pharmacy/selling.html', title: 'Selling at POS' },
      { href: 'pharmacy/expiry.html', title: 'Expiry and batch stock' },
      { href: 'pharmacy/wastage.html', title: 'Expired and damaged stock' },
      { href: 'pharmacy/prescriptions.html', title: 'Prescriptions and prescribers' },
    ]},
    { section: 'Open Orders by Item', pages: [
      { href: 'open-orders/index.html', title: 'Overview' },
      { href: 'open-orders/walkthrough.html', title: 'Walkthrough: one item' },
      { href: 'open-orders/using.html', title: 'The report in detail' },
      { href: 'open-orders/connections.html', title: 'What changes the numbers' },
    ]},
  ];

  /**
   * Is `page` (one NAV entry) the page now on screen?
   * `here` is the current address with its #fragment and ?query removed.
   */
  function isCurrent(page, here) {
    return samePage(new URL(page.href, ROOT).href, here);
  }

  // Two addresses name the same page once both are spelled the way GitHub Pages serves them:
  // a folder address ("…/job-card/") is its index.html, and an address without an extension
  // ("…/job-card/form") is the .html file. Letter case is ignored, as Windows and a local
  // preview serve either spelling.
  function samePage(a, b) {
    var canon = function (u) {
      u = decodeURI(u).toLowerCase();
      if (u.endsWith('/')) return u + 'index.html';
      if (!/\.[a-z0-9]+$/.test(u.slice(u.lastIndexOf('/') + 1))) return u + '.html';
      return u;
    };
    return canon(a) === canon(b);
  }

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }

  var here = location.href.split('#')[0].split('?')[0];
  var flat = [];
  var currentIndex = -1;

  // ---- sidebar ----
  var sidebar = document.getElementById('sidebar');
  // Show only the guide the current page belongs to (its top folder); other pages show all.
  var guideOf = function (group) { return group.pages[0].href.split('/')[0]; };
  var guide = here.slice(ROOT.href.length).split('/')[0].toLowerCase();
  var known = NAV.some(function (g) { return guideOf(g) === guide; });
  NAV.filter(function (g) { return !known || guideOf(g) === guide; }).forEach(function (group) {
    var ul = el('ul');
    group.pages.forEach(function (page) {
      var a = el('a', { href: new URL(page.href, ROOT).href }, page.title);
      if (isCurrent(page, here)) { a.className = 'active'; currentIndex = flat.length; }
      flat.push(page);
      var li = el('li'); li.appendChild(a); ul.appendChild(li);
    });
    if (sidebar) { sidebar.appendChild(el('h3', null, group.section)); sidebar.appendChild(ul); }
  });

  // ---- on this page ----
  var toc = document.getElementById('toc');
  var heads = document.querySelectorAll('main h2[id]');
  if (toc && heads.length > 1) {
    toc.appendChild(el('strong', null, 'On this page'));
    var tul = el('ul');
    heads.forEach(function (h) {
      var li = el('li'); li.appendChild(el('a', { href: '#' + h.id }, h.textContent)); tul.appendChild(li);
    });
    toc.appendChild(tul);
  }

  // ---- previous / next ----
  var pager = document.getElementById('pager');
  if (pager && currentIndex >= 0) {
    pager.className = 'pager';
    var prev = flat[currentIndex - 1], next = flat[currentIndex + 1];
    if (prev) {
      var p = el('a', { href: new URL(prev.href, ROOT).href, class: 'prev' });
      p.appendChild(el('small', null, 'Previous')); p.appendChild(document.createTextNode(prev.title));
      pager.appendChild(p);
    }
    if (next) {
      var n = el('a', { href: new URL(next.href, ROOT).href, class: 'next' });
      n.appendChild(el('small', null, 'Next')); n.appendChild(document.createTextNode(next.title));
      pager.appendChild(n);
    }
  }

  // ---- phone menu ----
  var toggle = document.querySelector('.menu-toggle');
  if (toggle) toggle.addEventListener('click', function () { document.body.classList.toggle('nav-open'); });

  // ---- click a screenshot to see it full size ----
  var box = el('div', { class: 'lightbox', role: 'dialog', 'aria-label': 'Enlarged screenshot' });
  var big = el('img', { alt: '' });
  box.appendChild(big);
  document.body.appendChild(box);
  document.querySelectorAll('main figure img').forEach(function (img) {
    img.addEventListener('click', function () { big.src = img.src; big.alt = img.alt; box.classList.add('open'); });
  });
  box.addEventListener('click', function () { box.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') box.classList.remove('open'); });
})();
