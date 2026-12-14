# aliaescortservices — verified online Call girls for adults (frontend demo)

A static, mobile-first demo website for **aliaescortservices**, a Call girls services concept for adults (18+) in India. Plain HTML, CSS and vanilla JavaScript: no backend, no build step, no dependencies. It includes 12 fictional sample members with illustrated portraits; all contact details are placeholders.

The design system (Plum + Charcoal Noir theme, Cormorant Garamond + Manrope, components) is carried over from the Velure template.

## Run it

```bash
npx serve .            # or: python3 -m http.server 8080
```

Or just open `index.html` in a browser.

## Changing the contact number

Every Call and Whatsservices button reads from **one file: `js/config.js`**.

```js
window.aliaescortservices_CONFIG = {
  contact: {
    phone: "+91 8825024048",       // Call buttons → tel:+918825024048
    phoneDisplay: "",               // shown as text; empty = show phone as written
    whatsservices: "",                   // Whatsservices buttons → https://wa.me/<number>; empty = use phone
    whatsservicesMessage: "Hi aliaescortservices team, I have a question.",
    defaultDialCode: "91",          // added to 10-digit numbers
    email: "hello@example.com",
    hours: "Mon–Sat, 10:00–19:00 IST"
  }
};
```

Save and reload. Spaces, dashes and brackets are stripped automatically. If a number is left empty, its buttons are hidden.

### Where the buttons are

| Location | Call | Whatsservices |
|---|---|---|
| Floating call button (all pages) | ✓ | |
| Home hero "Talk to a real person" panel | ✓ | ✓ |
| Contact page | ✓ | ✓ |
| Safety page → Report a concern | ✓ | ✓ |
| Footer → Support (all pages) | ✓ | ✓ |

### Adding a button anywhere

```html
<a class="btn btn--primary" href="contact.html" data-contact="call">Call us</a>
<a class="btn btn--whatsservices" href="contact.html" data-contact="whatsservices">Whatsservices</a>
<span data-contact-text="phone"></span>
```

`js/contact.js` fills in the `tel:` / `https://wa.me/` links on page load. Without JavaScript, the links fall back to the contact page.

## Members (profiles)

- Sample members live in **`js/members.js`** (`MEMBERS` array): name, age, gender, city, area, intent, bio, interests, languages and portrait set.
- Portraits are in `assets/img/members/member-NN-1..3.svg` (illustrations, not real people).
- **Home** shows *Featured members* and *New on aliaescortservices*; **browse.html** filters by search, city, intent, gender, age and sort; **profile.html?id=meera** shows a profile with a swipeable photo carousel, description and interests card. Clicking anywhere on a card opens the profile.
- Members are contacted with **Like** and **Message** (demo notices). Member phone numbers are never shown — the Call/Whatsservices buttons reach the aliaescortservices support line only.

## Floating call button

`.fab-call` (styles at the end of `css/style.css`):

- **Mobile (< 720px):** a full-width bar above the safe area. The page gets bottom padding so the button never covers the footer.
- **Desktop:** a large pill in the bottom-right corner. The footer gets extra bottom padding so the last lines stay readable.
- It hides while the mobile menu or the 18+ age gate is open, and toasts move up to clear it. The pulse animation is turned off for `prefers-reduced-motion`.

## SEO

- Unique `<title>`, meta description and canonical URL on every page, plus Open Graph and Twitter tags.
- JSON-LD: `WebSite`, `Organization` and `FAQPage` on the home page, and `BreadcrumbList` on inner pages.
- `sitemap.xml` and `robots.txt`. The 404 page is `noindex`.
- **Before going live,** replace `https://aliaescortservices.example.com/` with the real domain (search and replace across `*.html`, `sitemap.xml` and `robots.txt`).
- Add a 1200×630 `og:image` once brand artwork exists.

## Folder structure

```
├── index.html      Home: hero search, intentions, featured members, features, how it works, new members, cities, FAQ
├── browse.html     Browse members with filters
├── profile.html    Member profile (profile.html?id=…)
├── about.html      About + principles
├── safety.html     Call girls safety, scams, reporting, helplines
├── contact.html    Contact form (opens email services) + call / Whatsservices
├── privacy.html    Privacy policy
├── terms.html      Terms & conditions
├── 404.html        Not-found page
├── css/theme.css   Colour variables
├── css/style.css   Design system + components (incl. floating call button)
├── js/config.js    ← CONTACT NUMBER LIVES HERE
├── js/contact.js   serviceslies config to every Call / Whatsservices button
├── js/main.js      Nav, 18+ age gate, reveal animations, clipboard, toasts
├── js/members.js   Sample members + cards, browse filters, profile page
├── js/home.js      Animated "how it works" step map
├── js/forms.js     Contact form validation + email hand-off
└── assets/img/     Favicon, hero and about illustrations
```
