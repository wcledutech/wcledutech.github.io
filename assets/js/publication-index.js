(function () {
  'use strict';

  var root = document.getElementById('publication-index');
  if (!root) return;

  function byId(id) { return document.getElementById(id); }
  function all(selector, scope) { return Array.prototype.slice.call((scope || root).querySelectorAll(selector)); }

  var form = byId('publication-filters');
  var search = byId('publication-search');
  var type = byId('publication-type');
  var order = byId('publication-order');
  var results = byId('publication-results');
  var count = byId('publication-count');
  var reset = byId('publication-reset');
  var empty = byId('publication-empty');
  var viewControl = byId('publication-view');
  var savedTab = byId('publication-saved-tab');
  var reader = byId('paper-reader');
  var groups = all('.index-year-group');
  var tabs = all('.index-tabs button');
  var currentYear = '';
  var openEntry = null;
  var SAVED_KEY = 'publication_saved';
  var VIEW_KEY = 'publication_view';

  var TEXT = {
    en: {
      records: function (n) { return n + (n === 1 ? ' record' : ' records'); },
      some: function (n, total) { return n + ' of ' + total + ' records'; },
      save: 'Save', saved: 'Saved', copy: 'Copy citation', copied: 'Copied', all: 'All',
      open: 'Read at publisher', citation: 'Citation', previous: 'Previous', next: 'Next', shelf: 'Shelf', list: 'List', close: 'Close'
    },
    zh: {
      records: function (n) { return n + ' 篇文献'; },
      some: function (n, total) { return '共 ' + total + ' 篇，当前显示 ' + n + ' 篇'; },
      save: '收藏', saved: '已收藏', copy: '复制引用', copied: '已复制', all: '全部',
      open: '前往出版社阅读', citation: '引用格式', previous: '上一篇', next: '下一篇', shelf: '书架', list: '列表', close: '关闭'
    }
  };
  function text() { return TEXT[document.documentElement.getAttribute('data-site-lang') === 'zh' ? 'zh' : 'en']; }

  function normalize(value) {
    return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  var saved = {};
  try { (JSON.parse(localStorage.getItem(SAVED_KEY)) || []).forEach(function (doi) { saved[doi] = true; }); } catch (error) {}

  var entries = all('.index-entry').map(function (element) {
    var searchable = element.cloneNode(true);
    all('.index-entry-jif, .index-entry-citation, .shelf-title, .shelf-cover, .shelf-save', searchable).forEach(function (node) { node.remove(); });
    return {
      element: element,
      doi: element.dataset.doi,
      year: element.dataset.year,
      type: element.dataset.type,
      text: normalize(searchable.textContent + ' ' + element.dataset.year + ' ' + element.dataset.type)
    };
  });
  var known = {};
  entries.forEach(function (entry) { known[entry.doi] = true; });
  Object.keys(saved).forEach(function (doi) { if (!known[doi]) delete saved[doi]; });

  function validOption(select, value) {
    return Array.prototype.some.call(select.options, function (option) { return option.value === value; });
  }

  function restoreFilters() {
    var params = new URLSearchParams(window.location.search);
    var year = params.get('year') || '';
    search.value = params.get('q') || '';
    currentYear = year !== 'saved' && tabs.some(function (tab) { return tab.dataset.year === year; }) ? year : '';
    type.value = validOption(type, params.get('type')) ? params.get('type') : '';
    order.value = params.get('order') === 'oldest' ? 'oldest' : 'newest';
  }

  function saveFilters() {
    var url = new URL(window.location.href);
    var values = {
      q: search.value.trim(),
      year: currentYear === 'saved' ? '' : currentYear,
      type: type.value,
      order: order.value === 'oldest' ? 'oldest' : ''
    };
    Object.keys(values).forEach(function (key) {
      if (values[key]) url.searchParams.set(key, values[key]);
      else url.searchParams.delete(key);
    });
    if (url.href !== window.location.href) window.history.replaceState(null, '', url.href);
  }

  function markSaved(button, on) {
    button.setAttribute('aria-pressed', String(on));
  }

  function render(save) {
    var savedCount = Object.keys(saved).length;
    if (currentYear === 'saved' && !savedCount) currentYear = '';
    var query = normalize(search.value);
    var terms = query ? query.split(/\s+/) : [];
    var visible = 0;
    var yearCounts = {};

    entries.forEach(function (entry) {
      var matches = (!currentYear || (currentYear === 'saved' ? saved[entry.doi] : entry.year === currentYear))
        && (!type.value || entry.type === type.value)
        && terms.every(function (term) { return entry.text.indexOf(term) !== -1; });
      entry.element.hidden = !matches;
      entry.element.classList.toggle('is-first-visible', !!matches && !yearCounts[entry.year]);
      if (matches) {
        visible++;
        yearCounts[entry.year] = (yearCounts[entry.year] || 0) + 1;
      }
      var button = entry.element.querySelector('.shelf-save');
      markSaved(button, !!saved[entry.doi]);
      button.setAttribute('aria-label', saved[entry.doi] ? text().saved : text().save);
    });

    groups.sort(function (a, b) {
      return order.value === 'oldest' ? Number(a.dataset.year) - Number(b.dataset.year) : Number(b.dataset.year) - Number(a.dataset.year);
    }).forEach(function (group) {
      var number = yearCounts[group.dataset.year] || 0;
      group.hidden = number === 0;
      group.querySelector('.index-year-count').textContent = text().records(number);
      results.appendChild(group);
    });

    tabs.forEach(function (tab) { tab.setAttribute('aria-pressed', String(tab.dataset.year === currentYear)); });
    savedTab.hidden = !savedCount;
    savedTab.querySelector('small').textContent = savedCount;
    count.textContent = visible === entries.length ? text().records(visible) : text().some(visible, entries.length);
    empty.hidden = visible !== 0;
    reset.hidden = !(search.value || currentYear || type.value || order.value !== 'newest');
    if (save) saveFilters();
  }

  function setView(view, remember) {
    root.classList.toggle('is-shelf', view === 'shelf');
    root.classList.toggle('is-list', view === 'list');
    all('button', viewControl).forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.view === view)); });
    if (remember) try { localStorage.setItem(VIEW_KEY, view); } catch (error) {}
  }

  function toggleSaved(doi) {
    if (saved[doi]) delete saved[doi];
    else saved[doi] = true;
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(Object.keys(saved))); } catch (error) {}
    render(false);
  }

  /* Reader: first page beside the full record. */
  var part = {
    cover: reader.querySelector('.reader-cover'),
    content: reader.querySelector('.reader-content'),
    citation: reader.querySelector('.reader-citation p'),
    open: reader.querySelector('.reader-open'),
    copy: reader.querySelector('.reader-copy'),
    save: reader.querySelector('.reader-save'),
    position: reader.querySelector('.reader-position'),
    steps: all('.reader-pager button', reader)
  };
  var copyTimer;

  function visibleEntries() {
    // Follow the order on the page, which can differ from the data order.
    return all('.index-entry').filter(function (element) { return !element.hidden; });
  }

  function label(element, value) { element.querySelector('span').textContent = value; }

  function labelReader() {
    var t = text();
    label(part.open, t.open);
    label(part.copy, t.copy);
    label(part.save, openEntry && saved[openEntry.dataset.doi] ? t.saved : t.save);
    markSaved(part.save, !!(openEntry && saved[openEntry.dataset.doi]));
    label(part.steps[0], t.previous);
    label(part.steps[1], t.next);
    reader.querySelector('.reader-citation h4').textContent = t.citation;
    reader.querySelector('.reader-close').setAttribute('aria-label', t.close);
  }

  function showPaper(element) {
    openEntry = element;
    clearTimeout(copyTimer);
    var cover = element.querySelector('.shelf-cover').cloneNode(true);
    cover.removeAttribute('loading');
    if (cover.dataset.large) {
      // Keep the small picture on screen until the large one is ready.
      var large = new Image();
      large.onload = function () { cover.src = large.src; };
      large.src = cover.dataset.large;
    }
    part.cover.replaceChildren(cover);
    var article = element.querySelector('article').cloneNode(true);
    part.citation.textContent = article.querySelector('.index-entry-citation').textContent;
    article.querySelector('.index-entry-citation').remove();
    article.querySelector('h3').id = 'paper-reader-title';
    part.content.replaceChildren(article);
    part.open.href = element.querySelector('.index-entry-doi a').href;
    var list = visibleEntries();
    var index = list.indexOf(element);
    part.position.textContent = (index + 1) + ' / ' + list.length;
    part.steps[0].disabled = index <= 0;
    part.steps[1].disabled = index === list.length - 1;
    labelReader();
    if (!reader.open) {
      reader.showModal();
      document.documentElement.classList.add('is-reading');
    }
    reader.querySelector('.reader-body').scrollTop = 0;
  }

  function step(by) {
    var list = visibleEntries();
    var next = list[list.indexOf(openEntry) + by];
    if (next) showPaper(next);
  }

  results.addEventListener('click', function (event) {
    var entry = event.target.closest('.index-entry');
    if (!entry) return;
    if (event.target.closest('.shelf-save')) toggleSaved(entry.dataset.doi);
    else if (event.target.closest('.shelf-item')) showPaper(entry);
  });
  reader.addEventListener('click', function (event) { if (event.target === reader) reader.close(); });
  reader.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'ArrowRight') step(1);
  });
  reader.addEventListener('close', function () {
    document.documentElement.classList.remove('is-reading');
    var button = openEntry && !openEntry.hidden && openEntry.querySelector('.shelf-book');
    openEntry = null;
    if (button) button.focus({ preventScroll: true });
  });
  reader.querySelector('.reader-close').addEventListener('click', function () { reader.close(); });
  part.steps.forEach(function (button) { button.addEventListener('click', function () { step(Number(button.dataset.step)); }); });
  part.save.addEventListener('click', function () { toggleSaved(openEntry.dataset.doi); labelReader(); });
  part.copy.addEventListener('click', function () {
    navigator.clipboard.writeText(part.citation.textContent).then(function () {
      label(part.copy, text().copied);
      clearTimeout(copyTimer);
      copyTimer = setTimeout(labelReader, 1800);
    }, function () {
      window.getSelection().selectAllChildren(part.citation);
    });
  });

  form.addEventListener('submit', function (event) { event.preventDefault(); render(true); });
  search.addEventListener('input', function () { render(true); });
  [type, order].forEach(function (control) { control.addEventListener('change', function () { render(true); }); });
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { currentYear = tab.dataset.year; render(true); });
  });
  all('button', viewControl).forEach(function (button) {
    button.addEventListener('click', function () { setView(button.dataset.view, true); });
  });
  form.addEventListener('reset', function (event) {
    event.preventDefault();
    search.value = '';
    currentYear = '';
    type.value = '';
    order.value = 'newest';
    render(true);
    search.focus();
  });
  window.addEventListener('popstate', function () { restoreFilters(); render(false); });

  /* The site translator changes this attribute after swapping its own text. */
  function relabel() {
    var t = text();
    label(tabs[0], t.all);
    label(savedTab, t.saved);
    all('button', viewControl).forEach(function (button) { label(button, t[button.dataset.view]); });
    labelReader();
    render(false);
  }
  new MutationObserver(relabel).observe(document.documentElement, { attributes: true, attributeFilter: ['data-site-lang'] });

  restoreFilters();
  setView(root.classList.contains('is-list') ? 'list' : 'shelf', false);
  relabel();
  form.hidden = false;
  viewControl.hidden = false;
  byId('publication-order-control').hidden = false;
})();
