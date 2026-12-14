/*!
 * aliaescortservices — home page: scroll-driven "how it works" step map.
 */
(function () {
  "use strict";

  /* ---------- Step map: line fills with scroll, icons animate as it reaches them ---------- */
  var wrap = document.querySelector("[data-steps]");
  if (wrap) {
    var line = wrap.querySelector(".steps__line");
    var steps = Array.prototype.slice.call(wrap.querySelectorAll(".step"));
    var nodes = steps.map(function (s) { return s.querySelector(".step__node"); });
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var stops = [];
    var horizontal = false;
    var ticking = false;

    function center(el) {
      var w = wrap.getBoundingClientRect();
      var r = el.getBoundingClientRect();
      return { x: r.left - w.left + r.width / 2, y: r.top - w.top + r.height * 0.75 }; // 25% up from the bottom of each scene
    }

    // Lay the track from the first node's centre to the last one's.
    function layout() {
      var a = center(nodes[0]);
      var b = center(nodes[nodes.length - 1]);
      horizontal = Math.abs(b.x - a.x) > Math.abs(b.y - a.y);
      wrap.classList.toggle("is-horizontal", horizontal);
      if (horizontal) {
        line.style.cssText = "left:" + a.x + "px;top:" + (a.y - 1) + "px;width:" + (b.x - a.x) + "px;height:2px";
      } else {
        line.style.cssText = "left:" + (a.x - 1) + "px;top:" + a.y + "px;width:2px;height:" + (b.y - a.y) + "px";
      }
      var len = horizontal ? b.x - a.x : b.y - a.y;
      stops = nodes.map(function (n) {
        var c = center(n);
        return len ? ((horizontal ? c.x - a.x : c.y - a.y) / len) : 0;
      });
      update();
    }

    function update() {
      ticking = false;
      var rect = line.getBoundingClientRect();
      var vh = window.innerHeight;
      var progress;
      if (reduced) progress = 1;
      else if (horizontal) {
        // Fill across while the row travels from 85% to 40% of the viewport height.
        progress = (vh * 0.85 - rect.top) / (vh * 0.45);
      } else {
        // Fill down to a "reading point" at 70% of the viewport height.
        progress = (vh * 0.7 - rect.top) / Math.max(rect.height, 1);
      }
      progress = Math.max(0, Math.min(1, progress));
      wrap.style.setProperty("--progress", progress.toFixed(4));
      steps.forEach(function (step, i) {
        if (progress >= stops[i] - 0.02 && progress > 0) step.classList.add("is-active");
      });
    }

    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    window.addEventListener("load", layout);
    layout();
  }

})();
