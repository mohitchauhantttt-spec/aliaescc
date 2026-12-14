/*!
 * aliaescortservices — client contact configuration.
 *
 * This is the ONLY place the business contact details live. Every Call and
 * Whatsservices button on the site (header, footer, contact page, floating call
 * button) reads from here via js/contact.js, so changing a number here updates
 * the whole website. No build step is needed.
 *
 *   phone           Number used for Call buttons (tel: links). Any format is
 *                   fine: spaces, dashes and brackets are stripped. A 10-digit
 *                   number gets defaultDialCode added automatically.
 *   phoneDisplay    How the number is shown as text. Leave empty to show `phone` as written.
 *   whatsservices        Number used for Whatsservices buttons (https://wa.me/NUMBER).
 *                   Leave empty to reuse `phone`.
 *   whatsservicesMessage Optional message pre-filled in Whatsservices.
 *   defaultDialCode Country code added to 10-digit numbers (no "+").
 */
window.aliaescortservices_CONFIG = {
  brand: "aliaescortservices",
  contact: {
    phone: "+91 8825024048",
    phoneDisplay: "",
    whatsservices: "",
    whatsservicesMessage: "Hi aliaescortservices team, I have a question.",
    defaultDialCode: "91",
    email: "hello@example.com",
    hours: "Mon–Sat, 10:00–19:00 IST"
  }
};
