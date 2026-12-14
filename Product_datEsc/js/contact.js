/*!
 * aliaescortservices — wires every Call / Whatsservices button to the number in js/config.js.
 *
 * Mark-up hooks (use on any page, any element):
 *   <a data-contact="call">        → href="tel:+<number>"
 *   <a data-contact="whatsservices">    → href="https://wa.me/<number>?text=…", opens in a new tab
 *   <span data-contact-text="phone"> / "email" / "hours" → filled with the value
 *   <button data-contact-copy="phone"> → copies the number (uses main.js copy helper)
 *
 * Without JavaScript the links keep their fallback href (the contact page).
 */
(function () {
  "use strict";

  var cfg = (window.aliaescortservices_CONFIG && window.aliaescortservices_CONFIG.contact) || {};

  // Keep digits only; add the default country code to 10-digit local numbers.
  function normalise(number) {
    var digits = String(number || "").replace(/\D/g, "");
    if (digits.length === 11 && digits.charAt(0) === "0") digits = digits.slice(1);
    if (digits.length === 10 && cfg.defaultDialCode) digits = String(cfg.defaultDialCode) + digits;
    return digits;
  }

  var phone = normalise(cfg.phone);
  var whatsservices = normalise(cfg.whatsservices || cfg.phone);
  var display = cfg.phoneDisplay || cfg.phone || "";

  var hrefs = {
    call: phone ? "tel:+" + phone : "",
    whatsservices: whatsservices
      ? "https://wa.me/" + whatsservices + (cfg.whatsservicesMessage ? "?text=" + encodeURIComponent(cfg.whatsservicesMessage) : "")
      : ""
  };
  var texts = { phone: display, email: cfg.email || "", hours: cfg.hours || "" };

  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var type = el.getAttribute("data-contact");
    var href = hrefs[type];
    if (!href) { el.hidden = true; return; } // no number configured → hide the button
    el.setAttribute("href", href);
    if (type === "whatsservices") {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    }
  });

  document.querySelectorAll("[data-contact-text]").forEach(function (el) {
    var value = texts[el.getAttribute("data-contact-text")];
    if (!value) return;
    el.textContent = value;
    if (el.tagName === "A" && el.getAttribute("data-contact-text") === "email") el.href = "mailto:" + value;
  });

  document.querySelectorAll("[data-contact-copy]").forEach(function (el) {
    var value = el.getAttribute("data-contact-copy") === "phone" ? (phone ? "+" + phone : "") : texts[el.getAttribute("data-contact-copy")];
    if (value) el.setAttribute("data-copy", value); else el.hidden = true;
  });

  if (document.querySelector(".fab-call:not([hidden])")) document.body.classList.add("has-fab");
})();
