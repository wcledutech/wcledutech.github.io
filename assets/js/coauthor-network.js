/* Interactive coauthorship network for /collaboration/.
   Counts are computed in the browser from the site's publication index
   (journal articles only), so the figure updates when the index does. */
(function () {
  'use strict';

  var root = document.getElementById('coauthorship-network');
  if (!root || !window.fetch) return;

  var ME = 'Chengliang Wang';
  var ALIASES = { 'Chenliang Wang': ME, 'Cheng-liang Wang': ME };
  var MIN_PAPERS = 3;   // articles with the site owner needed to appear
  var MIN_SHARED = 2;   // joint articles needed for a coauthor-coauthor link

  var GROUPS = {
    design:   { color: '#007f66', text: '#ffffff', en: 'AI and learning design', zh: '人工智能与学习设计' },
    review:   { color: '#5f6fc6', text: '#ffffff', en: 'Educational research synthesis', zh: '教育研究综合' },
    adoption: { color: '#a9481f', text: '#ffffff', en: 'Technology adoption', zh: '技术采纳' },
    srl:      { color: '#bf8526', text: '#1f2523', en: 'Self-regulated learning', zh: '自我调节学习' }
  };

  /* g: community (Louvain result); w: position on wide figures; n: on narrow ones.
     Coauthors who are not listed here are placed automatically. */
  var PEOPLE = {
    'Chengliang Wang': { w: [.500, .480], n: [.50, .415] },
    'Junwu Yang':      { g: 'design', w: [.200, .095], n: [.13, .075] },
    'Xianru Shang':    { g: 'design', w: [.385, .090], n: [.37, .050] },
    'Jingyao Wang':    { g: 'design', w: [.075, .220], n: [.10, .215] },
    'Haoming Wang':    { g: 'design', w: [.300, .260], n: [.33, .205] },
    'Yupeng Lin':      { g: 'design', w: [.105, .430], n: [.09, .355] },
    'Xiaojiao Chen':   { g: 'design', w: [.275, .545], n: [.22, .500] },
    'Zhebing Hu':      { g: 'design', w: [.065, .680], n: [.09, .640] },
    'Yuanyuan Li':     { g: 'design', w: [.180, .855], n: [.17, .800] },
    'Xiaoqing Gu':     { g: 'design', w: [.330, .800], n: [.37, .690] },
    'Rustam Shadiev':  { g: 'review', w: [.550, .090], n: [.62, .050] },
    'Shusheng Shen':   { g: 'review', w: [.730, .085], n: [.87, .070] },
    'Yuhui Jing':      { g: 'review', w: [.650, .235], n: [.67, .195] },
    'Keke Zhu':        { g: 'review', w: [.860, .155], n: [.90, .215] },
    'Yidan Liu':       { g: 'review', w: [.925, .335], n: [.92, .355] },
    'Jian Dai':        { g: 'review', w: [.770, .420], n: [.79, .490] },
    'Qing Bian':       { g: 'adoption', w: [.935, .555], n: [.92, .650] },
    'Ai Ping Teoh':    { g: 'adoption', w: [.850, .715], n: [.85, .800] },
    'Teng Yu':         { g: 'adoption', w: [.675, .755], n: [.62, .680] },
    'Junyun Liao':     { g: 'adoption', w: [.855, .900], n: [.66, .905] },
    'Jun Xu':          { g: 'srl', w: [.430, .890], n: [.24, .935] },
    'Yuying Luo':      { g: 'srl', w: [.540, .885], n: [.44, .890] }
  };

  var PROFILES = {
    'Yupeng Lin': 'https://www.researchgate.net/profile/Yupeng-Lin',
    'Haoming Wang': 'https://frank-haoming.github.io',
    'Teng Yu': 'https://scholar.google.com/citations?user=P6iOYgQAAAAJ&hl=en',
    'Yuanyuan Li': 'https://scholar.google.com/citations?user=I7Go3k0AAAAJ&hl=en',
    'Xiaojiao Chen': 'https://scholar.google.com/citations?user=l2Lo1lYAAAAJ&hl=en',
    'Rustam Shadiev': 'https://scholar.google.com/citations?user=TVXmoNkAAAAJ&hl=en',
    'Jian Dai': 'https://scholar.google.com/citations?user=Ra8fbcYAAAAJ&hl=en'
  };

  var TEXT = {
    en: {
      title: 'Coauthorship network',
      lead: function (s) { return s.papers + ' English-language journal articles, ' + s.years + '. The figure shows the ' + s.core + ' coauthors with at least ' + MIN_PAPERS + ' joint articles; lines between two coauthors mean they share at least ' + MIN_SHARED + '.'; },
      hint: 'Drag any circle to move it. Click a circle or a line to list the joint articles.',
      reset: 'Reset layout',
      figure: 'Coauthorship network of Chengliang Wang',
      overview: 'Most frequent coauthors',
      count: function (n) { return n + (n === 1 ? ' joint article' : ' joint articles'); },
      all: function (n) { return n + ' journal articles'; },
      back: 'All coauthors',
      profile: 'Profile',
      others: 'Also publishes with',
      error: 'The network data could not be loaded. Please see the publication index.'
    },
    zh: {
      title: '合著网络',
      lead: function (s) { return s.years + ' 年共 ' + s.papers + ' 篇英文期刊论文。图中为合著至少 ' + MIN_PAPERS + ' 篇的 ' + s.core + ' 位合作者；合作者之间的连线表示至少共同发表 ' + MIN_SHARED + ' 篇。'; },
      hint: '拖动圆点可移动位置，点击圆点或连线可查看合著论文。',
      reset: '恢复布局',
      figure: '王成梁的合著网络图',
      overview: '合作最频繁的学者',
      count: function (n) { return '合著 ' + n + ' 篇'; },
      all: function (n) { return n + ' 篇期刊论文'; },
      back: '全部合作者',
      profile: '个人主页',
      others: '在图中的其他合作者',
      error: '网络数据加载失败，请查看论文索引页面。'
    }
  };

  var SVG = 'http://www.w3.org/2000/svg';
  var INK = '#1f2523';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var papers = [], nodes = [], edges = [], byName = {}, stats = {};
  var W = 0, H = 0, narrow = false;
  var selected = null;      // null | { type: 'node'|'edge'|'group', ref }
  var hovered = null;
  var dragging = null, frame = 0;
  var ui = {};

  function lang() { return document.documentElement.getAttribute('data-site-lang') === 'zh' ? 'zh' : 'en'; }
  function t() { return TEXT[lang()]; }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function svg(tag, attrs, parent) {
    var e = document.createElementNS(SVG, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function plain(s) {           // index entries may contain entities such as &amp;
    var d = new DOMParser().parseFromString(String(s || ''), 'text/html');
    return d.body.textContent;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- Data ---------- */

  function build(raw) {
    var count = {}, pair = {};
    papers = raw.map(function (p) {
      var names = [];
      (p.authors || []).forEach(function (a) {
        a = ALIASES[a] || a;
        if (names.indexOf(a) < 0) names.push(a);
      });
      return { title: plain(p.title), journal: plain(p.journal), year: p.year, url: p.url, authors: names };
    }).filter(function (p) { return p.authors.indexOf(ME) >= 0; });

    papers.forEach(function (p) {
      p.authors.forEach(function (a, i) {
        count[a] = (count[a] || 0) + 1;
        p.authors.slice(i + 1).forEach(function (b) {
          var k = [a, b].sort().join('|');
          pair[k] = (pair[k] || 0) + 1;
        });
      });
    });

    nodes = Object.keys(count).filter(function (a) { return a === ME || count[a] >= MIN_PAPERS; })
      .sort(function (a, b) { return count[b] - count[a] || (a < b ? -1 : 1); })
      .map(function (name) {
        var n = { name: name, n: count[name], me: name === ME, group: PEOPLE[name] && PEOPLE[name].g, x: 0, y: 0, vx: 0, vy: 0 };
        byName[name] = n;
        return n;
      });

    Object.keys(pair).forEach(function (k) {
      var ab = k.split('|'), a = byName[ab[0]], b = byName[ab[1]];
      if (!a || !b) return;
      if (!a.me && !b.me && pair[k] < MIN_SHARED) return;
      edges.push({ a: a, b: b, n: pair[k], bend: 0, bendTo: 0 });
    });

    // A coauthor who is new to the figure joins the community of their closest collaborator.
    nodes.forEach(function (n) {
      if (n.me || n.group) return;
      var best = edges.filter(function (e) { return (e.a === n || e.b === n) && !e.a.me && !e.b.me; })
        .sort(function (x, y) { return y.n - x.n; })
        .map(function (e) { return (e.a === n ? e.b : e.a).group; }).filter(Boolean)[0];
      n.group = best || 'design';
    });

    var years = papers.map(function (p) { return p.year; });
    var lo = Math.min.apply(null, years), hi = Math.max.apply(null, years);
    stats = { papers: papers.length, core: nodes.length - 1, years: lo + '–' + hi };
  }

  function sharedPapers(names) {
    return papers.filter(function (p) {
      return names.every(function (n) { return p.authors.indexOf(n) >= 0; });
    }).sort(function (a, b) { return b.year - a.year; });
  }

  /* ---------- Layout ---------- */

  function measure() {
    W = Math.max(260, Math.round(ui.stage.clientWidth));
    narrow = W < 560;
    H = narrow ? Math.round(clamp(W * 1.95, 560, 760)) : Math.round(clamp(W * .8, 480, 740));
    var k = narrow ? clamp(W / 330, .85, 1.3) * 6.7 : W * .0113;
    nodes.forEach(function (n) {
      n.r = n.me ? (narrow ? k * 5.6 : k * 5.9) : Math.max(narrow ? 12 : 13, k * Math.sqrt(n.n));
      n.fs = insideSize(n);
      n.inside = n.fs > 0;
    });
  }

  function insideSize(n) {                   // largest type that fits the name inside the circle, or 0
    var w = splitName(n.name);
    for (var fs = n.me ? 19 : 15; fs >= (n.me || narrow ? 9.2 : 10.5); fs -= .25) {
      var top = (fs * 2.2 + fs * 1.32) / 2;
      var chord = Math.sqrt(Math.max(0, n.r * n.r - Math.pow(top * .92, 2))) - 2;
      if (w[0].length * fs * .3 <= chord && w[1].length * fs * .3 <= n.r - 3) return fs;
    }
    return 0;
  }

  function splitName(name) {
    var parts = name.split(' '), last = parts.pop();
    return [parts.join(' '), last];
  }

  function place() {
    nodes.forEach(function (n) {
      var p = PEOPLE[n.name];
      if (p) {
        var q = narrow ? p.n : p.w;
        n.hx = q[0] * W; n.hy = q[1] * H; n.set = true;
      } else { n.set = false; }
    });
    nodes.forEach(function (n) {              // free spot for newcomers, near their community
      if (n.set) return;
      var mates = nodes.filter(function (m) { return m.set && m.group === n.group; });
      var cx = mates.reduce(function (s, m) { return s + m.hx; }, 0) / (mates.length || 1) || W / 2;
      var cy = mates.reduce(function (s, m) { return s + m.hy; }, 0) / (mates.length || 1) || H / 2;
      var best = null;
      for (var gx = 40; gx < W - 40; gx += 14) for (var gy = 40; gy < H - 40; gy += 14) {
        var gap = Infinity;
        nodes.forEach(function (m) { if (m.set) gap = Math.min(gap, Math.hypot(m.hx - gx, m.hy - gy) - m.r - n.r); });
        var score = Math.min(gap, 42) * 6 - Math.hypot(gx - cx, gy - cy);
        if (!best || score > best.s) best = { s: score, x: gx, y: gy };
      }
      n.hx = best.x; n.hy = best.y; n.set = true;
    });
    nodes.forEach(function (n) { keepInside(n); });
    relax(null);
  }

  function labelRoom(n) { return n.inside ? 0 : (narrow ? 26 : 20); }

  function keepInside(n) {
    var up = n.hy < H * .3;
    n.up = up;
    n.hx = clamp(n.hx, n.r + 6, W - n.r - 6);
    n.hy = clamp(n.hy, n.r + 6 + (up ? labelRoom(n) : 0), H - n.r - 6 - (up ? 0 : labelRoom(n)));
  }

  function relax(fixed) {                     // push resting positions apart
    for (var pass = 0; pass < 60; pass++) {
      var moved = false;
      for (var i = 0; i < nodes.length; i++) for (var j = i + 1; j < nodes.length; j++) {
        var a = nodes[i], b = nodes[j], dx = b.hx - a.hx, dy = b.hy - a.hy;
        var d = Math.hypot(dx, dy) || .01, min = a.r + b.r + (narrow ? 5 : 10);
        if (d >= min) continue;
        moved = true;
        var push = min - d, ux = dx / d, uy = dy / d;
        var fa = a === fixed ? 0 : b === fixed ? 1 : b.r / (a.r + b.r);
        a.hx -= ux * push * fa; a.hy -= uy * push * fa;
        b.hx += ux * push * (1 - fa); b.hy += uy * push * (1 - fa);
        if (a !== fixed) keepInside(a);
        if (b !== fixed) keepInside(b);
      }
      if (!moved) break;
    }
  }

  function control(ax, ay, bx, by, bend) {
    return { x: (ax + bx) / 2 - (by - ay) * bend, y: (ay + by) / 2 + (bx - ax) * bend };
  }

  function route() {                          // bend each line so it avoids passing under other circles
    var options = [0, .08, -.08, .16, -.16, .25, -.25, .36, -.36];
    edges.forEach(function (e) {
      var best = null;
      options.forEach(function (bend) {
        var c = control(e.a.hx, e.a.hy, e.b.hx, e.b.hy, bend), cost = Math.abs(bend) * 26;
        nodes.forEach(function (n) {
          if (n === e.a || n === e.b) return;
          var near = Infinity;
          for (var i = 1; i < 16; i++) {
            var s = i / 16, u = 1 - s;
            near = Math.min(near, Math.hypot(
              u * u * e.a.hx + 2 * u * s * c.x + s * s * e.b.hx - n.hx,
              u * u * e.a.hy + 2 * u * s * c.y + s * s * e.b.hy - n.hy));
          }
          if (near < n.r + 5) cost += 30 + (n.r + 5 - near);
        });
        if (c.x < 0 || c.x > W || c.y < 0 || c.y > H) cost += 12;
        if (!best || cost < best.cost) best = { cost: cost, bend: bend };
      });
      e.bendTo = best.bend;
    });
  }

  /* ---------- Drawing ---------- */

  function draw() {
    var s = ui.svg;
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    s.setAttribute('height', H);
    ui.lines.textContent = ''; ui.dots.textContent = '';

    edges.slice().sort(function (a, b) { return a.n - b.n; }).forEach(function (e) {
      var ga = e.a.me ? e.b.group : e.a.group, gb = e.b.me ? e.a.group : e.b.group;
      e.group = ga === gb ? ga : null;
      e.g = svg('g', { 'class': 'cn-edge' }, ui.lines);
      e.path = svg('path', {
        fill: 'none', 'stroke-linecap': 'round',
        stroke: e.group ? GROUPS[e.group].color : '#a9aea6',
        'stroke-width': ((narrow ? .8 : 1) + e.n * (narrow ? .2 : .27)).toFixed(2)
      }, e.g);
      e.hit = svg('path', { fill: 'none', stroke: 'transparent', 'stroke-width': narrow ? 12 : 14, 'class': 'cn-hit' }, e.g);
      e.hit.addEventListener('click', function () { select('edge', e); });
      e.hit.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse' && !dragging) hover('edge', e); });
      e.hit.addEventListener('pointerleave', function () { hover(null); });
    });

    nodes.forEach(function (n) {
      var color = n.me ? INK : GROUPS[n.group].color, ink = n.me ? '#ffffff' : GROUPS[n.group].text;
      n.el = svg('g', { 'class': 'cn-node' + (n.me ? ' cn-node--me' : ''), tabindex: '0', role: 'button' }, ui.dots);
      if (n.r < 20) svg('circle', { r: 22, fill: 'transparent' }, n.el);
      svg('circle', { r: n.r + (n.me ? 6 : 3), 'class': 'cn-ring' }, n.el);
      svg('circle', { r: n.r, fill: color, 'class': 'cn-disc' }, n.el);

      var w = splitName(n.name), first = w[0], last = w[1];
      if (n.inside) {
        var fs = n.fs, num = fs * 1.32, block = fs * 2.2 + num;
        var y0 = -block / 2 + fs * .86;
        [first, last].forEach(function (w, i) {
          svg('text', { y: (y0 + i * fs * 1.1).toFixed(1), 'font-size': fs.toFixed(1), fill: ink, 'class': 'cn-in' }, n.el).textContent = w;
        });
        svg('text', { y: (y0 + fs * 1.2 + num).toFixed(1), 'font-size': num.toFixed(1), fill: ink, 'class': 'cn-num' }, n.el).textContent = n.n;
      } else {
        svg('text', { y: (n.r * .36).toFixed(1), 'font-size': clamp(n.r * .95, 12, 17).toFixed(1), fill: ink, 'class': 'cn-num' }, n.el).textContent = n.n;
        n.labels = (narrow ? [first, last] : [n.name]).map(function (w) {
          var x = svg('text', { 'font-size': narrow ? 10.5 : 13.5, 'class': 'cn-label' }, n.el);
          x.textContent = w;
          return x;
        });
        positionLabel(n);
      }

      n.el.addEventListener('pointerdown', function (ev) { startDrag(ev, n); });
      n.el.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse' && !dragging) hover('node', n); });
      n.el.addEventListener('pointerleave', function () { if (!dragging) hover(null); });
      n.el.addEventListener('focus', function () { if (n.el.matches(':focus-visible')) hover('node', n); });
      n.el.addEventListener('blur', function () { hover(null); });
      n.el.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); select('node', n); }
      });
    });
    labelNodes();
    paint();
  }

  function positionLabel(n) {
    if (n.inside) return;
    var step = 11.5;
    n.labels.forEach(function (x, i) {
      var y = n.up ? -(n.r + 8) - (n.labels.length - 1 - i) * step : n.r + (narrow ? 13 : 18) + i * step;
      x.setAttribute('y', y.toFixed(1));
    });
    // keep long names inside the figure
    var half = 0;
    n.labels.forEach(function (x) { half = Math.max(half, x.textContent.length * (narrow ? 2.9 : 3.5)); });
    var dx = Math.max(0, half + 2 - n.x) - Math.max(0, n.x + half + 2 - W);
    n.labels.forEach(function (x) { x.setAttribute('x', dx.toFixed(1)); });
  }

  function labelNodes() {
    nodes.forEach(function (n) {
      n.el.setAttribute('aria-label', n.name + ', ' + (n.me ? t().all(n.n) : t().count(n.n)));
    });
  }

  function paint() {
    nodes.forEach(function (n) { n.el.setAttribute('transform', 'translate(' + n.x.toFixed(1) + ' ' + n.y.toFixed(1) + ')'); });
    edges.forEach(function (e) {
      var c = control(e.a.x, e.a.y, e.b.x, e.b.y, e.bend);
      var d = 'M' + e.a.x.toFixed(1) + ' ' + e.a.y.toFixed(1) + 'Q' + c.x.toFixed(1) + ' ' + c.y.toFixed(1) + ' ' + e.b.x.toFixed(1) + ' ' + e.b.y.toFixed(1);
      e.path.setAttribute('d', d); e.hit.setAttribute('d', d);
    });
  }

  /* ---------- Motion ---------- */

  function targets() {
    nodes.forEach(function (n) { n.tx = n.hx; n.ty = n.hy; });
    if (!dragging || !dragging.moved) return;
    var d = dragging.node, dx = d.x - d.hx, dy = d.y - d.hy;
    edges.forEach(function (e) {              // neighbours lean towards the circle being pulled
      var m = e.a === d ? e.b : e.b === d ? e.a : null;
      if (!m) return;
      var pull = m.me ? .06 : Math.min(.3, .1 + e.n * .02);
      m.tx = clamp(m.hx + dx * pull, m.r, W - m.r); m.ty = clamp(m.hy + dy * pull, m.r, H - m.r);
    });
  }

  function step() {
    frame = 0;
    targets();
    var energy = 0, held = dragging && dragging.moved ? dragging.node : null;
    nodes.forEach(function (n) {
      if (n === held) return;
      n.vx = (n.vx + (n.tx - n.x) * .1) * .74;
      n.vy = (n.vy + (n.ty - n.y) * .1) * .74;
      n.x += n.vx; n.y += n.vy;
      if (held) {
        var dx = n.x - held.x, dy = n.y - held.y, dist = Math.hypot(dx, dy) || .01, min = n.r + held.r + 6;
        if (dist < min) { n.x += dx / dist * (min - dist) * .5; n.y += dy / dist * (min - dist) * .5; }
      }
      energy += Math.abs(n.vx) + Math.abs(n.vy) + Math.abs(n.tx - n.x) * .1 + Math.abs(n.ty - n.y) * .1;
    });
    edges.forEach(function (e) {
      e.bend += (e.bendTo - e.bend) * .16;
      energy += Math.abs(e.bendTo - e.bend) * 20;
    });
    paint();
    if (energy > .25 || held) wake(); else settle();
  }

  function settle() {
    nodes.forEach(function (n) { n.x = n.hx; n.y = n.hy; n.vx = n.vy = 0; });
    edges.forEach(function (e) { e.bend = e.bendTo; });
    paint();
  }

  function wake() { if (!frame) frame = requestAnimationFrame(step); }
  function move() { if (reduceMotion || document.hidden) settle(); else wake(); }

  function layout() {
    measure(); place(); route();
    nodes.forEach(function (n) { n.x = n.hx; n.y = n.hy; });
    edges.forEach(function (e) { e.bend = e.bendTo; });
    draw(); highlight();
  }

  /* ---------- Dragging and selection ---------- */

  function point(ev) {
    var r = ui.svg.getBoundingClientRect();
    return { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height };
  }

  function startDrag(ev, n) {
    if (ev.button || dragging) return;
    var p = point(ev);
    dragging = { node: n, id: ev.pointerId, dx: n.x - p.x, dy: n.y - p.y, sx: ev.clientX, sy: ev.clientY, moved: false };
    n.el.setPointerCapture(ev.pointerId);
    n.el.addEventListener('pointermove', onDrag);
    n.el.addEventListener('pointerup', endDrag);
    n.el.addEventListener('pointercancel', endDrag);
  }

  function onDrag(ev) {
    if (!dragging || ev.pointerId !== dragging.id) return;
    if (!dragging.moved && Math.hypot(ev.clientX - dragging.sx, ev.clientY - dragging.sy) < 5) return;
    var n = dragging.node, p = point(ev);
    if (!dragging.moved) { dragging.moved = true; n.el.classList.add('is-dragging'); hover('node', n); }
    n.x = clamp(p.x + dragging.dx, n.r + 4, W - n.r - 4);
    n.y = clamp(p.y + dragging.dy, n.r + 4, H - n.r - 4);
    positionLabel(n);
    if (reduceMotion) paint(); else wake();
  }

  function endDrag(ev) {
    if (!dragging || ev.pointerId !== dragging.id) return;
    var n = dragging.node, moved = dragging.moved;
    n.el.removeEventListener('pointermove', onDrag);
    n.el.removeEventListener('pointerup', endDrag);
    n.el.removeEventListener('pointercancel', endDrag);
    n.el.classList.remove('is-dragging');
    dragging = null;
    if (moved) {
      n.hx = n.x; n.hy = n.y; n.vx = n.vy = 0;
      keepInside(n); relax(n); keepInside(n); route();
      nodes.forEach(positionLabel);
      ui.reset.hidden = false;
      hover(null); move();
    } else if (ev.type === 'pointerup') { select('node', n); }
  }

  function same(a, type, ref) { return a && a.type === type && a.ref === ref; }

  function select(type, ref) {
    if (type === 'node' && ref.me) { selected = null; }
    else selected = same(selected, type, ref) ? null : { type: type, ref: ref };
    hovered = null;
    highlight(); panel();
    if (selected) reveal();
  }

  function reveal() {                         // stacked layout: bring the article list into view
    var box = ui.panel.getBoundingClientRect();
    if (box.top < ui.stage.getBoundingClientRect().bottom) return;
    var hidden = box.top + 170 - window.innerHeight;
    if (hidden > 0) window.scrollBy({ top: hidden, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function hover(type, ref) {
    hovered = type ? { type: type, ref: ref } : null;
    highlight(); tip();
  }

  function highlight() {
    var f = hovered || selected, on = {};
    if (f && f.type === 'node' && f.ref.me && !dragging) f = selected;
    ui.svg.classList.toggle('is-focused', !!f);
    edges.forEach(function (e) {
      var hit = !!f && (f.type === 'node' ? (e.a === f.ref || e.b === f.ref)
        : f.type === 'edge' ? e === f.ref
        : (e.a.group === f.ref || e.a.me) && (e.b.group === f.ref || e.b.me));
      if (hit) { on[e.a.name] = on[e.b.name] = 1; }
      e.g.classList.toggle('is-on', hit);
    });
    nodes.forEach(function (n) {
      n.el.classList.toggle('is-on', !!on[n.name]);
      n.el.classList.toggle('is-selected', same(selected, 'node', n));
      n.el.setAttribute('aria-pressed', same(selected, 'node', n) ? 'true' : 'false');
    });
    ui.legend.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', same(selected, 'group', b.dataset.group) ? 'true' : 'false');
    });
  }

  function tip() {
    var h = hovered;
    if (!h || dragging || h.type === 'group') { ui.tip.hidden = true; return; }
    var x, y, name, n;
    if (h.type === 'node') { x = h.ref.x; y = h.ref.y - h.ref.r - 8; name = h.ref.name; n = h.ref.me ? t().all(h.ref.n) : t().count(h.ref.n); }
    else {
      var e = h.ref, c = control(e.a.x, e.a.y, e.b.x, e.b.y, e.bend);
      x = (e.a.x + 2 * c.x + e.b.x) / 4; y = (e.a.y + 2 * c.y + e.b.y) / 4 - 8;
      name = e.a.name + ' – ' + e.b.name; n = t().count(e.n);
    }
    ui.tip.textContent = '';
    ui.tip.appendChild(el('strong', '', n));
    ui.tip.appendChild(el('span', '', name));
    ui.tip.hidden = false;
    var half = ui.tip.offsetWidth / 2, k = ui.svg.clientWidth / W;
    ui.tip.classList.toggle('is-below', y * k < ui.tip.offsetHeight + 4);
    if (y * k < ui.tip.offsetHeight + 4) y = h.type === 'node' ? h.ref.y + h.ref.r + 8 : y + 16;
    ui.tip.style.left = clamp(x * k, half + 2, ui.svg.clientWidth - half - 2) + 'px';
    ui.tip.style.top = y * k + 'px';
  }

  /* ---------- Side panel ---------- */

  function ranking(list, max, value, onClick) {
    var box = el('div', 'cn-rank');
    list.forEach(function (n) {
      var b = el('button', 'cn-rank-row');
      b.type = 'button';
      b.style.setProperty('--c', GROUPS[n.group].color);
      b.style.setProperty('--p', (value(n) / max * 100).toFixed(1) + '%');
      b.appendChild(el('span', 'cn-rank-name', n.name));
      b.appendChild(el('span', 'cn-rank-bar'));
      b.appendChild(el('span', 'cn-rank-n', value(n)));
      b.addEventListener('click', function () { onClick(n); });
      b.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse') { hovered = { type: 'node', ref: n }; highlight(); } });
      b.addEventListener('pointerleave', function () { hovered = null; highlight(); });
      box.appendChild(b);
    });
    return box;
  }

  function paperList(list) {
    var box = el('div', 'cn-papers');
    list.forEach(function (p) {
      var row = el('div', 'cn-paper');
      var a = el('a', '', p.title);
      a.href = p.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      row.appendChild(a);
      row.appendChild(el('span', 'cn-paper-meta', p.journal + ' · ' + p.year));
      box.appendChild(row);
    });
    return box;
  }

  function panel() {
    var p = ui.panel, L = t();
    p.textContent = ''; p.scrollTop = 0;
    var people = nodes.filter(function (n) { return !n.me; });
    var pick = function (n) { select('node', n); };

    if (!selected || selected.type === 'group') {
      var list = selected ? people.filter(function (n) { return n.group === selected.ref; }) : people;
      var h = el('div', 'cn-panel-head');
      h.appendChild(el('h4', '', selected ? GROUPS[selected.ref][lang()] : L.overview));
      if (selected) h.appendChild(backButton());
      p.appendChild(h);
      p.appendChild(ranking(list, people[0].n, function (n) { return n.n; }, pick));
      return;
    }

    var names, title, count, head = el('div', 'cn-panel-head');
    if (selected.type === 'node') { names = [ME, selected.ref.name]; title = selected.ref.name; count = selected.ref.n; }
    else {
      names = [ME, selected.ref.a.name, selected.ref.b.name];
      title = [selected.ref.a, selected.ref.b].filter(function (n) { return !n.me; }).map(function (n) { return n.name; }).join(' & ');
      count = selected.ref.n;
    }
    head.appendChild(el('h4', '', title));
    head.appendChild(backButton());
    p.appendChild(head);

    var meta = el('p', 'cn-meta');
    meta.appendChild(el('strong', '', L.count(count)));
    if (selected.type === 'node') {
      var g = el('span', 'cn-chip', GROUPS[selected.ref.group][lang()]);
      g.style.setProperty('--c', GROUPS[selected.ref.group].color);
      meta.appendChild(g);
      if (PROFILES[title]) {
        var a = el('a', 'cn-profile', L.profile + ' ↗');
        a.href = PROFILES[title]; a.target = '_blank'; a.rel = 'noopener noreferrer';
        meta.appendChild(a);
      }
    }
    p.appendChild(meta);
    p.appendChild(paperList(sharedPapers(names)));

    if (selected.type === 'node') {
      var me = selected.ref, w = {};
      var mates = edges.filter(function (e) { return (e.a === me || e.b === me) && !e.a.me && !e.b.me; })
        .sort(function (x, y) { return y.n - x.n; })
        .map(function (e) { var m = e.a === me ? e.b : e.a; w[m.name] = e.n; return m; });
      if (mates.length) {
        p.appendChild(el('h5', '', L.others));
        p.appendChild(ranking(mates, me.n, function (n) { return w[n.name]; }, pick));
      }
    }
  }

  function backButton() {
    var b = el('button', 'cn-back', '← ' + t().back);
    b.type = 'button';
    b.addEventListener('click', function () { selected = null; highlight(); panel(); });
    return b;
  }

  /* ---------- Page parts ---------- */

  function legend() {
    ui.legend.textContent = '';
    Object.keys(GROUPS).forEach(function (k) {
      if (!nodes.some(function (n) { return n.group === k; })) return;
      var b = el('button', 'cn-key', GROUPS[k][lang()]);
      b.type = 'button'; b.dataset.group = k;
      b.style.setProperty('--c', GROUPS[k].color);
      b.addEventListener('click', function () { select('group', k); });
      ui.legend.appendChild(b);
    });
  }

  function words() {
    ui.title.textContent = t().title;
    ui.lead.textContent = t().lead(stats);
    ui.hint.textContent = t().hint;
    ui.reset.textContent = t().reset;
    ui.svg.setAttribute('aria-label', t().figure);
    legend(); labelNodes(); highlight(); panel(); ui.tip.hidden = true;
  }

  function mount() {
    root.textContent = '';
    ui.title = root.appendChild(el('h3', 'cn-title'));
    ui.title.id = 'cn-title';
    root.setAttribute('aria-labelledby', 'cn-title');
    ui.lead = root.appendChild(el('p', 'cn-lead'));
    var body = root.appendChild(el('div', 'cn-body'));
    var fig = body.appendChild(el('div', 'cn-figure'));
    ui.legend = fig.appendChild(el('div', 'cn-legend'));
    ui.stage = fig.appendChild(el('div', 'cn-stage'));
    ui.svg = svg('svg', { role: 'group', width: '100%' }, ui.stage);
    ui.lines = svg('g', {}, ui.svg);
    ui.dots = svg('g', {}, ui.svg);
    ui.tip = ui.stage.appendChild(el('div', 'cn-tip'));
    ui.tip.hidden = true;
    var foot = fig.appendChild(el('div', 'cn-foot'));
    ui.hint = foot.appendChild(el('p', 'cn-hint'));
    ui.reset = foot.appendChild(el('button', 'cn-reset'));
    ui.reset.type = 'button'; ui.reset.hidden = true;
    ui.panel = body.appendChild(el('div', 'cn-panel'));

    ui.reset.addEventListener('click', function () {
      place(); route(); nodes.forEach(positionLabel);
      ui.reset.hidden = true; move();
    });
    ui.svg.addEventListener('click', function (ev) {
      if (ev.target === ui.svg && selected) { selected = null; highlight(); panel(); }
    });
    root.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && selected) { selected = null; highlight(); panel(); }
    });

    layout(); words();

    var width = W;
    var onResize = function () {
      var now = Math.max(260, Math.round(ui.stage.clientWidth));
      if (now === width || dragging) return;
      width = now; ui.reset.hidden = true; ui.tip.hidden = true;
      layout();
    };
    if (window.ResizeObserver) new ResizeObserver(onResize).observe(ui.stage);
    else window.addEventListener('resize', onResize);

    new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['data-site-lang'] });
  }

  fetch(root.getAttribute('data-src'))
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (raw) { build(raw); mount(); })
    .catch(function (err) {
      console.error('[coauthor-network]', err);
      root.textContent = '';
      var p = root.appendChild(el('p', 'cn-lead', t().error + ' '));
      var a = p.appendChild(el('a', '', '/publication-index/'));
      a.href = '/publication-index/';
    });
})();
