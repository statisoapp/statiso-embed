/**
 * Statiso Embed Helper — zero-dependency loader for <div data-statiso-slug="...">
 * Docs & live polls: https://statiso.io
 */
(function () {
  var ORIGIN = "https://statiso.io";
  function mount(el) {
    if (el.dataset.statisoMounted) return;
    var slug = el.getAttribute("data-statiso-slug");
    if (!slug) return;
    el.dataset.statisoMounted = "1";
    var height = el.getAttribute("data-statiso-height") || "480";
    var title = el.getAttribute("data-statiso-title") || "Statiso Poll";
    var iframe = document.createElement("iframe");
    iframe.src = ORIGIN + "/embed/" + encodeURIComponent(slug);
    iframe.width = "100%";
    iframe.height = height;
    iframe.frameBorder = "0";
    iframe.loading = "lazy";
    iframe.allow = "clipboard-write";
    iframe.title = title;
    iframe.style.border = "1px solid #e2e8f0";
    iframe.style.borderRadius = "12px";
    el.appendChild(iframe);

    var caption = document.createElement("p");
    caption.style.cssText = "margin:6px 0 0;font:12px/1.4 system-ui,-apple-system,sans-serif;color:#64748b;text-align:right";
    var link = document.createElement("a");
    link.href = ORIGIN + "/share/" + encodeURIComponent(slug);
    link.target = "_blank";
    link.rel = "noopener";
    link.style.cssText = "color:#e11d48;text-decoration:none;font-weight:600";
    link.textContent = title + " — Live statistics on Statiso";
    caption.appendChild(link);
    el.appendChild(caption);
  }

  function init() {
    var nodes = document.querySelectorAll("[data-statiso-slug]");
    for (var i = 0; i < nodes.length; i++) mount(nodes[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  window.StatisoEmbed = { init: init, mount: mount };
})();