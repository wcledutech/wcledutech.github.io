(function () {
  var STORAGE_KEY = 'site_lang';
  var DICT_URL = '/assets/data/site-i18n-zh.json?v=20261226-pirls';
  var dictPromise = null;
  var currentLang = 'en';

  // Lossless restoration maps
  var origHtmlMap = new Map();
  var origAttrZhMap = new Map();
  var origTextNodeMap = new Map();
  var origPlaceholderMap = new Map();

  function norm(str) {
    return (str || '').replace(/\s+/g, ' ').trim();
  }

  function isZhPage() {
    return /^\/zh\/?$/i.test(window.location.pathname);
  }

  function getSavedLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('lang');
      if (q === 'zh' || q === 'en') {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return 'en';
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function loadDict() {
    if (!dictPromise) {
      dictPromise = fetch(DICT_URL, { cache: 'default' })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(function (data) {
          if (Array.isArray(data.patterns)) {
            data._compiledPatterns = data.patterns.map(function (p) {
              return { re: new RegExp(p.regex), replace: p.replace };
            });
          } else {
            data._compiledPatterns = [];
          }
          return data;
        });
    }
    return dictPromise;
  }

  function updateToggleButton(lang) {
    var btn = document.getElementById('site-lang-toggle');
    if (!btn) return;
    var label = btn.querySelector('.site-lang-toggle__label');
    if (lang === 'zh') {
      btn.setAttribute('data-lang-state', 'zh');
      btn.setAttribute('aria-label', 'Switch to English');
      btn.setAttribute('title', 'Switch to English');
      if (label) label.textContent = '英文翻译';
    } else {
      btn.setAttribute('data-lang-state', 'en');
      btn.setAttribute('aria-label', '切换至中文版');
      btn.setAttribute('title', '切换至中文版');
      if (label) label.textContent = '中文翻译';
    }
  }

  function restoreEnglish() {
    origHtmlMap.forEach(function (origHtml, el) {
      if (el && el.isConnected) el.innerHTML = origHtml;
    });
    origHtmlMap.clear();

    origAttrZhMap.forEach(function (origText, el) {
      if (el && el.isConnected) el.textContent = origText;
    });
    origAttrZhMap.clear();

    origTextNodeMap.forEach(function (origVal, node) {
      if (node && node.parentNode) node.nodeValue = origVal;
    });
    origTextNodeMap.clear();

    origPlaceholderMap.forEach(function (origPh, input) {
      if (input && input.isConnected) input.setAttribute('placeholder', origPh);
    });
    origPlaceholderMap.clear();

    document.documentElement.lang = 'en';
    document.documentElement.removeAttribute('data-site-lang');
    currentLang = 'en';
    updateToggleButton('en');
    window.dispatchEvent(new Event('resize'));
  }

  function matchPattern(str, compiledPatterns) {
    for (var i = 0; i < compiledPatterns.length; i++) {
      var p = compiledPatterns[i];
      if (p.re.test(str)) {
        return str.replace(p.re, p.replace);
      }
    }
    return null;
  }

  function applyChinese(dict) {
    var htmlDict = dict.html || {};
    var textDict = dict.text || {};
    var phDict = dict.placeholders || {};
    var patterns = dict._compiledPatterns || [];
    var translatedContainers = new Set();

    // 1. Elements with explicit data-zh attribute (e.g. research highlights summaries)
    var dataZhEls = document.querySelectorAll('[data-zh]');
    for (var i = 0; i < dataZhEls.length; i++) {
      var el = dataZhEls[i];
      if (el.closest('#site-lang-toggle')) continue;
      var zhVal = el.getAttribute('data-zh');
      if (!zhVal) continue;
      if (!origAttrZhMap.has(el)) {
        origAttrZhMap.set(el, el.textContent);
      }
      el.textContent = zhVal;
      translatedContainers.add(el);
    }

    // 2. Rich HTML blocks containing inline links/emphasis
    var richCandidates = document.querySelectorAll('p, li, strong');
    for (var j = 0; j < richCandidates.length; j++) {
      var rEl = richCandidates[j];
      if (rEl.closest('#site-lang-toggle')) continue;
      var key = norm(rEl.textContent);
      if (key && Object.prototype.hasOwnProperty.call(htmlDict, key)) {
        if (!origHtmlMap.has(rEl)) {
          origHtmlMap.set(rEl, rEl.innerHTML);
        }
        rEl.innerHTML = htmlDict[key];
        translatedContainers.add(rEl);
      }
    }

    // 3. Elements whose full normalized text matches textDict (handles multi-line paragraphs cleanly)
    var blockCandidates = document.querySelectorAll(
      'h1, h2, h3, h4, p, li, a, span, strong, small, dt, label, option, button, figcaption'
    );
    for (var k = 0; k < blockCandidates.length; k++) {
      var bEl = blockCandidates[k];
      if (bEl.id === 'site-lang-toggle' || bEl.closest('#site-lang-toggle')) continue;
      if (translatedContainers.has(bEl)) continue;
      // Skip if any ancestor was already replaced as rich HTML
      var skipAncestor = false;
      var cur = bEl.parentElement;
      while (cur) {
        if (translatedContainers.has(cur)) {
          skipAncestor = true;
          break;
        }
        cur = cur.parentElement;
      }
      if (skipAncestor) continue;
      // Ordinal suffixes are part of a text key. Keep other inline markup intact.
      var hasOrdinal = bEl.children.length === 1 && bEl.firstElementChild.tagName === 'SUP'
        && /^(st|nd|rd|th)$/.test(bEl.firstElementChild.textContent);
      if (bEl.children.length > 0 && !hasOrdinal) continue;

      var bKey = norm(bEl.textContent);
      if (!bKey) continue;
      var replacement = Object.prototype.hasOwnProperty.call(textDict, bKey)
        ? textDict[bKey]
        : matchPattern(bKey, patterns);

      if (replacement !== null && replacement !== undefined) {
        if (hasOrdinal) {
          origHtmlMap.set(bEl, bEl.innerHTML);
        } else if (!origAttrZhMap.has(bEl)) {
          origAttrZhMap.set(bEl, bEl.textContent);
        }
        bEl.textContent = replacement;
        translatedContainers.add(bEl);
      }
    }

    // 4. Text nodes inside mixed elements (e.g. <a><i class="fas ..."></i> Website</a> or <small>Since 2021: <span>...</span></small>)
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentElement;
      if (!parent) continue;
      var tag = parent.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') continue;
      if (parent.closest('#site-lang-toggle')) continue;

      var inTranslated = false;
      var anc = parent;
      while (anc) {
        if (translatedContainers.has(anc)) {
          inTranslated = true;
          break;
        }
        anc = anc.parentElement;
      }
      if (inTranslated) continue;

      var raw = node.nodeValue;
      var tKey = norm(raw);
      if (!tKey) continue;

      var tRep = Object.prototype.hasOwnProperty.call(textDict, tKey)
        ? textDict[tKey]
        : matchPattern(tKey, patterns);

      if (tRep !== null && tRep !== undefined) {
        if (!origTextNodeMap.has(node)) {
          origTextNodeMap.set(node, raw);
        }
        var lead = /^\s/.test(raw) ? ' ' : '';
        var trail = /\s$/.test(raw) ? ' ' : '';
        node.nodeValue = lead + tRep + trail;
      }
    }

    // 5. Placeholders
    var inputs = document.querySelectorAll('input[placeholder]');
    for (var m = 0; m < inputs.length; m++) {
      var inp = inputs[m];
      var ph = inp.getAttribute('placeholder');
      if (ph && Object.prototype.hasOwnProperty.call(phDict, ph)) {
        if (!origPlaceholderMap.has(inp)) {
          origPlaceholderMap.set(inp, ph);
        }
        inp.setAttribute('placeholder', phDict[ph]);
      }
    }

    document.documentElement.lang = 'zh-Hans';
    document.documentElement.setAttribute('data-site-lang', 'zh');
    currentLang = 'zh';
    updateToggleButton('zh');
    window.dispatchEvent(new Event('resize'));
  }

  function setLanguage(lang) {
    if (isZhPage()) {
      if (lang === 'en') {
        saveLang('en');
        window.location.href = '/';
      }
      return;
    }
    saveLang(lang);
    if (lang === 'zh') {
      loadDict()
        .then(function (dict) {
          applyChinese(dict);
        })
        .catch(function (err) {
          console.error('[site-i18n] Failed to load Chinese dictionary:', err);
        });
    } else {
      restoreEnglish();
    }
  }

  function init() {
    var btn = document.getElementById('site-lang-toggle');
    if (isZhPage()) {
      currentLang = 'zh';
      updateToggleButton('zh');
      if (btn) {
        btn.addEventListener('click', function () {
          setLanguage('en');
        });
      }
      return;
    }

    var initialLang = getSavedLang();
    updateToggleButton(initialLang);

    if (btn) {
      btn.addEventListener('click', function () {
        setLanguage(currentLang === 'zh' ? 'en' : 'zh');
      });
    }

    if (initialLang === 'zh') {
      setLanguage('zh');
    }

    // Re-translate #gs-updated if Google Scholar live stats overwrite it asynchronously
    var gsUpdated = document.getElementById('gs-updated');
    if (gsUpdated && typeof MutationObserver !== 'undefined') {
      var observer = new MutationObserver(function () {
        if (currentLang === 'zh') {
          loadDict().then(function (dict) {
            var curText = norm(gsUpdated.textContent);
            var matched = matchPattern(curText, dict._compiledPatterns || []);
            if (matched && gsUpdated.textContent !== matched) {
              origAttrZhMap.set(gsUpdated, gsUpdated.textContent);
              gsUpdated.textContent = matched;
            }
          });
        }
      });
      observer.observe(gsUpdated, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
