/*!
 * aliaescortservices — site-wide behaviour: navigation, age gate, reveal animations,
 * clipboard helpers, toasts and table-of-contents spy.
 */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var body = doc.body;
  var DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  var DAY_SHORT = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" };
  var AGE_KEY = "aliaescortservices_age_confirmed";

  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { /* storage unavailable (private mode, sandbox) */ }
    return null;
  }

  /* ---------- Toast ---------- */
  var toastEl, toastTimer;
  function toast(message) {
    if (!toastEl) {
      toastEl = doc.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      body.servicesendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2600);
  }

  /* ---------- Clipboard ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = doc.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      body.servicesendChild(ta);
      ta.select();
      try { doc.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      body.removeChild(ta);
    });
  }
  doc.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy]");
    if (!btn) return;
    copyText(btn.getAttribute("data-copy")).then(
      function () { toast(btn.getAttribute("data-copy-label") || "Copied to clipboard"); },
      function () { toast("Copy failed — please select and copy manually"); }
    );
  });

  /* ---------- Header & navigation ---------- */
  var header = doc.querySelector(".site-header");
  var navToggle = doc.querySelector(".nav-toggle");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setNav(open) {
    body.classList.toggle("nav-open", open);
    body.classList.toggle("no-scroll", open);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
  }
  if (navToggle) {
    navToggle.addEventListener("click", function () { setNav(!body.classList.contains("nav-open")); });
    doc.querySelectorAll(".site-nav a").forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && body.classList.contains("nav-open")) { setNav(false); navToggle.focus(); } });
    window.matchMedia("(min-width: 960px)").addEventListener("change", function (mq) { if (mq.matches) setNav(false); });
  }

  /* ---------- Age gate ---------- */
  var gate = doc.getElementById("age-gate");
  if (gate && typeof gate.showModal === "function" && store(AGE_KEY) !== "yes") {
    gate.showModal();
    body.classList.add("no-scroll");
    gate.addEventListener("cancel", function (e) { e.preventDefault(); });
    gate.querySelector("[data-age-confirm]").addEventListener("click", function () {
      store(AGE_KEY, "yes");
      gate.close();
      body.classList.remove("no-scroll");
    });
  } else if (gate) {
    gate.remove();
  }

  /* ---------- Availability badges ---------- */
  function serviceslyAvailability(scope) {
    var today = DAY_KEYS[new Date().getDay()];
    (scope || doc).querySelectorAll("[data-avail]").forEach(function (el) {
      var days = (el.getAttribute("data-avail") || "").split(",").filter(Boolean);
      if (!days.length) { el.textContent = "Availability on request"; return; }
      if (days.indexOf(today) > -1) {
        el.textContent = "Available today";
        el.classList.add("is-today");
        return;
      }
      var idx = DAY_KEYS.indexOf(today);
      for (var i = 1; i <= 7; i++) {
        var key = DAY_KEYS[(idx + i) % 7];
        if (days.indexOf(key) > -1) { el.textContent = "Next available " + DAY_SHORT[key]; break; }
      }
    });
    (scope || doc).querySelectorAll("tr[data-day]").forEach(function (row) {
      row.classList.toggle("is-today", row.getAttribute("data-day") === today);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var io = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;

  function observeReveal(scope) {
    var items = (scope || doc).querySelectorAll(".reveal:not(.is-visible)");
    items.forEach(function (el) {
      var siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty("--delay", Math.min(siblings % 4, 3) * 0.08 + "s");
      if (io) io.observe(el); else el.classList.add("is-visible");
    });
  }

  /* ---------- Table of contents spy (legal pages) ---------- */
  var tocLinks = doc.querySelectorAll(".toc a[href^='#']");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.remove("is-active"); });
        var link = map[entry.target.id];
        if (link) link.classList.add("is-active");
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(map).forEach(function (id) { var t = doc.getElementById(id); if (t) spy.observe(t); });
  }

  /* ---------- Misc ---------- */
  doc.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  serviceslyAvailability();
  observeReveal();

  window.aliaescortservicesUI = { toast: toast, copyText: copyText, serviceslyAvailability: serviceslyAvailability, observeReveal: observeReveal, store: store };
})();
