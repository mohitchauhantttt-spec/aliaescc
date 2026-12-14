/*!
 * aliaescortservices — accessible client-side form validation with an email hand-off.
 *
 * The site is fully static, so forms marked with data-mailto are validated in
 * the browser and then opened in the visitor's email client with every field
 * pre-filled. To use a form service instead (Formspree, Netlify Forms, etc.),
 * set the form's action/method and remove the data-mailto attribute.
 */
(function () {
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function fieldWrap(el) { return el.closest(".field, .check"); }

  function setError(el, message) {
    var wrap = fieldWrap(el);
    if (!wrap) return;
    wrap.classList.toggle("has-error", !!message);
    var out = wrap.querySelector(".field__error") || (wrap.parentElement && wrap.parentElement.querySelector("[data-error-for='" + el.name + "']"));
    if (out) out.textContent = message || "";
    el.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function check(el) {
    var label = el.getAttribute("data-label") || el.name;
    if (el.type === "checkbox") {
      return el.required && !el.checked ? (el.getAttribute("data-error") || "Please confirm to continue.") : "";
    }
    var value = el.value.trim();
    if (el.required && !value) return el.getAttribute("data-error") || label + " is required.";
    if (value && el.type === "email" && !EMAIL_RE.test(value)) return "Please enter a valid email address.";
    var min = +el.getAttribute("minlength");
    if (value && min && value.length < min) return label + " should be at least " + min + " characters.";
    return "";
  }

  function fields(form) {
    return Array.prototype.filter.call(form.elements, function (el) {
      return el.name && !el.disabled && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && el.type !== "submit";
    });
  }

  function bind(form) {
    form.setAttribute("novalidate", "");

    // Pre-select options from the URL, e.g. contact.html?topic=advertise
    var params = new URLSearchParams(window.location.search);
    form.querySelectorAll("[data-param]").forEach(function (el) {
      var v = params.get(el.getAttribute("data-param"));
      if (v && Array.prototype.some.call(el.options, function (o) { return o.value === v; })) el.value = v;
    });
    var success = document.getElementById(form.getAttribute("data-success"));

    fields(form).forEach(function (el) {
      var evt = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, function () { if (el.getAttribute("aria-invalid") === "true") setError(el, check(el)); });
      el.addEventListener("blur", function () { if (el.value && el.type !== "checkbox") setError(el, check(el)); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstInvalid = null;
      fields(form).forEach(function (el) {
        var msg = check(el);
        setError(el, msg);
        if (msg && !firstInvalid) firstInvalid = el;
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      var lines = [];
      var subject = form.getAttribute("data-subject") || "Website enquiry";
      fields(form).forEach(function (el) {
        if (el.type === "checkbox") { lines.push((el.getAttribute("data-label") || el.name) + ": " + (el.checked ? "Yes" : "No")); return; }
        var val = el.tagName === "SELECT" ? el.options[el.selectedIndex].text : el.value.trim();
        if (!val) return;
        if (el.hasAttribute("data-subject-field")) subject = val + " — " + subject;
        lines.push((el.getAttribute("data-label") || el.name) + ": " + val);
      });
      lines.push("", "Sent from: " + window.location.href);

      var href = "mailto:" + form.getAttribute("data-mailto") +
        "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));

      if (success) {
        form.hidden = true;
        success.hidden = false;
        var again = success.querySelector("[data-mailto-link]");
        if (again) again.href = href;
        var heading = success.querySelector("h2, h3");
        if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus(); }
      }
      window.location.href = href;
    });

    if (success) {
      var resetBtn = success.querySelector("[data-form-reset]");
      if (resetBtn) resetBtn.addEventListener("click", function () {
        form.reset();
        fields(form).forEach(function (el) { setError(el, ""); });
        success.hidden = true;
        form.hidden = false;
        var first = fields(form)[0];
        if (first) first.focus();
      });
    }
  }

  document.querySelectorAll("form[data-mailto]").forEach(bind);
})();
