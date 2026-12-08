/* AITop atmosphere — light editorial ambience, translated, decorative only. */
(function () {
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var T = function (k) { return typeof window.i18nT === "function" ? window.i18nT(k) : k; };
  var tidy = function (s) {
    return String(s).replace(/[<>&"]/g, function (c) {
      return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c];
    });
  };

  function ticker() {
    if (document.querySelector(".ai-topbar")) return;
    var header = document.querySelector(".site-header");
    if (!header) return;
    var items = [T("at.t1"), T("at.t2"), T("at.t3"), T("at.t4"), T("at.t5"), T("at.t6")];
    var row = items.map(function (s) { return '<span class="ai-topbar-item">' + tidy(s) + "</span>"; }).join("");
    var el = document.createElement("div");
    el.className = "ai-topbar";
    el.setAttribute("aria-label", tidy(T("at.notice")));
    el.innerHTML = '<span class="ai-topbar-tag">' + tidy(T("at.notice")) + "</span>" +
      '<div class="ai-topbar-view"><div class="ai-topbar-track">' + row + row + "</div></div>";
    header.insertAdjacentElement("afterend", el);
  }

  function progress() {
    if (document.querySelector(".ai-progress")) return;
    var bar = document.createElement("div");
    bar.className = "ai-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    var queued = false;
    var update = function () {
      queued = false;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, Math.max(0, window.scrollY / h * 100)) : 0) + "%";
    };
    window.addEventListener("scroll", function () {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function freshness() {
    if (document.querySelector(".ai-fresh")) return;
    var h = document.querySelector(".hero");
    if (!h) return;
    var el = document.createElement("div");
    el.className = "ai-fresh";
    el.innerHTML = "<i></i>" + tidy(T("at.fresh"));
    h.appendChild(el);
  }

  function cards() {
    if (reduced || !("IntersectionObserver" in window)) return;
    var hosts = document.querySelectorAll(".section, main, .container");
    var host = hosts.length ? hosts[0] : null;
    if (!host || host.querySelector(".ai-cards-in")) return;
    host.classList.add("ai-cards-in");
    var nodes = host.querySelectorAll("article, .verdict-card, .tool-card, .rank-card");
    if (!nodes.length) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    nodes.forEach(function (el) { io.observe(el); });
  }

  function reel() {
    if (document.querySelector(".ai-reel")) return;
    var footer = document.querySelector(".site-footer");
    if (!footer) return;
    var items = [T("at.r1"), T("at.r2"), T("at.r3"), T("at.r4"), T("at.r5"), T("at.r6")];
    var pills = items.map(function (s) { return '<span class="ai-reel-pill">' + tidy(s) + "</span>"; }).join("");
    var el = document.createElement("div");
    el.className = "ai-reel";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<div class="container"><div class="ai-reel-track">' + pills + pills + "</div></div>";
    footer.insertAdjacentElement("beforebegin", el);
  }

  function build() {
    try { ticker(); } catch (e) {}
    try { progress(); } catch (e) {}
    try { freshness(); } catch (e) {}
    try { cards(); } catch (e) {}
    try { reel(); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
  document.addEventListener("i18n:changed", function () {
    document.querySelectorAll(".ai-topbar, .ai-fresh, .ai-reel").forEach(function (el) { el.remove(); });
    ticker(); freshness(); reel();
  });
})();
