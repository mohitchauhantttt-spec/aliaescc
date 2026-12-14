/*!
 * aliaescortservices — sample members (fictional) and the card / browse / profile renderers.
 * All members are invented for the demo; portraits are illustrations.
 * To add a member, add an object to MEMBERS (with their own `phone` for the Call / Whatsservices buttons)
 * and their photos to assets/img/members/ — JPG, webp, PNG, WebP or SVG (see photoList below).
 */
(function () {
  "use strict";

  var MEMBERS = [
    { id: "meera", name: "Meera", phone: "+91 8825024048", age: 26, gender: "woman", city: "Bengaluru", area: "Indiranagar", intent: "serious", img: "member-01", photos: ["member-01-1.webp"], featured: true, joined: 3, active: "Active today",
      headline: "Product designer who sketches on every napkin.", bio: "I design servicess by day and hunt for the city's best filter coffee on weekends. Looking for someone curious, kind and up for spontaneous bookshop detours.", interests: ["Design", "Coffee", "Bookshops", "Weekend treks"], languages: ["English", "Kannada", "Hindi"], height: "5'5\"" },
    { id: "arnav", name: "Arnav", phone: "+91 8825024048", age: 29, gender: "woman", city: "Delhi", area: "Hauz Khas", intent: "serious", img: "member-02",photos: ["member-02-1.webp"], featured: true, joined: 9, active: "Active 2h ago",
      headline: "Software engineer, amateur chef, terrible at Pictionary.", bio: "I'll cook you the best rajma chawal in South Delhi and lose gracefully at board games. Ready for something real with someone who loves long walks and longer conversations.", interests: ["Cooking", "Cricket", "Startups", "Road trips"], languages: ["English", "Hindi"], height: "5'11\"" },
    { id: "sana", name: "Sana", phone: "+91 8825024048", age: 27, gender: "woman", city: "Mumbai", area: "Bandra West", intent: "friends", img: "member-03", photos: ["member-03-1.webp"], featured: true, joined: 1, active: "Active today",
      headline: "Marketing by day, stand-up open mics by night.", bio: "If you can laugh at my jokes (or politely pretend), we'll get along. Friendship first, and let's see where the sea-face walks take us.", interests: ["Comedy", "Theatre", "Street food", "Dogs"], languages: ["English", "Hindi", "Marathi"], height: "5'4\"" },
    { id: "ishaan", name: "Ishaan", phone: "+91 8825024048", age: 31, gender: "woman", city: "Hyderabad", area: "Banjara Hills", intent: "serious", img: "member-04", photos: ["member-04-1.webp"], featured: true, joined: 12, active: "Active yesterday",
      headline: "Doctor who still gets excited about biryani.", bio: "Long shifts, short commutes, big servicesetite for good food and better company. Looking for a partner who values honesty and a shared Sunday brunch.", interests: ["Fitness", "Biryani", "Podcasts", "Travel"], languages: ["English", "Telugu", "Hindi"], height: "6'0\"" },
    { id: "pooja", name: "Pooja", phone: "+91 8825024048", age: 29, gender: "woman", city: "Pune", area: "Koregaon Park", intent: "open", img: "member-05", photos: ["member-05-1.webp"], featured: false, joined: 2, active: "Active today",
      headline: "Teacher, trekker and a big believer in Sunday mornings.", bio: "Sahyadri trails, fresh bakes and a playlist for every mood. Open to seeing where things go with someone easygoing and outdoorsy.", interests: ["Trekking", "Yoga", "Baking", "Music"], languages: ["English", "Marathi", "Hindi"], height: "5'3\"" },
    { id: "nikhil", name: "Nikhil", phone: "+91 8825024048", age: 28, gender: "woman", city: "Pune", area: "Baner", intent: "casual", img: "member-06", photos: ["member-06-1.webp"], featured: false, joined: 4, active: "Active today",
      headline: "Guitarist in a weekend band, analyst on weekdays.", bio: "Come to a gig, stay for the chai after. Keeping it light and fun — let's start with a coffee and a playlist swap.", interests: ["Music", "Gigs", "Football", "Gaming"], languages: ["English", "Hindi"], height: "5'10\"" },
    { id: "lavanya", name: "Lavanya", phone: "+91 8825024048", age: 30, gender: "woman", city: "Jaipur", area: "C-Scheme", intent: "serious", img: "member-07", photos: ["member-07-1.webp"], featured: true, joined: 6, active: "Active 5h ago",
      headline: "Architect obsessed with old havelis and new ideas.", bio: "Heritage walks, rooftop sunsets and very strong opinions about doorways. Looking for a thoughtful partner to build something lasting with.", interests: ["Architecture", "Heritage walks", "Photography", "Chai"], languages: ["English", "Hindi"], height: "5'6\"" },
    { id: "zara", name: "Zara", phone: "+91 8825024048", age: 26, gender: "woman", city: "Goa", area: "Panaji", intent: "casual", img: "member-08", photos: ["member-08-1.webp"], featured: false, joined: 5, active: "Active today",
      headline: "Marine biologist with a soft spot for sunsets.", bio: "Usually found near the water or a seafood shack. Let's keep it relaxed — a beach walk and good conversation is a perfect first date.", interests: ["Diving", "Beaches", "Cooking", "Reggae"], languages: ["English", "Konkani"], height: "5'5\"" },
    { id: "neelam", name: "Neelam", phone: "+91 8825024048", age: 33, gender: "woman", city: "Kolkata", area: "Ballygunge", intent: "serious", img: "member-09", photos: ["member-09-1.webp"], featured: false, joined: 8, active: "Active yesterday",
      headline: "Journalist, film buff and Durga Puja devotee.", bio: "I ask a lot of questions — it's a job hazard. Looking for someone who reads, laughs easily and wants a real partnership.", interests: ["Writing", "Films", "Food", "Travel"], languages: ["English", "Bengali", "Hindi"], height: "5'4\"" },
    { id: "ritika", name: "Ritika", phone: "+91 8825024048", age: 25, gender: "woman", city: "Bhopal", area: "Arera Colony", intent: "friends", img: "member-10", photos: ["member-10-1.webp"], featured: false, joined: 1, active: "Active today",
      headline: "MBA student who plans everything except weekends.", bio: "Lakeside walks, badminton and too many K-dramas. New in town and hservicesy to start as friends.", interests: ["Lakes", "Badminton", "K-dramas", "Coffee"], languages: ["English", "Hindi"], height: "5'2\"" },
    { id: "aisha", name: "Aisha", phone: "+91 8825024048", age: 32, gender: "woman", city: "Bengaluru", area: "Koramangala", intent: "serious", img: "member-11", photos: ["member-11-1.webp"], featured: false, joined: 7, active: "Active 3h ago",
      headline: "Data scientist and proud plant parent.", bio: "Forty plants, one cat, endless curiosity. Looking for someone who's kind, a little nerdy and ready to settle into something meaningful.", interests: ["Plants", "Running", "Board games", "Jazz"], languages: ["English", "Urdu", "Hindi"], height: "5'7\"" },
    { id: "shreya", name: "Shreya", phone: "+91 8825024048", age: 28, gender: "woman", city: "Delhi", area: "Saket", intent: "open", img: "member-12", photos: ["member-12-1.webp"], featured: false, joined: 2, active: "Active today",
      headline: "Fashion stylist with a dance-floor habit.", bio: "Gallery openings, brunches and salsa on Fridays. Open-minded and looking for someone with good energy and better playlists.", interests: ["Fashion", "Art", "Brunch", "Dance"], languages: ["English", "Hindi", "Punjabi"], height: "5'6\"" },
    { id: "kabir", name: "Kabir", phone: "+91 8825024048", age: 30, gender: "woman", city: "Bhopal", area: "MP Nagar", intent: "serious", img: "member-13", photos: ["member-13-1.webp"], featured: true, joined: 4, active: "Active today",
      headline: "Civil engineer who knows every chai stall around the Upper Lake.", bio: "I build bridges for a living and still get excited by a good sunset at Van Vihar. Looking for a kind, grounded partner who likes long drives and longer talks.", interests: ["Road trips", "Chai", "Cricket", "Old Bhopal"], languages: ["Hindi", "English", "Urdu"], height: "5'11\"" },
    { id: "ananya", name: "Ananya", phone: "+91 8825024048", age: 27, gender: "woman", city: "Bhopal", area: "Shahpura", intent: "open", img: "member-14", photos: ["member-14-1.webp"], featured: true, joined: 2, active: "Active today",
      headline: "Kathak dancer and weekend potter.", bio: "Mornings at the studio, evenings by the lake. I'm warm, a little dramatic and always up for poha at 8am. Open to seeing where things go.", interests: ["Kathak", "Pottery", "Lakes", "Poetry"], languages: ["Hindi", "English"], height: "5'4\"" },
    { id: "rohan", name: "Rohan", phone: "+91 8825024048", age: 32, gender: "woman", city: "Mumbai", area: "Powai", intent: "serious", img: "member-15", photos: ["member-15-1.webp"], featured: true, joined: 10, active: "Active 1h ago",
      headline: "Investment analyst who'd rather be sailing.", bio: "Spreadsheets on weekdays, Powai lake and the odd sailing trip on weekends. Ready for something real with someone ambitious and kind.", interests: ["Sailing", "Finance", "Jazz", "Running"], languages: ["English", "Hindi", "Marathi"], height: "6'0\"" },
    { id: "tanvi", name: "Tanvi", phone: "+91 8825024048", age: 24, gender: "woman", city: "Pune", area: "Viman Nagar", intent: "casual", img: "member-16", photos: ["member-16-1.webp"], featured: false, joined: 1, active: "Active today",
      headline: "UX researcher who asks 'why' a lot.", bio: "I study how people use servicess and then overthink my own texts. Let's keep it easy \u2014 coffee, a good chat and maybe a gig.", interests: ["Design", "Gigs", "Coffee", "Cats"], languages: ["English", "Marathi", "Hindi"], height: "5'3\"" },
    { id: "vikram", name: "Vikram", phone: "+91 8825024048", age: 34, gender: "woman", city: "Jaipur", area: "Malviya Nagar", intent: "serious", img: "member-17", photos: ["member-17-1.webp"], featured: false, joined: 11, active: "Active yesterday",
      headline: "Hotelier with a weakness for dal baati.", bio: "I run a small heritage hotel and love showing people the real Jaipur. Looking for a life partner who values family, travel and laughter.", interests: ["Hospitality", "Travel", "Polo", "Food"], languages: ["Hindi", "English", "Rajasthani"], height: "5'10\"" },
    { id: "diya", name: "Diya", phone: "+91 8825024048", age: 28, gender: "woman", city: "Kolkata", area: "Salt Lake", intent: "serious", img: "member-18", photos: ["member-18-1.webp"], featured: false, joined: 5, active: "Active today",
      headline: "Illustrator who sings Rabindra Sangeet off-key.", bio: "Sketchbook in one hand, phuchka in the other. I'm looking for someone gentle and curious to share slow Sundays with.", interests: ["Illustration", "Music", "Phuchka", "Books"], languages: ["Bengali", "English", "Hindi"], height: "5'2\"" },
    { id: "aditya", name: "Aditya", phone: "+91 8825024048", age: 27, gender: "woman", city: "Bengaluru", area: "HSR Layout", intent: "casual", img: "member-19", photos: ["member-19-1.webp"], featured: false, joined: 3, active: "Active today",
      headline: "Startup founder who cycles to every meeting.", bio: "Building a climate startup and clocking 100 km rides on Sundays. Up for brunches, rides and seeing what clicks.", interests: ["Cycling", "Startups", "Brunch", "Climbing"], languages: ["English", "Hindi", "Kannada"], height: "5'9\"" },
    { id: "kavya", name: "Kavya", phone: "+91 8825024048", age: 26, gender: "woman", city: "Hyderabad", area: "Gachibowli", intent: "friends", img: "member-20", photos: ["member-20-1.webp"], featured: false, joined: 2, active: "Active 4h ago",
      headline: "QA engineer and fierce badminton player.", bio: "I find bugs for a living and the best haleem in the city for fun. New-ish to Hyderabad \u2014 friendship first, please.", interests: ["Badminton", "Food walks", "Anime", "Coding"], languages: ["Telugu", "English", "Hindi"], height: "5'5\"" },
    { id: "farhan", name: "Farhan", phone: "+91 8825024048", age: 29, gender: "woman", city: "Bhopal", area: "Arera Colony", intent: "open", img: "member-21", photos: ["member-21-1.webp"], featured: false, joined: 6, active: "Active today",
      headline: "Photographer chasing the light in old Bhopal.", bio: "You'll find me in Chowk Bazaar at golden hour with a camera. Open-minded and easy to talk to \u2014 let's grab chai and see.", interests: ["Photography", "Heritage walks", "Films", "Biryani"], languages: ["Hindi", "Urdu", "English"], height: "5'10\"" },
    { id: "nandini", name: "Nandini", phone: "+91 8825024048", age: 31, gender: "woman", city: "Delhi", area: "Vasant Kunj", intent: "serious", img: "member-22", photos: ["member-22-1.webp"], featured: false, joined: 7, active: "Active today",
      headline: "Lawyer who argues less at home, promise.", bio: "Courtrooms by day, Sunder Nursery picnics on weekends. Looking for a partner who's honest, witty and ready to commit.", interests: ["Law", "Picnics", "Theatre", "Gardening"], languages: ["English", "Hindi", "Punjabi"], height: "5'6\"" },
    { id: "siddharth", name: "Siddharth", phone: "+91 8825024048", age: 26, gender: "woman", city: "Goa", area: "Assagao", intent: "casual", img: "member-23", photos: ["member-23-1.webp"], featured: false, joined: 1, active: "Active today",
      headline: "Surf instructor who also makes great cold brew.", bio: "Mornings on the waves, afternoons at my little caf\u00e9. Keeping it relaxed \u2014 sunset swims and good music.", interests: ["Surfing", "Coffee", "Music", "Beaches"], languages: ["English", "Konkani", "Hindi"], height: "5'11\"" },
    { id: "priya", name: "Priya", phone: "+91 8825024048", age: 29, gender: "woman", city: "Bhopal", area: "Kolar Road", intent: "serious", img: "member-24", photos: ["member-24-1.webp"], featured: false, joined: 3, active: "Active today",
      headline: "Chartered accountant with a secret love for karaoke.", bio: "Numbers keep me busy, but karaoke nights keep me hservicesy. Family-oriented and looking for a caring, settled partner.", interests: ["Karaoke", "Cooking", "Yoga", "Travel"], languages: ["Hindi", "English"], height: "5'4\"" },
    { id: "arjun", name: "Arjun", phone: "+91 8825024048", age: 33, gender: "woman", city: "Hyderabad", area: "Jubilee Hills", intent: "serious", img: "member-25", photos: ["member-25-1.webp"], featured: false, joined: 9, active: "Active 2h ago",
      headline: "Film editor who cuts trailers for a living.", bio: "I see life in scenes and cuts. Looking for my co-star \u2014 someone warm who loves stories, food and long drives.", interests: ["Films", "Editing", "Road trips", "Biryani"], languages: ["Telugu", "English", "Hindi"], height: "6'1\"" },
    { id: "mahima", name: "Mahima", phone: "+91 8825024048", age: 25, gender: "woman", city: "Jaipur", area: "Vaishali Nagar", intent: "friends", img: "member-26", photos: ["member-26-1.webp"], featured: false, joined: 4, active: "Active today",
      headline: "Block-print designer who lives in colour.", bio: "I make textiles with my hands and playlists with my heart. Hservicesy to start as friends and see where it goes.", interests: ["Textiles", "Art", "Music", "Markets"], languages: ["Hindi", "English"], height: "5'3\"" },
    { id: "karan", name: "Karan", phone: "+91 8825024048", age: 28, gender: "woman", city: "Delhi", area: "Rajouri Garden", intent: "casual", img: "member-27", photos: ["member-27-1.webp"], featured: false, joined: 5, active: "Active today",
      headline: "Fitness coach who still won't skip dessert.", bio: "Early gym sessions and late-night momos. Fun, energetic and keeping it light for now.", interests: ["Fitness", "Momos", "Football", "Travel"], languages: ["Hindi", "Punjabi", "English"], height: "5'11\"" },
    { id: "ira", name: "Ira", phone: "+91 8825024048", age: 30, gender: "woman", city: "Mumbai", area: "Andheri West", intent: "open", img: "member-28", photos: ["member-28-1.webp"], featured: false, joined: 6, active: "Active 3h ago",
      headline: "TV writer, sea-face walker, chai snob.", bio: "I write love stories for TV and I'm ready for one of my own. Open to anything genuine.", interests: ["Writing", "Theatre", "Chai", "Sea-face walks"], languages: ["English", "Hindi", "Gujarati"], height: "5'5\"" },
    { id: "dev", name: "Dev", phone: "+91 8825024048", age: 31, gender: "woman", city: "Kolkata", area: "New Town", intent: "open", img: "member-29", photos: ["member-29-1.webp"], featured: false, joined: 8, active: "Active yesterday",
      headline: "Economics professor who loves adda.", bio: "Long conversations over cha and fish fry are my love language. Open to seeing where things go with a curious mind.", interests: ["Books", "Football", "Adda", "Travel"], languages: ["Bengali", "English", "Hindi"], height: "5'9\"" },
    { id: "sneha", name: "Sneha", phone: "+91 8825024048", age: 27, gender: "woman", city: "Bengaluru", area: "Whitefield", intent: "serious", img: "member-30", photos: ["member-30-1.webp"], featured: false, joined: 8, active: "Active today",
      headline: "HR manager and weekend vegan baker.", bio: "I bake for my whole team and I'm looking for someone to bake for at home. Kind, steady and ready for something real.", interests: ["Baking", "Plants", "Hiking", "Podcasts"], languages: ["English", "Kannada", "Tamil"], height: "5'4\"" },
    { id: "yash", name: "Yash", phone: "+91 8825024048", age: 25, gender: "woman", city: "Pune", area: "Kothrud", intent: "friends", img: "member-31", photos: ["member-31-1.webp"], featured: false, joined: 2, active: "Active today",
      headline: "MBA student and self-declared misal expert.", bio: "Ask me for food recommendations in Pune \u2014 I have a spreadsheet. Friendship first, and let's see.", interests: ["Food", "Cricket", "Startups", "Treks"], languages: ["Marathi", "Hindi", "English"], height: "5'8\"" },
    { id: "riya", name: "Riya", phone: "+91 8825024048", age: 29, gender: "woman", city: "Goa", area: "Margao", intent: "serious", img: "member-32", photos: ["member-32-1.webp"], featured: false, joined: 9, active: "Active 5h ago",
      headline: "Hotel manager who knows every hidden beach.", bio: "I host travellers all year and I'm ready to find my own person to explore with. Looking for something lasting.", interests: ["Beaches", "Hospitality", "Dance", "Seafood"], languages: ["English", "Konkani", "Hindi"], height: "5'6\"" }
  ];

  var INTENTS = { serious: "Serious relationship", casual: "Something casual", friends: "Friendship first", open: "Open to see" };
  var PIN = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
  var TICK = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>';
  var HEART = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21-1.4-1.3C5.4 15 2 11.9 2 8.1 2 5 4.4 2.6 7.5 2.6c1.7 0 3.4.8 4.5 2.1 1.1-1.3 2.8-2.1 4.5-2.1C19.6 2.6 22 5 22 8.1c0 3.8-3.4 6.9-8.6 11.6Z"/></svg>';

  var PHONE = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z"/></svg>';
  var WA = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.5.4.1.1.1.7-.1 1.3Z"/></svg>';

  // Each member's own number (phone column above) → tel: and wa.me links.
  function digits(m) {
    var d = String(m.phone || "").replace(/\D/g, "");
    if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
    if (d.length === 10) d = "91" + d;
    return d;
  }
  function telHref(m) { return "tel:+" + digits(m); }
  function waHref(m) { return "https://wa.me/" + digits(m) + "?text=" + encodeURIComponent("Hi " + m.name + ", I saw your profile on aliaescortservices!"); }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  // Photos: either list them in `photos` (any of .jpg / .webp / .png / .webp / .svg, any number, mixed is fine),
  // or keep the numbered set `img` + "-1/-2/-3" with an optional `ext` ("jpg", "webp", "png"…; default "svg").
  // A bare file name is looked up in assets/img/members/; a path with "/" or a full URL is used as written.
  function photoList(m) {
    if (m.photos && m.photos.length) {
      return m.photos.map(function (f) { return /[\/:]/.test(f) ? f : "assets/img/members/" + f; });
    }
    var ext = String(m.ext || "svg").replace(/^\./, "");
    return [1, 2, 3].map(function (n) { return "assets/img/members/" + m.img + "-" + n + "." + ext; });
  }
  function img(m, n) { var l = photoList(m); return l[Math.min((n || 1), l.length) - 1]; }
  function isReal(m) { return !!(m.photos && m.photos.length) || (m.ext && m.ext !== "svg"); }
  function altFor(m) { return (isReal(m) ? "Photo of " : "Illustrated portrait of ") + esc(m.name); }
  function link(m) { return "profile.html?id=" + m.id; }

  function card(m) {
    return '<article class="card reveal"><div class="card__media"><img src="' + img(m) + '" alt="' + altFor(m) + '" width="600" height="800" loading="lazy" decoding="async">' +
      '<div class="card__badges"><span class="badge badge--verified" title="Selfie-verified member">' + TICK + 'Verified</span>' + (m.joined <= 3 ? '<span class="badge badge--new">New</span>' : "") + "</div>" +
      '<span class="card__status is-today">' + esc(m.active) + "</span></div>" +
      '<div class="card__body"><h3 class="card__name"><a href="' + link(m) + '">' + esc(m.name) + '</a><span class="card__age">' + m.age + "</span></h3>" +
      '<p class="card__meta">' + PIN + esc(m.area) + " · " + esc(m.city) + "</p>" +
      '<p class="card__headline">' + esc(m.headline) + "</p>" +
      '<ul class="chip-list" style="margin-bottom:12px"><li class="chip chip--sm">' + INTENTS[m.intent] + "</li></ul>" +
      '<div class="card__actions"><a class="btn btn--sm btn--primary card__btn" href="' + telHref(m) + '" aria-label="Call ' + esc(m.name) + '">' + PHONE + "Call</a>" +
      '<a class="btn btn--sm btn--whatsservices card__btn" href="' + waHref(m) + '" target="_blank" rel="noopener" aria-label="Whatsservices ' + esc(m.name) + '">' + WA + "Whatsservices</a></div></div></article>";
  }

  function ui() { return window.aliaescortservicesUI || { toast: function () {}, observeReveal: function () {} }; }
  function paint(el, list) { el.innerHTML = list.map(card).join(""); ui().observeReveal(el); }

  /* ---------- Home sections ---------- */
  var featuredList = MEMBERS.filter(function (m) { return m.featured; }).slice(0, 8);
  var rest = MEMBERS.filter(function (m) { return featuredList.indexOf(m) === -1; }).sort(function (a, b) { return a.joined - b.joined; });
  var featured = document.getElementById("featured-members");
  if (featured) paint(featured, featuredList);
  var recent = document.getElementById("recent-members");
  if (recent) paint(recent, rest.slice(0, 8));
  var popular = document.getElementById("popular-members");
  if (popular) paint(popular, rest.slice(8, 24));

  /* ---------- City landing pages ---------- */
  var cityHolder = document.getElementById("city-members");
  if (cityHolder) {
    var cityName = (cityHolder.getAttribute("data-city") || "").toLowerCase();
    paint(cityHolder, MEMBERS.filter(function (m) { return m.city.toLowerCase() === cityName; })
      .sort(function (a, b) { return (b.featured - a.featured) || (a.joined - b.joined); }));
  }

  /* ---------- Browse page ---------- */
  var results = document.getElementById("results");
  var form = document.getElementById("filter-form");
  if (results && form) {
    var params = new URLSearchParams(location.search);
    ["city", "intent", "gender", "minAge", "maxAge", "sort"].forEach(function (k) {
      var el = form.elements[k] || document.getElementById(k);
      if (el && params.get(k)) el.value = params.get(k);
    });
    if (params.get("verified")) form.elements.verified.checked = true;

    var count = document.getElementById("results-count");
    var empty = document.getElementById("empty-state");
    var sortEl = document.getElementById("sort");

    var servicesly = function () {
      var f = form.elements, q = (f.q.value || "").trim().toLowerCase();
      var list = MEMBERS.filter(function (m) {
        if (f.city.value && m.city.toLowerCase() !== f.city.value) return false;
        if (f.intent.value && m.intent !== f.intent.value) return false;
        if (f.gender.value && m.gender !== f.gender.value) return false;
        if (f.minAge.value && m.age < +f.minAge.value) return false;
        if (f.maxAge.value && m.age > +f.maxAge.value) return false;
        if (q && (m.name + " " + m.city + " " + m.area + " " + m.interests.join(" ")).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      var s = sortEl.value;
      list.sort(s === "newest" ? function (a, b) { return a.joined - b.joined; }
        : s === "age-asc" ? function (a, b) { return a.age - b.age; }
        : s === "age-desc" ? function (a, b) { return b.age - a.age; }
        : function (a, b) { return (b.featured - a.featured) || (a.joined - b.joined); });
      paint(results, list);
      count.textContent = list.length + (list.length === 1 ? " member" : " members");
      empty.hidden = list.length > 0;
    };
    form.addEventListener("submit", function (e) { e.preventDefault(); servicesly(); setDrawer(false); });
    form.addEventListener("change", servicesly);
    form.elements.q.addEventListener("input", servicesly);
    form.addEventListener("reset", function () { setTimeout(servicesly, 0); });
    sortEl.addEventListener("change", servicesly);
    document.getElementById("empty-reset").addEventListener("click", function () { form.reset(); });

    var panel = document.getElementById("filters");
    var scrim = document.querySelector(".scrim");
    var toggle = document.querySelector(".filters-toggle");
    var setDrawer = function (open) {
      panel.classList.toggle("is-open", open);
      scrim.classList.toggle("is-visible", open);
      document.body.classList.toggle("no-scroll", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", function () { setDrawer(true); });
    panel.querySelector(".filters__close").addEventListener("click", function () { setDrawer(false); });
    scrim.addEventListener("click", function () { setDrawer(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("is-open")) setDrawer(false); });
    servicesly();
  }

  /* ---------- Profile page ---------- */
  var holder = document.getElementById("profile");
  if (holder) {
    var id = new URLSearchParams(location.search).get("id") || location.hash.slice(1);
    var m = MEMBERS.filter(function (x) { return x.id === id; })[0] || MEMBERS[0];
    document.title = m.name + ", " + m.age + " · " + m.city + " | aliaescortservices";
    var crumb = document.getElementById("crumb-name");
    if (crumb) crumb.textContent = m.name;
    holder.innerHTML =
      '<div class="carousel" aria-roledescription="carousel" aria-label="Photos of ' + esc(m.name) + '">' +
        '<div class="carousel__track" tabindex="0">' + photoList(m).map(function (src, i, all) {
          var n = i + 1;
          return '<figure class="carousel__slide" aria-label="Photo ' + n + ' of ' + all.length + '"><img src="' + src + '" alt="' + altFor(m) + ', photo ' + n + '" width="600" height="800"' + (n > 1 ? ' loading="lazy"' : "") + "></figure>";
        }).join("") + "</div>" +
        '<button class="carousel__nav carousel__nav--prev" type="button" aria-label="Previous photo"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z"/></svg></button>' +
        '<button class="carousel__nav carousel__nav--next" type="button" aria-label="Next photo"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8.6 16.6 10 18l6-6-6-6-1.4 1.4 4.6 4.6z"/></svg></button>' +
        '<div class="carousel__dots">' + photoList(m).map(function (_, i) { var n = i + 1; return '<button type="button" aria-label="Show photo ' + n + '" aria-current="' + (n === 1) + '"></button>'; }).join("") + "</div>" +
      "</div>" +
      '<div><div class="profile-head"><h1>' + esc(m.name) + '<span class="age">' + m.age + "</span></h1>" +
      '<p class="profile-head__loc">' + PIN + esc(m.area) + ", " + esc(m.city) + " · " + esc(m.active) + "</p>" +
      '<div class="profile-head__badges"><span class="badge badge--verified badge--lg">' + TICK + 'Selfie verified</span><span class="chip">' + INTENTS[m.intent] + "</span></div>" +
      '<p class="headline">' + esc(m.headline) + "</p>" +
      '<p class="profile-bio">' + esc(m.bio) + "</p></div>" +
      '<section class="interest-card" aria-labelledby="interests-title"><p class="eyebrow">Into</p><h2 class="h3" id="interests-title">What ' + esc(m.name) + ' loves</h2>' +
        '<ul class="interest-card__list">' + m.interests.map(function (i) { return '<li>' + HEART + esc(i) + "</li>"; }).join("") + "</ul>" +
        '<dl class="facts interest-card__facts"><div><dt>Looking for</dt><dd>' + INTENTS[m.intent] + "</dd></div><div><dt>Height</dt><dd>" + esc(m.height) + "</dd></div><div><dt>Languages</dt><dd>" + m.languages.map(esc).join(", ") + "</dd></div><div><dt>City</dt><dd>" + esc(m.city) + "</dd></div></dl></section>" +
      '<div class="contact-actions" style="margin-top:22px"><a class="btn btn--primary" href="' + telHref(m) + '">' + PHONE + "Call " + esc(m.name) + "</a>" +
      '<a class="btn btn--whatsservices" href="' + waHref(m) + '" target="_blank" rel="noopener">' + WA + "Whatsservices</a></div>" +
      '</div>';

    var track = holder.querySelector(".carousel__track");
    var dots = holder.querySelectorAll(".carousel__dots button");
    var go = function (i) { track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" }); };
    var current = function () { return Math.round(track.scrollLeft / Math.max(track.clientWidth, 1)); };
    holder.querySelector(".carousel__nav--prev").addEventListener("click", function () { go(Math.max(current() - 1, 0)); });
    holder.querySelector(".carousel__nav--next").addEventListener("click", function () { go(Math.min(current() + 1, dots.length - 1)); });
    dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
    track.addEventListener("scroll", function () {
      var c = current();
      dots.forEach(function (d, i) { d.setAttribute("aria-current", String(i === c)); });
    }, { passive: true });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") go(Math.min(current() + 1, dots.length - 1));
      if (e.key === "ArrowLeft") go(Math.max(current() - 1, 0));
    });
    var more = document.getElementById("more-members");
    if (more) paint(more, MEMBERS.filter(function (x) { return x !== m && (x.city === m.city || x.intent === m.intent); }).slice(0, 4));
  }

  window.aliaescortservicesMembers = MEMBERS;
})();
