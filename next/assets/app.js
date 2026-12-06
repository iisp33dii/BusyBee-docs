/* BusyBee docs: a small hash router that renders pages from the data and content files. */
(function () {
  "use strict";

  var LANGS = ["en", "de"];
  var PAGES = ["", "install", "start", "tools", "issues", "changelog", "roadmap"];
  var main = document.getElementById("main");
  var state = { lang: "en", page: "", slug: "" };
  // The router decides where to scroll (top, or the section in the link), also after a reload
  try { history.scrollRestoration = "manual"; } catch (e) {}

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // {version} -> the newest team release, so examples in the text never go stale
  function ver() { var r = latest(); return r ? r.version : "x.y.z"; }
  // [[Label]] -> UI label, `code` -> code
  function fmt(s) {
    return esc(s).replace(/\{version\}/g, ver())
      .replace(/\[\[(.+?)\]\]/g, '<span class="ui">$1</span>')
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function plain(s) { return String(s || "").replace(/\{version\}/g, ver()).replace(/\[\[(.+?)\]\]/g, "$1").replace(/`/g, ""); }
  // Heading text -> a readable, stable anchor ("Options explained" -> options-explained, "Größe" -> grosse)
  function slugify(s) {
    return String(s || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
  }
  function route() { return "#/" + state.lang + "/" + state.page + (state.slug ? "/" + state.slug : ""); }
  function T() { return BB.text[state.lang]; }
  function L(obj) { return obj ? (obj[state.lang] || obj.en || "") : ""; }
  function href(page, slug) { if (page === "tools" && slug) slug = live(slug); return "#/" + state.lang + "/" + (page || "") + (slug ? "/" + slug : ""); }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  function cmpVer(a, b) {
    var x = String(a).split(".").map(Number), y = String(b).split(".").map(Number);
    for (var i = 0; i < Math.max(x.length, y.length); i++) {
      var d = (x[i] || 0) - (y[i] || 0);
      if (d) return d < 0 ? -1 : 1;
    }
    return 0;
  }
  function releasesSorted() { return BB.releases.slice().sort(function (a, b) { return cmpVer(b.version, a.version); }); }
  function latest() { return releasesSorted()[0]; }
  function releaseFor(build) {
    var list = BB.releases.slice().sort(function (a, b) { return cmpVer(a.version, b.version); });
    for (var i = 0; i < list.length; i++) if (cmpVer(build, list[i].version) <= 0) return list[i];
    return null;
  }
  function itemState(it) {
    if (it.status === "done") return it.build && releaseFor(it.build) ? "released" : "ready";
    return it.status === "in-progress" ? "in-progress" : "planned";
  }
  function fmtDate(iso) {
    try {
      return new Intl.DateTimeFormat(state.lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso + "T12:00:00"));
    } catch (e) { return iso; }
  }
  function toolMeta(slug) { for (var i = 0; i < BB.tools.length; i++) if (BB.tools[i].slug === slug) return BB.tools[i]; return null; }
  function toolName(slug) { slug = live(slug); return slug === "core" ? T().ui.core : (T().tools[slug] ? T().tools[slug].name : slug); }
  function pill(status) {
    return '<span class="pill ' + status + '"><i aria-hidden="true"></i>' + esc(T().ui.status[status]) + "</span>";
  }

  // ---------- team version / next version ----------
  // The site is published twice (see data/edition.js): the team copy at the root and the next copy under next/.
  var ED = BB.edition || { kind: "next" };
  var TEAM = ED.kind === "team";
  // A tool whose `since` is newer than the newest team release isn't in the team's BusyBee yet
  function unreleased(m) { var r = latest(); return !!(m && m.since && (!r || cmpVer(m.since, r.version) > 0)); }
  // The team copy never shows such tools, even when it was published from a newer site\
  if (TEAM) BB.tools = BB.tools.filter(function (m) { return !unreleased(m); });
  // Old tools (group "legacy" in data/site.js) are hidden in BusyBee and left out of the site completely.
  // Links to them lead to the tool that replaced them (replacedBy), and their issues are left out.
  var RETIRED = {};
  BB.tools = BB.tools.filter(function (m) { if (m.group !== "legacy") return true; RETIRED[m.slug] = m.replacedBy || ""; return false; });
  function live(slug) { return slug && Object.prototype.hasOwnProperty.call(RETIRED, slug) ? RETIRED[slug] : slug; }
  // An issue is shown while it isn't fixed in a team release and belongs to a tool the site still shows
  function shownIssue(id) {
    var meta = issueMeta(id), rm = meta.roadmap ? roadmapItem(meta.roadmap) : null;
    if (rm && itemState(rm) === "released") return false;
    var tools = meta.tools || [];
    return !tools.length || tools.some(function (s) { return !Object.prototype.hasOwnProperty.call(RETIRED, s); });
  }
  function liveTools(list) { return (list || []).filter(function (s) { return !Object.prototype.hasOwnProperty.call(RETIRED, s); }); }
  // The same page in the other copy; a tool the team doesn't have yet leads to the tool list there
  function otherCopy() {
    var url = TEAM ? ED.nextUrl : ED.teamUrl;
    var hash = location.hash || route();
    if (!TEAM && state.page === "tools" && state.slug && unreleased(toolMeta(state.slug))) hash = href("tools");
    return (url || "") + hash;
  }
  // ---------- honeycomb cells ----------
  // One cell is a unit hexagon scaled to r. Released cells are solid honey, ready ones glow,
  // in-progress ones hold a moving honey wave, planned ones are empty.
  var HEX = "M0-1L.866-.5V.5L0 1-.866.5V-.5Z";
  var WAVE = "M-4 0Q-3.5-.16-3 0T-2 0T-1 0T0 0T1 0T2 0V1.2H-4Z";
  function cell(s, r) {
    return '<g class="cell s-' + s + '" transform="scale(' + r + ')"><path class="c-base" d="' + HEX + '"/>' +
      (s === "in-progress" ? '<g clip-path="url(#hx-clip)"><path class="c-wave" d="' + WAVE + '"/></g>' : "") +
      (s === "released" || s === "ready" ? '<path class="c-bevel" d="' + HEX + '" transform="scale(.72)"/>' : "") + "</g>";
  }
  function hex(s, size) {
    size = size || 22;
    return '<svg class="hx" viewBox="-1.1 -1.1 2.2 2.2" width="' + size + '" height="' + size + '" aria-hidden="true" focusable="false">' + cell(s, 1) + "</svg>";
  }
  var STATE_RANK = { released: 0, ready: 1, "in-progress": 2, planned: 3 };
  function phaseIndex(id) { for (var i = 0; i < BB.phases.length; i++) if (BB.phases[i].id === id) return i; return 99; }
  // A linked cell at (x, y) inside a hive or strip
  function combCell(it, x, y, r, delay, withTitle) {
    var s = itemState(it), u = T().ui.rm;
    var title = withTitle ? "<title>" + esc((it[state.lang] || it.en) + " (" + u[s] + ")") + "</title>" : "";
    return '<a class="hc" href="#rm-' + it.id + '" data-rm="' + it.id + '" data-ph="' + it.phase + '" data-tip="' + esc(it[state.lang] || it.en) +
      '" data-state="' + s + '" data-tool="' + esc(toolName(it.tool)) + '" aria-label="' + esc((it[state.lang] || it.en) + ", " + u[s]) + '" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ')">' +
      title + '<g class="cell-pop" style="--d:' + delay + 'ms">' + cell(s, r) + "</g></a>";
  }
  // Every roadmap item as one hexagonal hive, filled from the middle out: released at the heart, planned at the rim
  function hive(items) {
    items = items.slice().sort(function (a, b) {
      return (STATE_RANK[itemState(a)] - STATE_RANK[itemState(b)]) || (phaseIndex(a.phase) - phaseIndex(b.phase));
    });
    var n = items.length, R = 0;
    while (1 + 3 * R * (R + 1) < n) R++;
    var dirs = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]], pos = [[0, 0]];
    for (var k = 1; k <= R; k++) {
      var q = -k, rr = k; // start k steps in direction 4
      for (var d = 0; d < 6; d++) for (var j = 0; j < k; j++) { pos.push([q, rr]); q += dirs[d][0]; rr += dirs[d][1]; }
    }
    var r = 20, gap = 0.9, w = Math.sqrt(3) * r;
    var half = (R + 0.5) * w + 4, halfH = R * 1.5 * r + r + 4;
    var cells = pos.map(function (p, i) {
      var x = w * (p[0] + p[1] / 2), y = 1.5 * r * p[1];
      if (i < n) return combCell(items[i], x, y, r * gap, 120 + i * 16);
      return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ')"><g class="cell-pop" style="--d:' + (120 + i * 16) + 'ms">' + cell("ghost", r * gap) + "</g></g>";
    }).join("");
    return '<svg class="hive-svg" viewBox="' + (-half) + " " + (-halfH) + " " + half * 2 + " " + halfH * 2 + '" role="group" aria-label="' + esc(T().roadmap.title) + '">' + cells + "</svg>";
  }
  // A phase as two interlocking rows of cells
  function strip(items, start) {
    var r = 15, w = Math.sqrt(3) * r, cols = Math.ceil(items.length / 2);
    var cells = items.map(function (it, i) {
      var row = i % 2, col = Math.floor(i / 2);
      return combCell(it, w / 2 + 4 + col * w + (row ? w / 2 : 0), r + 4 + row * 1.5 * r, r * 0.92, start + i * 35, true);
    }).join("");
    var W = cols * w + w / 2 + 8, H = r * 3.5 + 8;
    return '<svg class="strip-svg" viewBox="0 0 ' + W.toFixed(1) + " " + H.toFixed(1) + '" width="' + W.toFixed(0) + '" height="' + H.toFixed(0) + '">' + cells + "</svg>";
  }
  function issueMeta(id) {
    var en = BB.text.en.issues;
    for (var i = 0; i < en.length; i++) if (en[i].id === id) return en[i];
    return {};
  }
  function issueText(id) {
    var list = T().issues;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function roadmapItem(id) { for (var i = 0; i < BB.roadmap.length; i++) if (BB.roadmap[i].id === id) return BB.roadmap[i]; return null; }

  var icons = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  // ---------- tool history ----------
  // Every release highlight that names a tool, newest first
  function toolHistory(slug) {
    var out = [];
    releasesSorted().forEach(function (r) { r.highlights.forEach(function (h) { if (h.tool === slug) out.push({ r: r, h: h }); }); });
    return out;
  }
  // "New" when the latest release introduced the tool, "Updated" when it changed it
  function toolBadge(slug) {
    if (!TEAM && unreleased(toolMeta(slug))) {
      return '<span class="badge next" title="' + esc(T().ui.edition.badgeTip) + '">' + esc(T().ui.edition.badge) + "</span>";
    }
    var r = latest(); if (!r) return "";
    var mine = r.highlights.filter(function (h) { return h.tool === slug; });
    if (!mine.length) return "";
    var isNew = mine.some(function (h) { return h.type === "new"; }) && toolHistory(slug).every(function (x) { return x.r === r; });
    return '<span class="badge ' + (isNew ? "new" : "upd") + '">' + esc(isNew ? T().ui.newBadge : T().ui.changedBadge) + "</span>";
  }

  // ---------- chrome ----------
  function renderChrome() {
    var t = T().ui;
    document.documentElement.lang = state.lang;
    document.getElementById("skip").textContent = t.skip;
    var items = [["", t.nav.home], ["install", t.nav.install], ["start", t.nav.start], ["tools", t.nav.tools], ["issues", t.nav.issues], ["changelog", t.nav.changes], ["roadmap", t.nav.roadmap]];
    document.getElementById("nav").innerHTML = items.map(function (it) {
      var cur = it[0] === state.page ? ' aria-current="page"' : "";
      return '<a href="' + href(it[0]) + '"' + cur + ">" + esc(it[1]) + "</a>";
    }).join("");
    document.getElementById("brand").setAttribute("href", href(""));

    var other = state.lang === "en" ? "de" : "en";
    var lang = document.getElementById("lang");
    lang.setAttribute("href", "#/" + other + "/" + state.page + (state.slug ? "/" + state.slug : ""));
    lang.setAttribute("hreflang", other);
    lang.setAttribute("title", t.langSwitch);
    lang.innerHTML = '<b>' + other.toUpperCase() + '</b><span class="visually-hidden"> ' + esc(t.langSwitch) + "</span>";

    var light = document.documentElement.dataset.theme === "light";
    var fb = document.getElementById("find-btn");
    var mac = /Mac|iPhone|iPad/.test(navigator.platform || "");
    fb.innerHTML = icons.search + '<span class="fb-label">' + esc(t.find.button) + '</span><kbd aria-hidden="true">' + (mac ? "⌘" : "Ctrl") + " K</kbd>";
    fb.setAttribute("aria-label", t.find.label);
    fb.setAttribute("title", t.find.label + " (" + (mac ? "⌘" : "Ctrl") + "+K)");
    var fbk = document.getElementById("fb-open");
    fbk.innerHTML = icons.flag + esc(t.feedback.button);

    var th = document.getElementById("theme");
    th.innerHTML = (light ? icons.moon : icons.sun) + '<span class="visually-hidden">' + esc(light ? t.theme.toDark : t.theme.toLight) + "</span>";
    th.setAttribute("title", light ? t.theme.toDark : t.theme.toLight);

    document.getElementById("menu-label").textContent = t.menu;
    document.getElementById("foot-note").textContent = t.footer;
    var r = latest(), e = t.edition;
    var team = r ? '<a class="ver-pill" href="' + (TEAM ? href("changelog") : esc(otherCopy())) + '">' + hex("released", 14) + esc(t.teamRelease + " " + r.version) + "</a>" : "";
    document.getElementById("foot-ver").innerHTML = TEAM
      ? team + (r ? '<span class="foot-date">' + esc(t.updated + " " + r.version + ", " + fmtDate(r.date)) + "</span>" : "") +
        '<a class="foot-next" href="' + esc(otherCopy()) + '">' + hex("in-progress", 14) + esc(e.footerNext) + icons.arrow + "</a>"
      : '<span class="ver-pill dev">' + hex("in-progress", 14) + esc(e.devBuild + (ED.build ? " " + ED.build : "")) + "</span>" + team;
    document.getElementById("foot-brand").setAttribute("href", href(""));
    renderEdition();
  }

  // The bar above the header on the next copy: what this is, and a switch to the team copy
  function renderEdition() {
    var bar = document.getElementById("edition"), e = T().ui.edition;
    if (TEAM) { bar.hidden = true; bar.innerHTML = ""; return; }
    bar.hidden = false;
    bar.innerHTML = '<div class="wrap"><p class="ed-note">' + hex("in-progress", 18) + "<b>" + esc(e.next) + "</b>" +
      (ED.build ? '<span class="ed-build">' + esc(e.build + " " + ED.build) + "</span>" : "") +
      "<span>" + esc(e.note) + "</span></p>" +
      '<nav class="ed-switch" aria-label="' + esc(e.switchLabel) + '">' +
        '<a href="' + esc(otherCopy()) + '">' + esc(plain(e.toTeam)) + "</a>" +
        '<a href="' + href(state.page, state.slug) + '" aria-current="page">' + esc(e.nextShort) + "</a>" +
      "</nav></div>";
  }

  // ---------- pages ----------
  function pageHome() {
    var t = T(), h = t.home, r = latest();
    var groups = ["automation", "audit", "utility"].map(function (g) {
      var rows = BB.tools.filter(function (x) { return x.group === g; }).map(function (x) {
        var d = t.tools[x.slug];
        return '<a class="tool-row" href="' + href("tools", x.slug) + '"><span class="tool-name"><span>' + esc(d.name) + "</span>" + toolBadge(x.slug) + pill(x.status) + '</span><span class="tool-tag">' + esc(d.tagline) + "</span></a>";
      }).join("");
      var count = BB.tools.filter(function (x) { return x.group === g; }).length;
      return '<div class="group"><h3>' + hex("released", 18) + "<span>" + esc(t.ui.groups[g]) + '</span><span class="g-count">' + count + "</span></h3>" + rows + "</div>";
    }).join("");

    var hl = r ? r.highlights.slice(0, 5).map(hlItem).join("") : "";

    var order = { "in-progress": 0, ready: 1, planned: 2 };
    var next = BB.roadmap.filter(function (it) { return itemState(it) !== "released" && it.phase !== "ideas" && it.phase !== "later"; })
      .sort(function (a, b) { return (order[itemState(a)] - order[itemState(b)]) || (a.phase > b.phase ? 1 : a.phase < b.phase ? -1 : 0); })
      .slice(0, 5).map(function (it) {
        var s = itemState(it);
        return '<li>' + hex(s) + '<div><b>' + esc(it[state.lang] || it.en) + '</b><span>' + esc(toolName(it.tool)) + ", " + esc(t.ui.rm[s].toLowerCase()) + "</span></div></li>";
      }).join("");

    return '' +
      '<section class="hero"><div class="wrap">' +
        '<div class="hero-text">' +
          "<h1>" + esc(h.title) + "</h1>" +
          '<p class="lead">' + esc(h.lead) + "</p>" +
          '<div class="actions"><a class="btn btn-primary" href="' + href("start") + '">' + esc(h.ctaStart) + '</a><a class="btn btn-secondary" href="' + href("tools") + '">' + esc(h.ctaTools) + "</a></div>" +
          (r ? '<div class="release-line"><span>' + esc(h.current) + ' <span class="ver">' + esc(r.version) + '</span></span><span>' + esc(fmtDate(r.date)) + '</span><span><span class="tag">Revit 2025</span> <span class="tag">Revit 2026</span></span></div>' : "") +
        "</div>" +
        heroStage() +
      "</div></section>" +
      modelSection() +
      '<section class="section"><div class="wrap">' +
        '<div class="section-head"><div>' + eb("tools") + "<h2>" + esc(h.toolsTitle) + "</h2><p>" + esc(h.toolsLead) + "</p></div>" + statusLegend() + "</div>" +
        '<div class="groups">' + groups + "</div>" +
      "</div></section>" +
      '<section class="section"><div class="wrap split news">' +
        "<div>" + eb("news") + "<h2>" + esc(h.whatsNew) + (r ? " " + esc(r.version) : "") + '</h2><ul class="hl-list">' + hl + '</ul><a href="' + href("changelog") + '">' + esc(h.allChanges) + "</a></div>" +
        "<div>" + eb("next") + "<h2>" + esc(h.next) + '</h2><p class="muted">' + esc(h.nextLead) + '</p><ul class="next-list">' + next + '</ul><a href="' + href("roadmap") + '">' + esc(h.fullRoadmap) + "</a></div>" +
      "</div></section>";
  }

  // Layered tool screenshots in the hero. Back to front; each links to its guide.
  function heroStage() {
    var t = T(), de = state.lang === "de";
    var shots = [
      { cls: "health", img: "model-check.webp", w: 1600, h: 900, link: href("tools", "model-check"), label: toolName("model-check") },
      { cls: "loin", img: "param-automation.webp", w: 1600, h: 900, link: href("tools", "parameter-automation"), label: toolName("parameter-automation") },
      { cls: "clash", img: "clash.webp", w: 1440, h: 860, link: href("tools", "clash-detection"), label: toolName("clash-detection") },
      { cls: "pane", img: de ? "pane-de.webp" : "pane.webp", w: 400, h: 860, link: href("start"), label: t.home.paneLabel }
    ];
    return '<div class="stage" id="stage" role="group" aria-label="' + esc(t.home.shotsLabel) + '">' + shots.map(function (s) {
      return '<a class="shot ' + s.cls + '" href="' + s.link + '"><img src="assets/img/' + s.img + '" alt="" width="' + s.w + '" height="' + s.h + '" decoding="async">' +
        '<span class="shot-cap">' + esc(s.label) + "</span></a>";
    }).join("") + "</div>";
  }

  // Legend colors for the 3D example. Keep in step with SYS in model3d.js.
  var MODEL_COLORS = ["#4fa3f7", "#f2b134", "#f0844b", "#4cc59a", "#b48cf0"];

  function modelSection() {
    var m = T().home.model;
    var names = [m.steps[0].h, toolName("color-by-parameter"), toolName("clash-detection")];
    var links = [null, href("tools", "color-by-parameter"), href("tools", "clash-detection")];
    var steps = m.steps.map(function (s, i) {
      var head = links[i] ? '<a href="' + links[i] + '">' + esc(names[i]) + "</a>" : esc(names[i]);
      return '<li data-step="' + i + '"><span class="ms-num" aria-hidden="true">' + (i + 1) + "</span><div><b>" + head + "</b><p>" + esc(s.p) + "</p></div></li>";
    }).join("");
    var legend = m.legend.map(function (l, i) { return '<li><i style="background:' + MODEL_COLORS[i] + '"></i>' + esc(l) + "</li>"; }).join("");
    return '<section class="section model-sec"><div class="wrap model-grid">' +
      '<div class="model-copy">' + eb("model") + "<h2>" + esc(m.title) + '</h2><p class="muted">' + esc(m.lead) + '</p><ol class="model-steps">' + steps + "</ol></div>" +
      '<div class="vp" id="model3d" data-phase="0" role="img" aria-label="' + esc(m.label) + '">' +
        '<div class="vp-hud" aria-hidden="true">' +
          '<span class="vp-view">{3D}</span>' +
          '<span class="vp-clash"><i></i>' + esc(m.clashes) + "</span>" +
          '<ul class="vp-legend">' + legend + "</ul>" +
          '<span class="vp-hint">' + esc(m.hint) + "</span>" +
        "</div>" +
      "</div>" +
    "</div></section>";
  }

  var model = null;
  function bindModel() {
    if (model) { model.destroy(); model = null; }
    var vp = document.getElementById("model3d");
    if (!vp || !window.BBModel) return;
    var steps = document.querySelectorAll(".model-steps li");
    model = window.BBModel.mount(vp, {
      onPhase: function (p) {
        vp.setAttribute("data-phase", p);
        for (var i = 0; i < steps.length; i++) steps[i].classList.toggle("on", i === p);
      }
    });
  }

  // The stage leans gently toward the pointer. Skipped for touch and reduced motion.
  function bindStage() {
    var stage = document.getElementById("stage");
    if (!stage || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    var frame = 0;
    stage.addEventListener("pointermove", function (e) {
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = 0;
        var r = stage.getBoundingClientRect();
        stage.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
        stage.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3));
      });
    });
    stage.addEventListener("pointerleave", function () {
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      stage.style.setProperty("--mx", "0");
      stage.style.setProperty("--my", "0");
    });
  }

  function statusLegend() {
    var t = T().ui;
    return '<div class="legend-line">' + ["stable", "beta"].map(function (s) {
      return "<span>" + pill(s) + esc(t.statusHelp[s]) + "</span>";
    }).join("") + "</div>";
  }

  // A small honey label above a section heading
  function eb(key) { var e = T().ui.eyebrow; return e && e[key] ? '<span class="eyebrow">' + esc(e[key]) + "</span>" : ""; }

  function hlItem(x) {
    var t = T().ui;
    return '<li><span class="hl-type ' + x.type + '">' + esc(t.highlightType[x.type]) + "</span><span>" + fmt(x[state.lang] || x.en) +
      ' <span class="tag">' + esc(toolName(x.tool)) + "</span></span></li>";
  }

  function pageInstall() {
    var s = T().install;
    var need = s.need.map(function (n) { return "<li>" + fmt(n) + "</li>"; }).join("");
    var targets = [["need", s.needTitle]].concat(s.sections.map(function (sec) { return [sec.id, sec.h]; }), [["help", s.helpTitle], ["files", s.filesTitle]]);
    var pills = '<nav class="page-pills" id="page-pills" aria-label="' + esc(T().ui.toc) + '"><div class="pp-track">' + targets.map(function (x) {
      return '<a href="' + href("install") + "#install-" + x[0] + '" data-anchor="install-' + x[0] + '">' + esc(x[1]) + "</a>";
    }).join("") + "</div></nav>";
    var sections = s.sections.map(function (sec) {
      return '<section class="section" id="install-' + sec.id + '">' + eb("steps") + "<h2>" + esc(sec.h) + '</h2><ol class="steps">' +
        sec.steps.map(function (x) { return "<li><h3>" + esc(x.h) + "</h3><p>" + fmt(x.p) + "</p></li>"; }).join("") + "</ol></section>";
    }).join("");
    var help = s.help.map(function (h) { return '<div class="issue"><h3>' + esc(h.q) + "</h3><p>" + fmt(h.a) + "</p></div>"; }).join("");
    var files = s.files.map(function (f) { return "<tr><td><code>" + esc(f[0]) + "</code></td><td>" + esc(f[1]) + "</td></tr>"; }).join("");
    return '<div class="wrap"><div class="page-head"><h1>' + esc(s.title) + '</h1><p class="lead">' + esc(s.lead) + "</p></div>" + pills +
      '<section class="section" id="install-need" style="border:0">' + eb("need") + "<h2>" + esc(s.needTitle) + '</h2><ul class="notes">' + need + "</ul></section>" +
      sections +
      '<section class="section" id="install-help">' + eb("help") + "<h2>" + esc(s.helpTitle) + "</h2>" + help + "</section>" +
      '<section class="section" id="install-files">' + eb("files") + "<h2>" + esc(s.filesTitle) + '</h2><p class="muted">' + esc(s.filesLead) + "</p>" +
        '<table class="gloss"><thead><tr><th scope="col">' + esc(s.filesHead[0]) + '</th><th scope="col">' + esc(s.filesHead[1]) + "</th></tr></thead><tbody>" + files + "</tbody></table></section></div>";
  }

  function pageStart() {
    var s = T().start;
    var steps = s.steps.map(function (x) { return "<li><h3>" + esc(x.h) + "</h3><p>" + fmt(x.p) + "</p></li>"; }).join("");
    var tips = s.notes.map(function (n) { return '<li class="tip">' + hex("released", 26) + "<p>" + fmt(n) + "</p></li>"; }).join("");
    return '<div class="wrap"><div class="page-head"><h1>' + esc(s.title) + '</h1><p class="lead">' + esc(s.lead) + "</p></div>" +
      '<div class="start-grid section" style="border:0">' +
        "<div>" + eb("steps") + '<ol class="steps">' + steps + "</ol></div>" +
        '<figure class="figure start-pane"><img src="assets/img/' + (state.lang === "de" ? "pane-de.webp" : "pane.webp") + '" alt="' + esc(T().home.paneAlt) + '" loading="lazy" width="445" height="1141"></figure>' +
      "</div>" +
      '<section class="section">' + eb("good") + "<h2>" + esc(s.goodToKnow) + '</h2><ul class="tips">' + tips + "</ul></section></div>";
  }

  function sidebar() {
    var t = T();
    var open = window.matchMedia("(min-width: 901px)").matches || !state.slug ? " open" : "";
    var cur = state.slug && t.tools[state.slug] ? t.tools[state.slug].name : t.ui.nav.tools;
    return '<aside class="sidebar" aria-label="' + esc(t.ui.nav.tools) + '"><details class="side-details"' + open + '><summary>' + esc(t.ui.nav.tools) + ": <b>" + esc(cur) + "</b></summary>" + ["basics", "automation", "audit", "utility"].map(function (g) {
      return "<h4>" + esc(t.ui.groups[g]) + '</h4><div class="sidebar-list">' + BB.tools.filter(function (x) { return x.group === g; }).map(function (x) {
        var cur = state.slug === x.slug ? ' aria-current="page"' : "";
        return '<a href="' + href("tools", x.slug) + '"' + cur + "><span>" + esc(t.tools[x.slug].name) + '</span><span class="dot ' + x.status + '" title="' + esc(t.ui.status[x.status]) + '"></span></a>';
      }).join("") + "</div>";
    }).join("") + "</details></aside>";
  }

  function pageTools() {
    var t = T();
    if (state.slug) return pageTool(state.slug);
    var card = function (x) {
      var d = t.tools[x.slug];
      // Only the panel has a German shot (clash-de went away in 1.60)
      var shot = x.shot ? (state.lang === "de" && x.shot === "pane.webp" ? "pane-de.webp" : x.shot) : null;
      // A tool with only a clip shows the clip's result frame
      var thumb = x.clip ? '<div class="tc-shot"><video src="assets/clip/' + x.clip + '" muted playsinline preload="metadata" aria-hidden="true" tabindex="-1"></video></div>'
        : shot ? '<div class="tc-shot"><img src="assets/img/' + shot + '" alt="" loading="lazy" decoding="async"></div>'
        : '<div class="tc-shot empty" aria-hidden="true">' + hex("released", 44) + "</div>";
      return '<a class="tool-card" href="' + href("tools", x.slug) + '">' + thumb + '<div class="tc-body"><div class="row"><h3>' + esc(d.name) + '</h3><span class="tc-pills">' + toolBadge(x.slug) + pill(x.status) + "</span></div><p>" + esc(d.tagline) + "</p></div></a>";
    };
    // One section per group, so the utilities don't get lost between the big tools
    var cards = ["basics", "automation", "audit", "utility"].map(function (g) {
      var list = BB.tools.filter(function (x) { return x.group === g; });
      return '<section class="tool-group" id="group-' + g + '"><h2>' + hex("released", 20) + "<span>" + esc(t.ui.groups[g]) + '</span><span class="g-count">' + list.length + "</span></h2>" +
        '<div class="tool-grid">' + list.map(card).join("") + "</div></section>";
    }).join("");
    return '<div class="wrap docs">' + sidebar() + '<div class="article" style="max-width:none">' +
      "<h1>" + esc(t.ui.nav.tools) + "</h1>" +
      '<div class="search" role="search"><label class="visually-hidden" for="q">' + esc(t.ui.search) + "</label>" + icons.search +
      '<input id="q" type="search" autocomplete="off" placeholder="' + esc(t.ui.searchPlaceholder) + '"></div>' +
      '<ul class="results" id="results" aria-live="polite"></ul>' +
      '<div id="tool-grid">' + finder() + statusLegend() + cards + recipes() + "</div></div></div>";
  }

  // "Which tool do I need?": one button per job; the panel lists the tools for the picked one
  function finder() {
    var f = T().finder;
    if (!f) return "";
    var cur = state.task || f.tasks[0].id;
    var tabs = f.tasks.map(function (k) {
      return '<button class="task" type="button" id="task-' + k.id + '" data-task="' + k.id + '" aria-pressed="' + (k.id === cur) + '">' + hex(k.id === cur ? "released" : "planned", 18) + "<span>" + esc(k.h) + "</span></button>";
    }).join("");
    return '<section class="finder" aria-labelledby="finder-h"><span class="eyebrow">' + esc(f.eyebrow) + '</span><h2 id="finder-h">' + esc(f.title) + "</h2>" +
      '<p class="muted">' + esc(f.lead) + '</p><div class="finder-grid"><div class="tasks" role="group" aria-label="' + esc(f.title) + '">' + tabs + "</div>" +
      '<div class="task-panel" id="task-panel" aria-live="polite">' + taskPanel(cur) + "</div></div></section>";
  }
  function taskPanel(id) {
    var f = T().finder, k = f.tasks.filter(function (x) { return x.id === id; })[0] || f.tasks[0];
    return '<p class="task-lead">' + esc(k.p) + '</p><ol class="task-tools">' + k.tools.filter(toolMeta).map(function (s, i) {
      var m = toolMeta(s), d = T().tools[s];
      return '<li style="--i:' + i + '"><a href="' + href("tools", s) + '"><span class="tt-num" aria-hidden="true">' + (i + 1) + '</span><span class="tt-body"><b>' + esc(d.name) + "</b>" + pill(m.status) +
        "<span>" + esc(d.tagline) + "</span></span>" + icons.arrow + "</a></li>";
    }).join("") + "</ol>";
  }
  function recipes() {
    var f = T().finder;
    if (!f || !f.recipes) return "";
    return '<section class="recipes" aria-labelledby="recipes-h"><h2 id="recipes-h">' + hex("released", 20) + "<span>" + esc(f.recipesTitle) + '</span></h2><p class="muted">' + esc(f.recipesLead) + '</p><div class="recipe-grid">' +
      f.recipes.map(function (r) {
        return '<article class="recipe" id="recipe-' + r.id + '"><h3>' + esc(r.h) + '</h3><p class="muted">' + esc(r.p) + '</p><ol>' + r.steps.map(function (s) {
          return '<li><a href="' + href("tools", s.tool) + '">' + esc(toolName(s.tool)) + "</a><p>" + fmt(s.p) + "</p></li>";
        }).join("") + "</ol></article>";
      }).join("") + "</div></section>";
  }

  // ---------- page not found ----------
  function pageLost() {
    var l = T().ui.lost;
    return '<section class="lost"><div class="wrap"><div class="lost-hex" aria-hidden="true">' + hex("planned", 120) + "<b>404</b></div>" +
      "<h1>" + esc(l.title) + '</h1><p class="lead">' + esc(l.lead) + "</p>" +
      '<button class="btn btn-primary" type="button" data-find="' + esc(lostQuery()) + '">' + icons.search + esc(T().ui.find.button) + "</button>" +
      '<div class="lost-links"><a href="' + href("") + '">' + esc(l.home) + '</a><a href="' + href("tools") + '">' + esc(l.tools) + '</a><a href="' + href("issues") + '">' + esc(l.issues) + "</a></div></div></section>";
  }
  // The words of a broken address make a fair first search: #/en/clash-detecton -> "clash detecton"
  function lostQuery() {
    var parts = location.hash.replace(/^#\/?/, "").split("#")[0].split("/").slice(1);
    return parts.filter(function (p) { return p && p !== "tools"; }).join(" ").replace(/[-_]+/g, " ").trim();
  }

  function pageTool(slug) {
    var t = T(), d = t.tools[slug], m = toolMeta(slug);
    if (!d || !m) return pageLost();
    var idx = BB.tools.indexOf(m), prev = BB.tools[idx - 1], next = BB.tools[idx + 1];
    var shots = (d.shots || []).map(function (s, i) {
      // A screen recording (mp4 in assets/clip): loops silently; with reduced motion it stands on its
      // result frame (s.still, in seconds) and plays only when asked
      if (s.video) {
        var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var src = "assets/clip/" + s.video;
        var vid = '<video src="' + src + (still ? "#t=" + (s.still || 0) : "") + '" muted loop playsinline preload="' + (i ? "metadata" : "auto") + '"' +
          (still ? " controls" : " autoplay") + ' aria-label="' + esc(s.alt) + '"></video>';
        return '<figure class="figure clip"><a href="' + src + '" data-zoom="' + src + '" data-alt="' + esc(s.alt) + '">' + vid + "</a>" +
          "<figcaption>" + esc(s.alt) + ". " + esc(t.ui.videoCaption) + "</figcaption></figure>";
      }
      var cap = s.clip ? t.ui.clipCaption : (s.old ? t.ui.oldShot + " " : "") + (s.de ? t.ui.captionDe : t.ui.caption);
      var img = '<img src="assets/img/' + s.src + '" alt="' + esc(s.alt) + '" loading="' + (i ? "lazy" : "eager") + '">';
      // A clip is an animated webp; people who ask for reduced motion get its still frame
      if (s.clip) img = '<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/img/' + s.src.replace(".webp", "-still.webp") + '">' + img + "</picture>";
      return '<figure class="figure' + (s.clip ? " clip" : "") + '"><a href="assets/img/' + s.src + '" data-zoom="assets/img/' + s.src + '">' + img + "</a>" +
        "<figcaption>" + esc(s.alt) + ". " + esc(cap) + "</figcaption></figure>";
    });
    var list = function (arr) { return arr && arr.length ? "<ul>" + arr.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul>" : ""; };
    var steps = '<ol class="steps">' + d.steps.map(function (x) { return "<li><p style=\"color:var(--text)\">" + fmt(x) + "</p></li>"; }).join("") + "</ol>";
    // Each option gets its own anchor, so search results and colleagues can point straight at it
    var defs = d.settings && d.settings.length ? '<dl class="defs">' + d.settings.map(function (x) { return '<div id="opt-' + slugify(plain(x[0])) + '"><dt>' + fmt(x[0]) + "</dt><dd>" + fmt(x[1]) + "</dd></div>"; }).join("") + "</dl>" : "";
    var hist = toolHistory(slug);
    var updated = hist.length ? '<span class="updated-in">' + esc(t.ui.updatedIn) + ' <a href="' + href("changelog") + "#v" + esc(hist[0].r.version) + '">' + esc(hist[0].r.version) + "</a></span>" : "";
    var history = hist.length ? "<h2>" + esc(t.ui.history) + '</h2><p class="muted">' + esc(t.ui.historyLead) + '</p><ul class="hl-list tool-history">' + hist.map(function (x) {
      return '<li><span class="hl-type ' + x.h.type + '">' + esc(t.ui.highlightType[x.h.type]) + "</span><span>" + fmt(x.h[state.lang] || x.h.en) +
        ' <a class="tag" href="' + href("changelog") + "#v" + esc(x.r.version) + '">' + esc(x.r.version) + "</a></span></li>";
    }).join("") + "</ul>" : "";
    // Issues fixed in a team release drop off the tool page, like on the Known issues page
    var issues = (d.issues || []).filter(shownIssue).map(function (id) {
      var it = issueText(id); if (!it) return "";
      return '<li><b>' + esc(it.title) + "</b><span>" + fmt(it.fix) + "</span></li>";
    }).join("");
    var dl = d.download ? '<p><a class="btn btn-secondary download" href="' + esc(d.download.href) + '" download>' + icons.download + esc(d.download.label) + "</a></p>" : "";

    return '<div class="wrap docs">' + sidebar() + '<article class="article">' +
      "<h1>" + esc(d.name) + '</h1><p class="tagline">' + esc(d.tagline) + "</p>" +
      '<div class="meta">' + pill(m.status) + m.revit.map(function (v) { return '<span class="tag">Revit ' + v + "</span>"; }).join("") +
        '<span class="status-help">' + esc(t.ui.statusHelp[m.status]) + "</span>" + updated + "</div>" +
      "<p>" + fmt(d.summary) + "</p>" +
      (shots[0] || "") +
      "<h2>" + esc(t.ui.whenToUse) + "</h2>" + list(d.when) +
      "<h2>" + esc(t.ui.howTo) + "</h2>" + steps + dl +
      (shots.slice(1).join("")) +
      (defs ? "<h2>" + esc(t.ui.settings) + "</h2>" + defs : "") +
      (d.tips && d.tips.length ? "<h2>" + esc(t.ui.tips) + "</h2>" + list(d.tips) : "") +
      (issues ? "<h2>" + esc(t.ui.limits) + '</h2><ul class="issue-mini">' + issues + '</ul><p style="margin-top:12px"><a href="' + href("issues") + '">' + esc(t.ui.allIssues) + "</a></p>" : "") +
      history +
      '<nav class="pager" aria-label="' + esc(t.ui.nav.tools) + '">' +
        (prev ? '<a href="' + href("tools", prev.slug) + '"><span>' + esc(t.ui.prev) + "</span><b>" + esc(t.tools[prev.slug].name) + "</b></a>" : "") +
        (next ? '<a class="next" href="' + href("tools", next.slug) + '"><span>' + esc(t.ui.next) + "</span><b>" + esc(t.tools[next.slug].name) + "</b></a>" : "") +
      "</nav></article></div>";
  }

  function pageIssues() {
    var t = T(), p = t.issuesPage, tool = state.filter || "all";
    var used = {};
    BB.text.en.issues.filter(function (i) { return shownIssue(i.id); }).forEach(function (i) { liveTools(i.tools).forEach(function (s) { used[s] = 1; }); });
    var chips = ['<button class="chip" type="button" data-f="all" aria-pressed="' + (tool === "all") + '">' + esc(t.ui.rm.filterAll) + "</button>"]
      .concat(Object.keys(used).map(function (s) { return '<button class="chip" type="button" data-f="' + s + '" aria-pressed="' + (tool === s) + '">' + esc(toolName(s)) + "</button>"; })).join("");
    // An issue disappears once the team release that fixes it is out; until then people on the older version still see it
    var open = t.issues.filter(function (i) { return shownIssue(i.id); });
    var rows = open.filter(function (i) { return tool === "all" || (issueMeta(i.id).tools || []).indexOf(tool) > -1; }).map(function (i) {
      var meta = issueMeta(i.id), rm = meta.roadmap ? roadmapItem(meta.roadmap) : null;
      var plan = rm ? '<p class="plan">' + esc(t.ui.planned) + ': <a href="' + href("roadmap") + "#rm-" + rm.id + '" data-rm="' + rm.id + '">' + esc(rm[state.lang] || rm.en) + "</a> " + esc(t.ui.seeRoadmap) + "</p>" : "";
      return '<div class="issue" id="issue-' + i.id + '"><div class="tags">' + liveTools(meta.tools).map(function (s) {
        return s === "core" ? '<span class="tag">' + esc(toolName(s)) + "</span>" : '<a class="tag" href="' + href("tools", s) + '">' + esc(toolName(s)) + "</a>";
      }).join("") + "</div><h3>" + esc(i.title) + "</h3><p>" + fmt(i.body) + '</p><p class="fix"><b>' + esc(t.ui.workaround) + "</b>" + fmt(i.fix) + "</p>" + plan + "</div>";
    }).join("");
    return '<div class="wrap"><div class="page-head"><h1>' + esc(p.title) + '</h1><p class="lead">' + fmt(p.lead) + '</p></div><div class="section" style="padding-top:28px">' +
      '<div class="filters" role="group" aria-label="' + esc(t.ui.rm.filterTool) + '">' + chips + "</div>" + rows + "</div></div>";
  }

  function pageChangelog() {
    var t = T(), c = t.changes;
    // The next copy starts with the builds the team doesn't have yet (data/releases.js, BB.upcoming)
    var list = releasesSorted();
    if (!TEAM && BB.upcoming) list.unshift({ upcoming: true, version: ED.build || (BB.upcoming.builds[0] || ["next"])[0], title: BB.upcoming.title,
      summary: BB.upcoming.summary, highlights: BB.upcoming.highlights, builds: BB.upcoming.builds });
    var rel = list.map(function (r, ri) {
      var groups = ["new", "improved", "fixed"].map(function (type) {
        return r.highlights.filter(function (h) { return h.type === type; }).map(hlItem).join("");
      }).join("");
      var builds = (r.builds || []).map(function (b) { return "<li><b>" + esc(b[0]) + "</b>" + esc(b[1]) + "</li>"; }).join("");
      return '<article class="release' + (ri ? "" : " latest") + '" id="v' + esc(r.version) + '"><div class="release-side"><span class="node">' + hex(ri || r.upcoming ? "ready" : "released", ri ? 20 : 26) + '</span><div class="ver">' + esc(r.version) + "</div>" +
        (r.upcoming ? "<time>" + esc(t.ui.nextRelease) + "</time></div>" : "<time datetime=\"" + esc(r.date) + '">' + esc(fmtDate(r.date)) + "</time></div>") +
        "<div><h2>" + esc(L(r.title)) + '</h2><p class="muted">' + esc(L(r.summary)) + '</p><ul class="hl-list">' + groups + "</ul>" +
        (builds ? '<details class="builds"><summary>' + esc(t.ui.builds) + " (" + r.builds.length + ")</summary><ul>" + builds + "</ul></details>" : "") +
        "</div></article>";
    }).join("");
    return '<div class="wrap"><div class="page-head"><h1>' + esc(c.title) + '</h1><p class="lead">' + esc(c.lead) + '</p></div><div class="timeline">' + rel + "</div></div>";
  }

  function pageRoadmap() {
    var t = T(), u = t.ui.rm, filt = state.filter || "all", tool = state.tool || "all";
    var counts = { released: 0, ready: 0, "in-progress": 0, planned: 0 };
    BB.roadmap.forEach(function (it) { counts[itemState(it)]++; });
    var stats = ["released", "ready", "in-progress", "planned"].map(function (s) {
      return '<div class="stat">' + hex(s, 28) + '<div><b data-count="' + counts[s] + '">' + counts[s] + "</b><span>" + esc(u[s]) + "</span></div></div>";
    }).join("");
    var total = BB.roadmap.length, pctAll = total ? Math.round(counts.released / total * 100) : 0;

    var phases = BB.phases.map(function (ph, pi) {
      var items = BB.roadmap.filter(function (it) { return it.phase === ph.id; });
      var rel = items.filter(function (it) { return itemState(it) === "released"; }).length;
      var pct = items.length ? Math.round(rel / items.length * 100) : 0;
      var label = /^\d+$/.test(ph.id) ? '<span class="phase-num">Phase ' + ph.id + "</span>" : "";
      return '<div class="phase-card' + (pct === 100 ? " full" : "") + '" data-ph="' + ph.id + '"><div>' + label + "<h3>" + esc(L(ph)) + "</h3><p>" + esc(L(ph.blurb)) + "</p></div>" +
        '<div class="comb">' + strip(items, 200 + pi * 60) + "</div>" +
        '<div class="phase-pct"><b>' + pct + "%</b><span>" + rel + "/" + items.length + " " + esc(u.progress) + '</span><i class="bar"><i style="width:' + pct + '%"></i></i></div></div>';
    }).join("");

    var chips = ["all", "released", "ready", "in-progress", "planned"].map(function (s) {
      return '<button class="chip" type="button" data-s="' + s + '" aria-pressed="' + (filt === s) + '">' + esc(s === "all" ? u.filterAll : u[s]) + "</button>";
    }).join("");
    var toolsUsed = {};
    BB.roadmap.forEach(function (it) { toolsUsed[live(it.tool)] = 1; });
    var opts = '<option value="all">' + esc(u.allTools) + "</option>" + Object.keys(toolsUsed).map(function (s) {
      return '<option value="' + s + '"' + (tool === s ? " selected" : "") + ">" + esc(toolName(s)) + "</option>";
    }).join("");

    var lists = BB.phases.map(function (ph) {
      var items = BB.roadmap.filter(function (it) {
        return it.phase === ph.id && (filt === "all" || itemState(it) === filt) && (tool === "all" || live(it.tool) === tool);
      });
      if (!items.length) return "";
      return '<section class="rm-phase"><h3>' + esc(L(ph)) + (/^\d+$/.test(ph.id) ? " <small>Phase " + ph.id + "</small>" : "") + "</h3>" + items.map(function (it) {
        var s = itemState(it), r = it.build ? releaseFor(it.build) : null, stateHtml;
        if (s === "released") stateHtml = '<b class="released">' + esc(u.released) + " " + esc(r.version) + "</b>" + esc(fmtDate(r.date));
        else if (s === "ready") stateHtml = "<b>" + esc(u.ready) + "</b>" + esc(u.doneIn) + " " + esc(it.build || "");
        else stateHtml = "<b>" + esc(u[s]) + "</b>";
        return '<div class="rm-item" id="rm-' + it.id + '">' + hex(s, 22) + "<div><h4>" + esc(it[state.lang] || it.en) + "</h4>" + (it.note ? "<p>" + esc(L(it.note)) + "</p>" : "") +
          '<div class="tags">' + (live(it.tool) === "core" ? '<span class="tag">' + esc(toolName("core")) + "</span>" : '<a class="tag" href="' + href("tools", it.tool) + '">' + esc(toolName(it.tool)) + "</a>") + "</div></div>" +
          '<div class="rm-state">' + stateHtml + "</div></div>";
      }).join("") + "</section>";
    }).join("") || '<p class="empty">—</p>';

    var legend = '<div class="rm-legend">' + ["released", "ready", "in-progress", "planned"].map(function (s) { return "<span>" + hex(s, 16) + esc(u[s]) + "</span>"; }).join("") + "</div>";

    return '<div class="wrap"><div class="page-head rm-head">' +
        '<div class="rm-head-text"><h1>' + esc(t.roadmap.title) + '</h1><p class="lead">' + esc(t.roadmap.lead) + "</p>" +
          '<div class="rm-total"><b><span data-count="' + pctAll + '">' + pctAll + "</span>%</b><span>" + counts.released + "/" + total + " " + esc(u.progress) + "</span></div>" +
          '<div class="stats">' + stats + "</div></div>" +
        '<div class="hive" id="hive">' + hive(BB.roadmap) + '<div class="hive-tip" id="hive-tip" hidden></div></div>' +
      "</div>" +
      '<div class="section" style="padding-top:36px">' +
      '<div class="phases">' + phases + "</div>" + legend +
      '<div class="rm-tools"><div class="filters" style="margin:0" role="group">' + chips + '</div><label>' + esc(u.filterTool) + ' <select id="rm-tool">' + opts + "</select></label></div>" +
      '<div id="rm-list">' + lists + "</div></div></div>";
  }

  // ---------- search ----------
  // One index per language over every page. Each entry has a key that is the same in both languages,
  // so a German word finds the English page (and the other way round), like the search in the add-in panel.
  var indexes = {};
  function buildIndex(lang) {
    var t = BB.text[lang], out = [];
    var H = function (page, slug, anchor) { return "#/" + lang + "/" + (page || "") + (slug ? "/" + slug : "") + (anchor ? "#" + anchor : ""); };
    var tn = function (s) { s = live(s); return s === "core" ? t.ui.core : (t.tools[s] ? t.tools[s].name : s); };
    var add = function (key, kind, title, sub, url, body) {
      title = plain(title); body = plain(body || "");
      out.push({ key: key, kind: kind, title: title, sub: plain(sub || ""), url: url, body: body, t: title.toLowerCase(), x: (title + " " + plain(sub || "") + " " + body).toLowerCase() });
    };
    BB.tools.forEach(function (m) {
      var d = t.tools[m.slug]; if (!d) return;
      add("tool:" + m.slug, "tool", d.name, d.tagline, H("tools", m.slug),
        [d.summary].concat(d.when || [], d.steps || [], d.tips || []).join(" "));
      (d.settings || []).forEach(function (s, i) {
        add("opt:" + m.slug + ":" + i, "option", s[0], d.name, H("tools", m.slug, "opt-" + slugify(plain(s[0]))), s[1]);
      });
    });
    (t.finder ? t.finder.tasks : []).forEach(function (k) {
      add("task:" + k.id, "task", k.h, t.finder.title, H("tools", null, "task-" + k.id), k.p + " " + k.tools.map(tn).join(", "));
    });
    t.issues.filter(function (i) { return shownIssue(i.id); }).forEach(function (i) {
      add("issue:" + i.id, "issue", i.title, t.ui.nav.issues, H("issues", null, "issue-" + i.id), i.body + " " + i.fix);
    });
    t.start.steps.forEach(function (s, i) { add("start:" + i, "start", s.h, t.ui.nav.start, H("start"), s.p); });
    t.install.sections.forEach(function (sec) {
      sec.steps.forEach(function (s, i) { add("inst:" + sec.id + ":" + i, "install", s.h, sec.h, H("install", null, "install-" + sec.id), s.p); });
    });
    t.install.help.forEach(function (h, i) { add("help:" + i, "install", h.q, t.install.helpTitle, H("install", null, "install-help"), h.a); });
    BB.releases.forEach(function (r) {
      add("rel:" + r.version, "release", r.version + " · " + (r.title[lang] || r.title.en), fmtDateFor(r.date, lang), H("changelog", null, "v" + r.version), r.summary[lang] || r.summary.en);
      r.highlights.forEach(function (h, i) {
        add("relh:" + r.version + ":" + i, "release", tn(h.tool) + " · " + r.version, t.ui.highlightType[h.type], H("changelog", null, "v" + r.version), h[lang] || h.en);
      });
    });
    BB.roadmap.forEach(function (it) {
      add("rm:" + it.id, "roadmap", it[lang] || it.en, tn(it.tool), H("roadmap", null, "rm-" + it.id), it.note ? (it.note[lang] || it.note.en) : "");
    });
    indexes[lang] = out;
    return out;
  }
  function fmtDateFor(iso, lang) {
    try { return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso + "T12:00:00")); } catch (e) { return iso; }
  }
  var KIND_WEIGHT = { tool: 6, task: 4, option: 2, issue: 2, install: 1, start: 1, roadmap: 0, release: 0 };
  // Every word must appear; words in the title count most, the start of the title most of all
  function score(e, terms) {
    var s = 0;
    for (var i = 0; i < terms.length; i++) {
      var w = terms[i];
      if (e.x.indexOf(w) < 0) return 0;
      if (e.t.indexOf(w) === 0) s += 12;
      else if ((" " + e.t).indexOf(" " + w) > -1) s += 8;
      else if (e.t.indexOf(w) > -1) s += 5;
      else s += 1;
    }
    return s + KIND_WEIGHT[e.kind];
  }
  // Results in the reading language. An entry that only matched in the other language still shows,
  // in the reading language, with a note saying where the match was.
  function searchAll(q, limit) {
    var terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    var mine = indexes[state.lang] || buildIndex(state.lang);
    var other = state.lang === "en" ? "de" : "en";
    var theirs = indexes[other] || buildIndex(other);
    var byKey = {}, hits = [];
    mine.forEach(function (e) { byKey[e.key] = e; var s = score(e, terms); if (s) hits.push({ e: e, s: s }); });
    var seen = {};
    hits.forEach(function (h) { seen[h.e.key] = 1; });
    theirs.forEach(function (e) {
      if (seen[e.key] || !byKey[e.key]) return;
      var s = score(e, terms);
      if (s) hits.push({ e: byKey[e.key], s: s - 3, via: e });
    });
    hits.sort(function (a, b) { return b.s - a.s; });
    return hits.slice(0, limit || 30).map(function (h) { h.terms = terms; return h; });
  }
  function snippet(body, term) {
    var i = term ? body.toLowerCase().indexOf(term) : -1;
    if (i < 0) return esc(body.slice(0, 120)) + (body.length > 120 ? "…" : "");
    var s = Math.max(0, i - 50), part = body.slice(s, i + term.length + 70);
    var j = part.toLowerCase().indexOf(term);
    return (s ? "…" : "") + esc(part.slice(0, j)) + "<mark>" + esc(part.slice(j, j + term.length)) + "</mark>" + esc(part.slice(j + term.length)) + (s + part.length < body.length ? "…" : "");
  }
  function markTitle(title, terms) {
    var low = title.toLowerCase(), i = -1, w = "";
    for (var k = 0; k < terms.length && i < 0; k++) { if (terms[k]) { i = low.indexOf(terms[k]); w = terms[k]; } }
    if (i < 0) return esc(title);
    return esc(title.slice(0, i)) + "<mark>" + esc(title.slice(i, i + w.length)) + "</mark>" + esc(title.slice(i + w.length));
  }
  function hitHtml(h, i, tag) {
    // The snippet is always in the reading language; a match found in the other language is named below it
    var f = T().ui.find, src = h.e;
    var term = h.terms.filter(function (w) { return src.body.toLowerCase().indexOf(w) > -1; })[0] || (h.via ? "" : h.terms[0]);
    var tool = h.e.kind === "tool" && h.e.key.split(":")[1], m = tool && toolMeta(tool);
    return "<" + tag + ' class="hit k-' + h.e.kind + '" role="option" id="hit-' + i + '" data-i="' + i + '"><a href="' + h.e.url + '" tabindex="-1">' +
      '<span class="hit-kind">' + (h.e.kind === "tool" ? hex("released", 16) : "") + esc(f.kinds[h.e.kind]) + "</span>" +
      '<span class="hit-main"><b>' + markTitle(h.e.title, h.terms) + "</b>" + (m ? pill(m.status) : "") +
      (h.e.sub && h.e.kind !== "tool" ? '<span class="hit-sub">' + esc(h.e.sub) + "</span>" : "") +
      '<span class="hit-body">' + snippet(src.body || h.e.sub, term) + "</span>" +
      (h.via ? '<span class="hit-via">' + esc(f.otherLang) + ": " + esc(h.via.title) + "</span>" : "") + "</span></a></" + tag + ">";
  }
  // The search box on the Tools page filters in place
  function runSearch(q) {
    var box = document.getElementById("results"), grid = document.getElementById("tool-grid");
    if (!box) return;
    if (!q.trim()) { box.innerHTML = ""; grid.hidden = false; return; }
    var hits = searchAll(q, 20);
    grid.hidden = true;
    box.innerHTML = hits.length ? hits.map(function (h, i) { return hitHtml(h, i, "li"); }).join("") : '<li class="empty">' + esc(T().ui.searchEmpty) + "</li>";
  }

  // ---------- search dialog (Ctrl+K, / or the header button) ----------
  var findState = { open: false, active: 0, hits: [], last: null };
  function findDialog() {
    var dlg = document.getElementById("find");
    if (dlg) return dlg;
    dlg = document.createElement("div");
    dlg.id = "find"; dlg.className = "find"; dlg.hidden = true;
    dlg.innerHTML = '<div class="find-box" role="dialog" aria-modal="true" aria-labelledby="find-label">' +
      '<div class="find-head">' + icons.search + '<label class="visually-hidden" id="find-label" for="find-q"></label>' +
      '<input id="find-q" type="search" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="find-list" aria-autocomplete="list">' +
      '<button class="find-esc" type="button" data-find-close>Esc</button></div>' +
      '<ul class="find-list" id="find-list" role="listbox"></ul><div class="find-foot" id="find-foot"></div></div>';
    document.body.appendChild(dlg);
    var input = dlg.querySelector("#find-q");
    input.addEventListener("input", function () { findState.active = 0; drawFind(); });
    input.addEventListener("keydown", function (e) {
      var n = findState.hits.length;
      if (e.key === "ArrowDown" && n) { e.preventDefault(); findState.active = (findState.active + 1) % n; markActive(true); }
      else if (e.key === "ArrowUp" && n) { e.preventDefault(); findState.active = (findState.active - 1 + n) % n; markActive(true); }
      else if (e.key === "Enter" && n) { e.preventDefault(); go(findState.hits[findState.active].e.url); }
    });
    dlg.addEventListener("mousedown", function (e) { if (e.target === dlg) closeFind(); });
    dlg.addEventListener("pointermove", function (e) {
      var li = e.target.closest && e.target.closest(".hit");
      if (li && +li.dataset.i !== findState.active) { findState.active = +li.dataset.i; markActive(false); }
    });
    return dlg;
  }
  function go(url) {
    closeFind(true);
    if (location.hash === url) render(false); else location.hash = url;
  }
  function drawFind() {
    var dlg = findDialog(), f = T().ui.find, q = dlg.querySelector("#find-q").value, list = dlg.querySelector("#find-list");
    if (!q.trim()) {
      // Before anything is typed: the jobs from "Which tool do I need?" as a way in
      var tasks = (T().finder ? T().finder.tasks : []).map(function (k) {
        return { e: { key: "task:" + k.id, kind: "task", title: k.h, sub: "", body: k.p, url: href("tools") + "#task-" + k.id }, terms: [""] };
      });
      findState.hits = tasks;
      list.innerHTML = '<li class="find-hint" role="presentation">' + esc(f.hint) + "</li>" + tasks.map(function (h, i) { return hitHtml(h, i, "li"); }).join("");
    } else {
      findState.hits = searchAll(q, 30);
      list.innerHTML = findState.hits.length ? findState.hits.map(function (h, i) { return hitHtml(h, i, "li"); }).join("")
        : '<li class="find-hint" role="presentation">' + esc(T().ui.searchEmpty) + "</li>";
    }
    markActive(false);
  }
  function markActive(scroll) {
    var dlg = findDialog(), input = dlg.querySelector("#find-q");
    dlg.querySelectorAll(".hit").forEach(function (li) {
      var on = +li.dataset.i === findState.active;
      li.classList.toggle("on", on); li.setAttribute("aria-selected", String(on));
      if (on && scroll) li.scrollIntoView({ block: "nearest" });
    });
    if (findState.hits.length) input.setAttribute("aria-activedescendant", "hit-" + findState.active); else input.removeAttribute("aria-activedescendant");
  }
  function openFind(q) {
    var dlg = findDialog(), f = T().ui.find, input = dlg.querySelector("#find-q");
    dlg.querySelector("#find-label").textContent = f.label;
    input.placeholder = f.placeholder;
    dlg.querySelector("#find-foot").innerHTML = "<kbd>↑</kbd><kbd>↓</kbd> " + esc(f.keys);
    if (typeof q === "string") input.value = q;
    findState.last = document.activeElement; findState.open = true; findState.active = 0;
    dlg.hidden = false; document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { dlg.classList.add("open"); });
    drawFind();
    input.focus(); input.select();
  }
  function closeFind(navigating) {
    var dlg = document.getElementById("find");
    if (!dlg || !findState.open) return;
    findState.open = false; dlg.classList.remove("open"); dlg.hidden = true; document.body.style.overflow = "";
    if (!navigating && findState.last) findState.last.focus();
  }
  document.addEventListener("keydown", function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey) && !e.altKey) { e.preventDefault(); if (findState.open) closeFind(); else openFind(); return; }
    if (e.key === "/" && !typing && !findState.open) { e.preventDefault(); openFind(); return; }
    if (e.key === "Escape" && findState.open) { e.preventDefault(); closeFind(); }
  });

  // ---------- scroll reveal ----------
  // Cards and blocks rise in as they scroll into view. The class comes off afterwards so their own hover transitions apply.
  var revealer = null;
  function reveal() {
    if (revealer) revealer.disconnect();
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var els = main.querySelectorAll(".section-head, .group, .news > div, .model-grid > *, .tool-card, .phase-card, .release, .issue, .rm-phase, .figure, .steps > li, .defs, .tips > li, .finder, .recipe");
    revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        revealer.unobserve(el);
        el.classList.add("in");
        setTimeout(function () { el.classList.remove("rv", "in"); el.style.removeProperty("--rv-d"); }, 900);
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) {
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty("--rv-d", (i % 6) * 60 + "ms");
      el.classList.add("rv");
      revealer.observe(el);
    });
  }

  // ---------- step progress ----------
  // In every numbered list, steps above the reading line are done, the one at it glows, the rest wait.
  var stepFrame = 0;
  function trackSteps() {
    stepFrame = 0;
    var line = window.innerHeight * 0.6;
    document.querySelectorAll(".steps.tracked").forEach(function (ol) {
      var lis = ol.children, cur = -1;
      for (var i = 0; i < lis.length; i++) if (lis[i].getBoundingClientRect().top < line) cur = i;
      // At the very bottom of the page the last steps can never reach the line, so count them as read
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && ol.getBoundingClientRect().bottom < window.innerHeight) cur = lis.length - 1;
      for (var j = 0; j < lis.length; j++) { lis[j].classList.toggle("done", j < cur); lis[j].classList.toggle("cur", j === cur); }
    });
    trackPills();
  }

  // ---------- sticky page pills ----------
  // The pill of the section you're reading lights up and scrolls into view inside the bar.
  function trackPills() {
    var nav = document.getElementById("page-pills");
    if (!nav) return;
    var links = nav.querySelectorAll("a"), on = null;
    links.forEach(function (a) {
      var sec = document.getElementById(a.getAttribute("data-anchor"));
      if (sec && sec.getBoundingClientRect().top < 170) on = a;
    });
    nav.classList.toggle("stuck", nav.getBoundingClientRect().top <= 65);
    links.forEach(function (a) {
      var was = a.classList.contains("on");
      a.classList.toggle("on", a === on);
      if (a === on && !was) {
        var track = nav.querySelector(".pp-track");
        track.scrollTo({ left: a.offsetLeft - track.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
      }
    });
  }
  function bindPills() { trackPills(); }
  function bindSteps() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    main.querySelectorAll(".steps").forEach(function (ol) { ol.classList.add("tracked"); });
    trackSteps();
  }
  window.addEventListener("scroll", function () { if (!stepFrame) stepFrame = requestAnimationFrame(trackSteps); }, { passive: true });
  window.addEventListener("resize", function () { if (!stepFrame) stepFrame = requestAnimationFrame(trackSteps); });

  // ---------- router ----------
  function parse() {
    var parts = location.hash.replace(/^#\/?/, "").split("#")[0].split("/");
    var lang = parts[0], page = parts[1] || "", slug = parts[2] || "";
    // Level Mapping became a tab of Spatial Parameters in 1.38, which Parameter Automation replaced in 2.0
    if (slug === "level-mapping") slug = "parameter-automation";
    if (LANGS.indexOf(lang) < 0) {
      // Old-style or empty hash: pick a language and keep the rest
      page = lang && PAGES.indexOf(lang) > -1 ? lang : "";
      slug = parts[1] || "";
      // The plugin's Help button also sends ?lang= in case the "#" part got lost on the way
      var asked = (/[?&]lang=([a-z]+)/.exec(location.search) || [])[1];
      lang = (LANGS.indexOf(asked) > -1 ? asked : "") || read("bb-lang") || ((navigator.language || "").toLowerCase().indexOf("de") === 0 ? "de" : "en");
      history.replaceState(null, "", "#/" + lang + "/" + page + (slug ? "/" + slug : ""));
    }
    // Unknown pages get a proper "not found" view instead of quietly showing the overview
    if (PAGES.indexOf(page) < 0) page = "404";
    // Only the tools page has sub-pages
    if (slug && page !== "tools") page = "404";
    return { lang: lang, page: page, slug: slug };
  }

  // ---------- section links ----------
  // Every section heading gets an id and a link icon that copies its address. A heading that opens a
  // block with its own id (a known issue, a release, an install section) links to that block instead.
  function anchorHeadings() {
    var used = {};
    main.querySelectorAll("[id]").forEach(function (el) { used[el.id] = 1; });
    var label = T().ui.copyLink;
    main.querySelectorAll("h2, .issue > h3, .rm-phase > h3, .recipe > h3").forEach(function (h) {
      if (h.closest(".hero, .lost, .finder, .model-sec")) return;
      var p = h.parentElement, id;
      if (p.id && p.querySelector("h2, h3") === h) id = p.id;
      else if (h.id) id = h.id;
      else {
        var base = slugify(h.textContent), n = 1; id = base;
        while (used[id]) id = base + "-" + (++n);
        used[id] = 1; h.id = id;
      }
      h.classList.add("has-link");
      var a = document.createElement("a");
      a.className = "h-link"; a.href = route() + "#" + id; a.setAttribute("aria-label", label); a.title = label;
      a.setAttribute("data-copy", id);
      a.innerHTML = icons.link;
      h.appendChild(a);
    });
  }
  // Long tool pages get the same sticky pills as the Install page
  function toolToc() {
    if (state.page !== "tools" || !state.slug) return;
    var art = main.querySelector(".article"), meta = art && art.querySelector(".meta");
    var hs = art ? art.querySelectorAll(":scope > h2") : [];
    if (!meta || hs.length < 3) return;
    var nav = document.createElement("nav");
    nav.className = "page-pills"; nav.id = "page-pills"; nav.setAttribute("aria-label", T().ui.toc);
    nav.innerHTML = '<div class="pp-track">' + Array.prototype.map.call(hs, function (h) {
      return '<a href="' + route() + "#" + h.id + '" data-anchor="' + h.id + '">' + esc(h.firstChild.textContent) + "</a>";
    }).join("") + "</div>";
    meta.parentNode.insertBefore(nav, meta.nextSibling);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      ta.remove();
    });
  }
  var toastTimer = 0;
  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.innerHTML = hex("released", 16) + esc(msg);
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1800);
  }
  // Scroll to a section and let it glow once, so the eye finds it
  function jumpTo(el, smooth) {
    el.scrollIntoView({ behavior: smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
  }

  function render(keepScroll) {
    var r = parse();
    if (r.page === "tools" && r.slug && Object.prototype.hasOwnProperty.call(RETIRED, r.slug)) { location.replace("#/" + r.lang + "/tools" + (RETIRED[r.slug] ? "/" + RETIRED[r.slug] : "")); return; }
    // A tool page the team copy doesn't have yet (a ⓘ button in a newer BusyBee) is on the next copy
    if (TEAM && ED.nextUrl && r.page === "tools" && r.slug && !toolMeta(r.slug)) { location.replace(ED.nextUrl + location.search + location.hash); return; }
    var anchor = location.hash.split("#")[2] || "";
    var changedPage = r.page !== state.page || r.slug !== state.slug;
    if (changedPage) { state.filter = null; state.tool = null; state.task = null; }
    state.lang = r.lang; state.page = r.page; state.slug = r.slug;
    if (anchor.indexOf("task-") === 0) state.task = anchor.slice(5);
    store("bb-lang", state.lang);
    renderChrome();
    var html = { "": pageHome, install: pageInstall, start: pageStart, tools: pageTools, issues: pageIssues, changelog: pageChangelog, roadmap: pageRoadmap, "404": pageLost }[state.page]();
    main.innerHTML = html;
    anchorHeadings();
    toolToc();
    bindStage();
    bindModel();
    reveal();
    bindSteps();
    bindPills();

    var lost = state.page === "404" || (state.page === "tools" && state.slug && (!T().tools[state.slug] || !toolMeta(state.slug)));
    var title = lost ? T().ui.lost.title
      : state.page === "tools" && state.slug ? T().tools[state.slug].name
      : state.page ? ({ install: T().ui.nav.install, start: T().ui.nav.start, tools: T().ui.nav.tools, issues: T().ui.nav.issues, changelog: T().ui.nav.changes, roadmap: T().ui.nav.roadmap })[state.page] : null;
    // The next copy says so in the tab, so the two copies are easy to tell apart
    document.title = (title ? title + " · BusyBee" : "BusyBee for Revit") + (TEAM ? "" : " (" + T().ui.edition.title + ")");

    document.getElementById("nav").classList.remove("open");
    document.getElementById("menu").setAttribute("aria-expanded", "false");
    if (!keepScroll) {
      // A task link shows the whole finder, with that task picked
      var el = anchor && (anchor.indexOf("task-") === 0 ? main.querySelector(".finder") : document.getElementById(anchor));
      if (el) jumpTo(el, false); else window.scrollTo(0, 0);
    }
    var q = document.getElementById("q");
    if (q) q.addEventListener("input", function () { runSearch(q.value); });
  }

  window.addEventListener("hashchange", function () { render(false); });

  // Delegated clicks for filters, in-page roadmap links and controls
  document.addEventListener("click", function (e) {
    var z = e.target.closest("[data-zoom]");
    if (z && !e.ctrlKey && !e.metaKey) { e.preventDefault(); openZoom(z.getAttribute("data-zoom"), z.getAttribute("data-alt") || z.querySelector("img").alt); return; }
    if (e.target.closest(".lightbox")) { closeZoom(); return; }
    var hit = e.target.closest(".find .hit a");
    if (hit && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); go(hit.getAttribute("href")); return; }
    if (e.target.closest("[data-find-close]")) { closeFind(); return; }
    var el = e.target.closest("[data-f],[data-s],[data-rm],[data-anchor],[data-copy],[data-task],[data-find],[data-fb-copy],#theme,#menu,#find-btn,#fb-open");
    if (!el) return;
    if (el.id === "find-btn") { openFind(); return; }
    if (el.hasAttribute("data-find")) { openFind(el.getAttribute("data-find")); return; }
    if (el.id === "fb-open") { openFeedback(); return; }
    if (el.hasAttribute("data-fb-copy")) {
      var ta = document.getElementById("fb-text");
      copyText(ta.value).then(function () { document.getElementById("fb-status").textContent = T().ui.feedback.copied; }, function () { ta.select(); });
      return;
    }
    if (el.dataset.copy) {
      // Copy the full address of this section, and keep it in the address bar too
      e.preventDefault();
      var link = el.getAttribute("href"), sec = document.getElementById(el.dataset.copy);
      history.replaceState(null, "", link);
      if (sec) jumpTo(sec, true);
      copyText(location.href.split("#")[0] + link).then(function () { toast(T().ui.linkCopied); }, function () {});
      return;
    }
    if (el.dataset.task) {
      state.task = el.dataset.task;
      main.querySelectorAll(".task").forEach(function (b) {
        var on = b === el;
        b.setAttribute("aria-pressed", String(on));
        b.querySelector(".hx").outerHTML = hex(on ? "released" : "planned", 18);
      });
      document.getElementById("task-panel").innerHTML = taskPanel(state.task);
      history.replaceState(null, "", href("tools") + "#task-" + state.task);
      return;
    }
    if (el.dataset.anchor && !e.ctrlKey && !e.metaKey) {
      // Jump within the page without rebuilding it, and keep the address shareable
      var target = document.getElementById(el.dataset.anchor);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        history.replaceState(null, "", el.getAttribute("href"));
      }
      return;
    }
    if (el.id === "theme") {
      var light = document.documentElement.dataset.theme !== "light";
      document.documentElement.dataset.theme = light ? "light" : "dark";
      store("bb-theme", light ? "light" : "dark");
      renderChrome();
      return;
    }
    if (el.id === "menu") {
      var nav = document.getElementById("nav"), open = !nav.classList.contains("open");
      nav.classList.toggle("open", open); el.setAttribute("aria-expanded", String(open));
      return;
    }
    if (el.dataset.f) { state.filter = el.dataset.f; main.innerHTML = pageIssues(); return; }
    if (el.dataset.s) { state.filter = el.dataset.s; main.innerHTML = pageRoadmap(); bindRoadmap(); return; }
    if (el.dataset.rm) {
      // Links like #rm-id inside the hash router: scroll without changing the route
      e.preventDefault();
      var go = function () { var t = document.getElementById("rm-" + el.dataset.rm); if (t) { t.scrollIntoView({ block: "center" }); t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); } };
      if (state.page !== "roadmap") { location.hash = href("roadmap"); setTimeout(go, 30); } else { state.filter = null; state.tool = null; main.innerHTML = pageRoadmap(); bindRoadmap(); go(); }
    }
  });
  var lastFocus = null;
  function openZoom(src, alt) {
    var box = document.getElementById("lightbox");
    if (!box) {
      box = document.createElement("div"); box.id = "lightbox"; box.className = "lightbox";
      box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
      document.body.appendChild(box);
    }
    lastFocus = document.activeElement;
    var media = /\.mp4$/.test(src)
      ? '<video src="' + esc(src) + '" controls autoplay muted loop playsinline aria-label="' + esc(alt) + '"></video>'
      : '<img src="' + esc(src) + '" alt="' + esc(alt) + '">';
    box.innerHTML = '<button type="button">' + esc(T().ui.close) + "</button>" + media + "<p>" + esc(alt) + "</p>";
    box.classList.add("open"); document.body.style.overflow = "hidden";
    box.querySelector("button").focus();
  }
  function closeZoom() {
    var box = document.getElementById("lightbox"); if (!box) return;
    box.classList.remove("open"); document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeZoom(); closeFeedback(); } });
  window.addEventListener("hashchange", function () { closeZoom(); closeFind(true); closeFeedback(); });

  // ---------- "Problem with this page?" ----------
  // A ready-made bug report with the page address, to copy into Teams or an email
  function openFeedback() {
    var f = T().ui.feedback, site = BB.site || {};
    var contact = (site.feedbackContact && (site.feedbackContact[state.lang] || site.feedbackContact.en)) || site.contactName || "";
    var box = document.getElementById("fb");
    if (!box) {
      box = document.createElement("div"); box.id = "fb"; box.className = "find fb";
      box.addEventListener("mousedown", function (e) { if (e.target === box) closeFeedback(); });
      document.body.appendChild(box);
    }
    var text = f.template.replace("{url}", location.href);
    var mail = site.feedbackEmail ? '<a class="btn btn-secondary" href="mailto:' + esc(site.feedbackEmail) + "?subject=" + encodeURIComponent("BusyBee: " + document.title) + "&body=" + encodeURIComponent(text) + '">' + esc(f.email) + "</a>" : "";
    box.innerHTML = '<div class="find-box fb-box" role="dialog" aria-modal="true" aria-labelledby="fb-h">' +
      '<div class="fb-head"><h2 id="fb-h">' + icons.flag + esc(f.title) + '</h2><button class="find-esc" type="button" data-fb-close>Esc</button></div>' +
      '<p class="muted">' + esc(f.lead.replace("{contact}", contact)) + "</p>" +
      '<label class="visually-hidden" for="fb-text">' + esc(f.title) + '</label><textarea id="fb-text" rows="16" spellcheck="false">' + esc(text) + "</textarea>" +
      '<div class="fb-actions"><button class="btn btn-primary" type="button" data-fb-copy>' + esc(f.copy) + "</button>" + mail + '<span class="fb-status" id="fb-status" role="status"></span></div></div>';
    box.querySelector("[data-fb-close]").addEventListener("click", closeFeedback);
    fbLast = document.activeElement;
    box.hidden = false; document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { box.classList.add("open"); });
    box.querySelector("[data-fb-copy]").focus();
  }
  var fbLast = null;
  function closeFeedback() {
    var box = document.getElementById("fb");
    if (!box || box.hidden) return;
    box.classList.remove("open"); box.hidden = true; document.body.style.overflow = "";
    if (fbLast) fbLast.focus();
  }

  function bindRoadmap() {
    var sel = document.getElementById("rm-tool");
    if (sel) sel.addEventListener("change", function () { state.tool = sel.value; main.innerHTML = pageRoadmap(); bindRoadmap(); });
    // The hive fills and the numbers count up only on the first view of the page, not after every filter click
    if (!bindRoadmap.seen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".hive, .phases").forEach(function (el) { el.classList.add("animate"); });
      var nums = document.querySelectorAll(".rm-head [data-count]"), t0 = performance.now();
      var tick = function (now) {
        var k = Math.min((now - t0) / 1100, 1), e = 1 - Math.pow(1 - k, 3);
        nums.forEach(function (n) { n.textContent = Math.round(+n.getAttribute("data-count") * e); });
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    bindRoadmap.seen = true;
  }

  // Cursor spotlight: cards remember where the mouse is, and CSS paints a soft glow there
  var SPOT = ".tool-card, .group, .phase-card, .issue, .news > div, .stats, .tips li, .recipe";
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || !e.target.closest) return;
    var c = e.target.closest(SPOT);
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px");
    c.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });

  // Hive tooltips, and a phase card lights up its cells in the hive
  function showTip(a) {
    var hiveEl = document.getElementById("hive"), tip = document.getElementById("hive-tip");
    if (!hiveEl || !tip || !hiveEl.contains(a)) return;
    var u = T().ui.rm, s = a.getAttribute("data-state");
    tip.innerHTML = '<span class="tip-state ' + s + '">' + hex(s, 13) + esc(u[s]) + "</span><b>" + esc(a.getAttribute("data-tip")) + "</b><span>" + esc(a.getAttribute("data-tool")) + "</span>";
    tip.hidden = false;
    var hr = hiveEl.getBoundingClientRect(), cr = a.getBoundingClientRect();
    var x = cr.left + cr.width / 2 - hr.left, y = cr.top - hr.top;
    tip.style.left = Math.max(tip.offsetWidth / 2, Math.min(hr.width - tip.offsetWidth / 2, x)) + "px";
    tip.style.top = y + "px";
  }
  function hideTip() { var tip = document.getElementById("hive-tip"); if (tip) tip.hidden = true; }
  function focusPhase(ph) {
    var hiveEl = document.getElementById("hive");
    if (!hiveEl) return;
    hiveEl.classList.toggle("focusing", !!ph);
    hiveEl.querySelectorAll(".hc").forEach(function (c) { c.classList.toggle("hl", !!ph && c.getAttribute("data-ph") === ph); });
  }
  document.addEventListener("pointerover", function (e) {
    var a = e.target.closest && e.target.closest(".hive .hc");
    if (a) showTip(a); else if (e.target.closest && !e.target.closest(".hive-tip")) hideTip();
    var card = e.target.closest && e.target.closest(".phase-card");
    focusPhase(card ? card.getAttribute("data-ph") : null);
  });
  document.addEventListener("focusin", function (e) {
    var a = e.target.closest && e.target.closest(".hive .hc");
    if (a) showTip(a); else hideTip();
  });

  render(false);
  if (state.page === "roadmap") bindRoadmap();
  window.addEventListener("hashchange", function () { if (state.page === "roadmap") bindRoadmap(); });
})();
