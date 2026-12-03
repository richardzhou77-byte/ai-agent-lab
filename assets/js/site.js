(function () {
  "use strict";

  var SITE = window.SITE || null;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function text(selector, value) {
    if (!value) return;
    $$(selector).forEach(function (el) { el.textContent = value; });
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function renderMeta() {
    if (!SITE) return;
    text("[data-site-version]", "v" + SITE.version);
    text("[data-site-date]", SITE.releaseDate);
    text("[data-site-engine]", SITE.engine);
    text("[data-site-description]", SITE.description);
    text("[data-more-agents]", SITE.moreAgents);
  }

  function downloadById(id) {
    if (!SITE || !SITE.downloads) return null;
    for (var i = 0; i < SITE.downloads.length; i++) {
      if (SITE.downloads[i].id === id) return SITE.downloads[i];
    }
    return null;
  }

  function renderDownloads() {
    if (!SITE || !SITE.downloads || !SITE.downloads.length) return;
    var primary = SITE.downloads[0];

    $$("[data-download-link]").forEach(function (link) {
      var item = downloadById(link.getAttribute("data-download-id")) || primary;
      if (!item) return;
      link.setAttribute("href", item.file);
      link.setAttribute("download", "");
    });

    text("[data-download-label]", primary.label);
    text("[data-download-os]", primary.os);
    text("[data-download-note]", primary.note);
    text("[data-download-size]", primary.size);

    var sha = $("[data-download-sha]");
    if (sha && primary.sha256) sha.textContent = primary.sha256;
  }

  function renderRequirements() {
    if (!SITE || !SITE.requirements) return;
    var list = $("#reqList");
    if (!list) return;
    list.innerHTML = SITE.requirements.map(function (item) {
      return "<li>" + escapeHtml(item) + "</li>";
    }).join("");
  }

  function renderAgents() {
    if (!SITE || !SITE.agents) return;
    var grid = $("#agentGrid");
    if (!grid) return;
    grid.innerHTML = SITE.agents.map(function (agent) {
      return '<li class="agent">' +
        "<figure>" +
        '<img src="' + escapeHtml(agent.file) + '" width="480" height="480" loading="lazy" alt="智能体 ' + escapeHtml(agent.name) + ' 的立绘">' +
        "<figcaption><b>" + escapeHtml(agent.name) + "</b><span>" + escapeHtml(agent.note) + "</span></figcaption>" +
        "</figure></li>";
    }).join("");
  }

  function renderChangelog() {
    if (!SITE || !SITE.changelog) return;
    var root = $("#changelog");
    if (!root) return;
    root.innerHTML = SITE.changelog.map(function (entry) {
      var items = (entry.items || []).map(function (line) {
        return "<li>" + escapeHtml(line) + "</li>";
      }).join("");
      return '<article class="entry">' +
        '<div class="entry__head"><b>v' + escapeHtml(entry.version) + "</b>" +
        "<time>" + escapeHtml(entry.date) + "</time></div>" +
        "<ul>" + items + "</ul></article>";
    }).join("");
  }

  function renderFaq() {
    if (!SITE || !SITE.faq) return;
    var root = $("#faqList");
    if (!root) return;
    root.innerHTML = SITE.faq.map(function (item, index) {
      return "<details" + (index === 0 ? " open" : "") + ">" +
        "<summary>" + escapeHtml(item.q) + "</summary>" +
        '<div class="answer">' + escapeHtml(item.a) + "</div>" +
        "</details>";
    }).join("");
  }

  function bindCopyHash() {
    var btn = $("#shaCopy");
    var code = $("#shaText");
    if (!btn || !code) return;
    btn.addEventListener("click", function () {
      var value = code.textContent.trim();
      if (!value || value === "—") return;
      var done = function () {
        btn.textContent = "已复制";
        btn.classList.add("is-done");
        setTimeout(function () {
          btn.textContent = "复制";
          btn.classList.remove("is-done");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, function () {});
      } else {
        var range = document.createRange();
        range.selectNodeContents(code);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        try { document.execCommand("copy"); done(); } catch (e) {}
      }
    });
  }

  function bindPlay() {
    var holder = $("#player");
    var start = $("#playStart");
    if (!holder || !start) return;
    var path = (SITE && SITE.play && SITE.play.path) || "play/index.html";
    var loading = $("#playerLoading");
    var newWin = $("#playNewWindow");
    if (newWin) newWin.setAttribute("href", path);

    var launched = false;
    start.addEventListener("click", function () {
      if (launched) return;
      launched = true;
      var frame = document.createElement("iframe");
      frame.src = path;
      frame.title = "智能体研发 在线试玩";
      frame.setAttribute("allow", "fullscreen; clipboard-write");
      frame.setAttribute("allowfullscreen", "");
      if (loading) loading.hidden = false;
      frame.addEventListener("load", function () {
        if (loading) loading.hidden = true;
      });
      holder.appendChild(frame);
      var overlay = holder.querySelector(".player__overlay");
      if (overlay) overlay.remove();
      var poster = holder.querySelector(".player__poster");
      if (poster) poster.remove();
    });

    var full = $("#playFull");
    if (full) full.addEventListener("click", function () {
      if (holder.requestFullscreen) holder.requestFullscreen();
    });

    // 深链接：?play=1 直接进入试玩，方便把「点开即玩」的链接发出去。
    if (/[?&]play=1\b/.test(window.location.search)) start.click();
  }

  function bindTopbar() {
    var bar = $("#topbar");
    if (!bar) return;
    var onScroll = function () {
      bar.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function bindNav() {
    var toggle = $("#navToggle");
    var nav = $("#nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", nav).forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function bindReveal() {
    var targets = $$(".phase, .outcome, .agent, .card, .entry, .faq details, .section__head, .shots figure, .stat");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  function init() {
    renderMeta();
    renderDownloads();
    renderRequirements();
    renderAgents();
    renderChangelog();
    renderFaq();
    bindCopyHash();
    bindPlay();
    bindTopbar();
    bindNav();
    bindReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
