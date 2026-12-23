/* וילה קאסה ארבל, מגדל | אתר לדוגמה
   הטקסטים, חוות הדעת והתמונות מהמודעה של הווילה ב-Weekend; המיקום מהמפה שבאותה מודעה */

const photo = (k) => `img/photos/${k}.webp`;
const thumb = (k) => `img/thumbs/${k}.webp`;

// ---------- הגדרות ----------
const BIZ = {
  phone: "052-516-6714",            // המספר בכפתור הוואטסאפ של המודעה
  wa: "972525166714",
  name: "וילה קאסה ארבל",
  lat: 32.8399127, lng: 35.5047386, // הנקודה במפה של המודעה
};

// שם קובץ: [רוחב, גובה, כיתוב לפי מה שרואים בתמונה]
const PHOTOS = {
  "pool-mirror": [1600, 900, "בריכת האינפיניטי, עץ הזית והפרגולה"],
  "pool-arbel": [1600, 900, "הבריכה המקורה והר ארבל ברקע"],
  "pool-dusk": [1600, 900, "הבריכה עם הר ארבל ברקע"],
  "pool-spill": [1600, 900, "בריכת האינפיניטי נשפכת לבריכת הילדים"],
  "yard-long": [1600, 900, "בריכת הילדים, עץ הזית ופינת האוכל בחוץ"],
  "yard-table": [1600, 900, "פינת האוכל מתחת לפרגולה"],
  "yard-dining": [1600, 900, "פינת האוכל והמטבח בחוץ"],
  "yard-kitchen": [1600, 900, "המטבח בחוץ מול הר ארבל"],
  "yard-sofa": [1600, 900, "פינת ישיבה סביב קערת אש"],
  "snooker": [1600, 900, "שולחן הסנוקר"],
  "stone-wall": [1600, 900, "כורסאות לאורך קיר האבן"],
  "balcony": [1600, 900, "המרפסת והנוף להר ארבל"],
  "door": [1600, 900, "הכניסה: דלת, קיר אבן ודקלים"],
  "table-fruit": [1600, 900, "פירות ויין על השולחן בחוץ"],
  "arbel": [1600, 900, "הר ארבל"],
  "kinneret": [1600, 900, "הכנרת"],
  "p-living": [1600, 900, "הסלון"],
  "p-living-dining": [1600, 900, "הסלון ופינת האוכל"],
  "p-dining": [1600, 900, "פינת האוכל"],
  "p-kitchen-long": [1600, 900, "המטבח והסלון"],
  "p-kitchen": [1600, 900, "המטבח"],
  "p-sitting": [1600, 900, "פינת ישיבה ושולחן עגול"],
  "p-kitchen-view": [1600, 900, "מטבח עם חלון להר ארבל"],
  "p-kitchen-pass": [1600, 900, "המטבח ופינת הישיבה"],
  "p-kitchen-small": [1600, 900, "מטבח"],
  "p-bed-master": [1600, 900, "חדר שינה עם ארון זכוכית מואר"],
  "p-bed-master-2": [1600, 900, "חדר שינה עם יציאה החוצה"],
  "p-bed-walnut": [1600, 900, "חדר שינה עם קיר עץ"],
  "p-bed-stairs": [1600, 900, "חדר שינה עם חיפוי עץ"],
  "p-bed-shelf": [1600, 900, "חדר שינה"],
  "p-bed-curtain": [1600, 900, "חדר שינה"],
  "p-bed-light": [1600, 900, "חדר שינה"],
  "p-bed-vanity": [1600, 900, "חדר שינה עם ארון ומראה"],
  "p-bed-window": [1600, 900, "חדר שינה"],
  "p-bath-dark": [1600, 900, "חדר רחצה עם מראה עגולה"],
  "p-bath-onyx": [1600, 900, "חדר רחצה עם כיור תלוי"],
  "p-bath-sink": [1600, 900, "חדר רחצה"],
  "p-bath-grey": [1600, 900, "חדר רחצה"],
  "b-air": [1202, 900, "וילה בוטיק מהאוויר בלילה"],
  "b-view": [1600, 900, "הבריכה והנוף להר ארבל"],
  "b-pool": [1600, 900, "הבריכה, פינות הישיבה והמנגל"],
  "b-pool-long": [1600, 900, "הבריכה לאורך החצר"],
  "b-yard": [1600, 900, "הבריכה והחצר"],
  "b-yard-wide": [1600, 900, "החצר, הבריכה והפרגולה"],
  "b-pool-bar": [1600, 900, "הבריכה ושולחן הבר"],
  "b-pool-day": [1200, 900, "הבריכה, הכורסאות והמנגל"],
  "b-grill": [1600, 900, "המנגל והמקרר בחוץ"],
  "b-living": [1350, 900, "הסלון והמטבח"],
  "b-living-dining": [1350, 900, "פינת האוכל, הסלון והמטבח"],
  "b-living-tv": [1350, 900, "הסלון"],
  "b-kitchen": [1350, 900, "המטבח והאי"],
  "b-island": [1349, 900, "האי במטבח והסלון"],
  "b-upper": [1350, 900, "סלון עם יציאה למרפסת"],
  "b-upper-sofa": [1350, 900, "ספה ותמונות ים"],
  "b-upper-kitchen": [1350, 900, "מטבח וסלון"],
  "b-upper-bar": [1200, 900, "מטבח עם כיסאות בר"],
  "b-bed": [1350, 900, "חדר שינה"],
  "b-bed-glass": [1350, 900, "חדר שינה עם חדר רחצה בזכוכית"],
  "b-bed-side": [1349, 900, "חדר שינה"],
  "b-bath": [1349, 900, "חדר רחצה"],
  "b-bath-2": [1349, 900, "חדר רחצה"],
  "b-bath-wash": [1350, 900, "חדר רחצה עם מכונת כביסה"],
};

// שתי הווילות: שורה כללית, ואז [שם, מה יש לפי המודעה, תמונות]
const VILLAS = {
  prem: ["300 מ\"ר, 7 חדרי שינה ו-5 חדרי רחצה", [
    ["הסלון", "סלון מרווח עם פינת ישיבה, מסך LCD, מערכת סטריאו ופינת אוכל.", ["p-living", "p-living-dining", "p-dining", "p-sitting"]],
    ["המטבח", "מקרר, מקפיא, כיריים, תנור, מיקרוגל, מדיח כלים, מכונת אספרסו, פינת קפה, בר מים, כלי אוכל, בישול והגשה.", ["p-kitchen", "p-kitchen-long", "p-kitchen-view", "p-kitchen-pass", "p-kitchen-small"]],
    ["חדרי השינה", "שבעה חדרי שינה, בכל אחד מיטה זוגית, ארון שינה, טלוויזיה ושידה, ויציאה למרפסת.", ["p-bed-walnut", "p-bed-master", "p-bed-stairs", "p-bed-shelf", "p-bed-light", "p-bed-curtain", "p-bed-master-2", "p-bed-vanity", "p-bed-window"]],
    ["חדרי הרחצה", "חמישה חדרי רחצה עם מקלחון, מגבות, שמפו וסבונים.", ["p-bath-dark", "p-bath-onyx", "p-bath-sink", "p-bath-grey"]],
    ["בחוץ", "בריכה פרטית, מרפסת דיסקרטית, פרגולה, פינת ישיבה, מיטות שיזוף ומנגל.", ["yard-long", "pool-spill", "yard-table", "yard-kitchen", "stone-wall"]],
  ]],
  bout: ["180 מ\"ר בשתי קומות, 5 חדרי שינה ו-3 חדרי רחצה", [
    ["הסלונים", "שני סלונים מאובזרים עם מערכת קולנוע ביתי.", ["b-living", "b-upper", "b-living-dining", "b-living-tv", "b-upper-sofa"]],
    ["המטבחים", "שני מטבחים: מקרר, מקפיא, כיריים, תנור, מיקרוגל, מדיח כלים, מכונת אספרסו, פינת קפה, בר מים, כלי אוכל, בישול והגשה.", ["b-kitchen", "b-upper-kitchen", "b-island", "b-upper-bar"]],
    ["חדרי השינה", "חמישה חדרי שינה, מהם ארבעה זוגיים.", ["b-bed", "b-bed-glass", "b-bed-side"]],
    ["חדרי הרחצה", "שלושה חדרי רחצה עם מקלחון ומגבות.", ["b-bath", "b-bath-2", "b-bath-wash"]],
    ["בחוץ", "בריכה לאורך החצר, פרגולה, פינות ישיבה ומנגל.", ["b-pool", "b-view", "b-pool-long", "b-yard", "b-pool-bar", "b-grill", "b-pool-day", "b-yard-wide", "b-air"]],
  ]],
};

// החצר: [שם, תמונות]
const YARD = {
  pool: ["הבריכה", ["pool-spill", "pool-mirror", "pool-dusk", "pool-arbel"]],
  dining: ["פינת האוכל", ["yard-table", "yard-dining", "yard-long", "table-fruit"]],
  kitchen: ["המטבח בחוץ", ["yard-kitchen", "yard-dining"]],
  seat: ["פינת הישיבה", ["yard-sofa", "stone-wall"]],
  balcony: ["המרפסת", ["balcony"]],
};

// הגלריה: [שם, קבוצה]
const GALLERY = [
  ["pool-mirror", "yard"], ["p-living", "prem"], ["b-pool", "bout"], ["yard-long", "yard"], ["p-bed-walnut", "prem"], ["p-kitchen", "prem"], 
  ["b-view", "bout"], ["b-living", "bout"], ["pool-spill", "yard"], ["p-bath-dark", "prem"], ["balcony", "yard"], ["b-bed", "bout"], 
  ["yard-dining", "yard"], ["p-living-dining", "prem"], ["b-pool-long", "bout"], ["p-bed-master", "prem"], ["yard-kitchen", "yard"], ["b-kitchen", "bout"], 
  ["p-bath-onyx", "prem"], ["pool-dusk", "yard"], ["b-upper", "bout"], ["p-dining", "prem"], ["snooker", "yard"], ["b-bath", "bout"], 
  ["stone-wall", "yard"], ["p-kitchen-long", "prem"], ["b-yard", "bout"], ["p-bed-stairs", "prem"], ["yard-sofa", "yard"], ["b-living-dining", "bout"], 
  ["arbel", "yard"], ["p-bed-shelf", "prem"], ["b-grill", "bout"], ["p-sitting", "prem"], ["pool-arbel", "yard"], ["b-bed-glass", "bout"], 
  ["p-kitchen-view", "prem"], ["yard-table", "yard"], ["b-island", "bout"], ["p-bed-light", "prem"], ["door", "yard"], ["b-pool-bar", "bout"], 
  ["p-bath-sink", "prem"], ["b-living-tv", "bout"], ["kinneret", "yard"], ["p-bed-curtain", "prem"], ["b-upper-sofa", "bout"], ["p-kitchen-pass", "prem"], 
  ["table-fruit", "yard"], ["b-pool-day", "bout"], ["p-bed-vanity", "prem"], ["b-bath-2", "bout"], ["p-bed-master-2", "prem"], ["b-upper-kitchen", "bout"], 
  ["p-bath-grey", "prem"], ["b-yard-wide", "bout"], ["p-bed-window", "prem"], ["b-bed-side", "bout"], ["p-kitchen-small", "prem"], ["b-upper-bar", "bout"], 
  ["b-bath-wash", "bout"], ["b-air", "bout"],
];
const GAL_TABS = [["all", "הכל"], ["yard", "החצר והבריכה"], ["prem", "קאסה פרימיום"], ["bout", "בוטיק"]];

// חוות דעת מ-Weekend, מילה במילה: [שם, תאריך, כותרת, טקסט]
const REVIEWS = [
  ["ארנון י.", "30.10.2025", "פשוט מושלם", "הווילה מספקת את כל מה שאתה צריך ואף יותר.היינו משפחה של 12אנשים כולל 5 ילדים בגילאים שונים והמקום הכיל את כולנו.5 חדרים נוחים מאוד, 3 מקלחות,מטבח מאובזר באופן מלא כולל 2 מקררים,תנור,מכונת קפה,תמי 4 וכל שאר הציוד הדרוש.לבסוף הבריכה בחוץ נפלאה,ג'קוזי,שולחן סנוקר,שולחן טניס.וכמובן נוף נפלא לכנרת והר הארבל.אנחנו נחזור כמובן"],
  ["אילנית א.", "25.08.2024", "מומלץ מאוד מקום נקי מטופח ושירות מצוין.", "הניקיון בנוף הבריכה גדולה והמשחקים לנערים פשוט חוויה משפחתית"],
  ["אורה ב.", "18.08.2024", "וילה מפנקת, נראית וזהה לצילומים, מאובזרת היטב", "הנוף משגע, הבריכה והגקוזי נקיים ומתוחזקים יפה, חדרים מרווחים ,הכל נקי, אין ביקורת על אף נושא"],
  ["אברומי ג.", "01.08.2024", "מקום מאוד יפה", "הניקיון והשירות שזה מוסיף המון לוילה נעימה מרווחת עם נוף מטריף וכל התוספות."],
  ["לינה מ.", "14.05.2024", "שרות ברמה גבוהה , וילה מפנקת היתה לנו חופשה חלומית", "הכל -השרות , הוילה , הנוף , האיזור , הניקיון"],
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (k, size = "") => { const [w, h, c] = PHOTOS[k]; return `<img src="${thumb(k)}" width="${w}" height="${h}" alt="${esc(c)}" loading="lazy" ${size}>`; };

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
$("#waze").href = `https://waze.com/ul?ll=${BIZ.lat},${BIZ.lng}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${BIZ.lat},${BIZ.lng}`;

// ---------- the opening: a few photos that fade into each other ----------
(() => {
  const hero = $(".hero"), imgs = $$(".slides img"), nav = $(".dots"), HOLD = 5500, FADE = 1500;
  let cur = 0, want = 0, z = 1, timer = 0, stopped = reduce, seen = true;
  nav.innerHTML = imgs.map((im, i) => `<button type="button" data-i="${i}" aria-label="${esc(im.alt)}"></button>`).join("")
    + (reduce ? "" : `<button type="button" class="hold"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6v12M15 6v12"/><path class="p2" d="M9 6.500v11l8.500-5.500z"/></svg></button>`);
  const hold = $(".hold", nav), dots = $$("[data-i]", nav);
  const mark = (n) => dots.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const load = (n) => { const im = imgs[n]; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
  const settle = () => imgs.forEach((im, i) => { im.classList.toggle("on", i === cur); i === cur ? im.removeAttribute("aria-hidden") : im.setAttribute("aria-hidden", "true"); });
  const go = async (n) => {
    want = n; clearTimeout(timer);
    await load(n);
    if (want !== n) return;
    mark(n);
    if (n !== cur) {
      cur = n; const im = imgs[n];
      im.style.zIndex = ++z; im.classList.add("on");       // the new photo fades in over the old one
      if (!reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "ease-in-out" }).finished;
      if (cur !== n) return;
      settle();
    }
    next();
  };
  const next = () => {
    clearTimeout(timer);
    if (stopped || !seen || document.hidden) return;
    const n = (cur + 1) % imgs.length; load(n);
    timer = setTimeout(() => go(n), HOLD);
  };
  const label = () => { if (hold) { hold.setAttribute("aria-label", stopped ? "המשך החלפת התמונות" : "עצירת החלפת התמונות"); hold.classList.toggle("off", stopped); } };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b === hold) { stopped = !stopped; label(); next(); } else go(+b.dataset.i);
  });
  let x0 = null, y0 = 0;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go((want + (dx > 0 ? 1 : -1) + imgs.length) % imgs.length);
  });
  document.addEventListener("visibilitychange", next);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }).observe(hero);
  mark(0); settle(); label();
})();

// ---------- header + drawer ----------
const io = new IntersectionObserver(([e]) => document.body.classList.toggle("past-hero", !e.isIntersecting), { rootMargin: "-120px 0px 0px" });
io.observe($(".hero h1"));
const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => { openDrawer(false); $(".burger").focus(); };
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (drawer.classList.contains("open")) openDrawer(false); closeLb(); });

// ---------- a frame with photos that change: used by the villas and by the yard ----------
const frame = (box, onShow) => {
  let list = [], at = 0, z = 0;
  const show = async (n) => {
    const me = ++z; at = (n + list.length) % list.length;
    const [w, h, c] = PHOTOS[list[at]], im = new Image(w, h);
    onShow(c, at, list.length);
    im.alt = c; im.src = photo(list[at]);
    await im.decode().catch(() => {});
    if (me !== z) return;
    const old = $$("img", box); box.prepend(...old, im);
    if (old.length && !reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease" }).finished;
    old.forEach((o) => o.remove());
  };
  box.addEventListener("click", (e) => {
    const d = e.target.closest("[data-d]"), zoom = e.target.closest(".zoom");
    if (d) show(at + +d.dataset.d); else if (zoom) openLb(list, at, zoom);
  });
  let x0 = null, y0 = 0;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5 && list.length > 1) show(at + (dx > 0 ? 1 : -1)); });
  return (l) => { list = l; $(".steps", box).hidden = l.length < 2; show(0); };
};
const near = (el, fn) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: "700px" }).observe(el);

// ---------- the two villas ----------
(() => {
  const sec = $(".duo"), rooms = $(".duo-rooms"), txt = $(".duo-txt"), cap = $(".duo-pic figcaption");
  const set = frame($(".duo-pic"), (c) => (cap.textContent = c));
  let v = "prem";
  const room = (i) => {
    const [, t, ph] = VILLAS[v][1][i];
    $$("button", rooms).forEach((b, j) => b.setAttribute("aria-pressed", i === j));
    txt.textContent = t; set(ph);
  };
  const villa = (k, i = 0) => {
    v = k; sec.dataset.v = k; $(".duo-line").textContent = VILLAS[k][0];
    $$("[data-villa]", sec).forEach((b) => b.setAttribute("aria-pressed", b.dataset.villa === k));
    rooms.innerHTML = VILLAS[k][1].map(([n]) => `<button type="button">${esc(n)}</button>`).join("");
    room(i);
  };
  rooms.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) room($$("button", rooms).indexOf(b)); });
  // the other villa opens on the same part of the house
  $$("[data-villa]", sec).forEach((b) => (b.onclick = () => { if (b.dataset.villa !== v) villa(b.dataset.villa, Math.max(0, $$("button", rooms).findIndex((x) => x.getAttribute("aria-pressed") === "true"))); }));
  near(sec, () => rooms.children.length || villa(v)); // an early tap has already drawn its villa
})();

// ---------- the yard: a part of the drawing, and its photos ----------
(() => {
  const box = $(".cut-box"), name = $(".yd-name"), cap = $(".yd-cap");
  const set = frame($(".yd-pic"), (c) => (cap.textContent = c));
  let lv = "dining";
  const pick = (k) => {
    lv = k; name.textContent = YARD[k][0];
    $$(".lv", box).forEach((g) => g.classList.toggle("on", g.dataset.lv === k));
    $$(".pin", box).forEach((b) => b.setAttribute("aria-pressed", b.dataset.lv === k));
    set(YARD[k][1]);
  };
  box.addEventListener("click", (e) => { const p = e.target.closest("[data-lv]"); if (!p) return; box.classList.remove("hint"); if (p.dataset.lv !== lv) pick(p.dataset.lv); });
  near(box, () => pick(lv));
})();
$$("[data-open]").forEach((b) => (b.onclick = () => openLb(b.dataset.open.split(","), 0, b)));

// ---------- reviews ----------
$(".revs").innerHTML = REVIEWS.map(([n, d, h, t]) => `<article><h3>${esc(h)}</h3><p>${esc(t)}</p><footer><b>${esc(n)}</b> <span>${esc(d)}</span></footer></article>`).join("");

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = 10, tabs = $(".gallery .gal-tabs"), moreBtn = $("#more");
let shown = [], expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button type="button" data-tab="${id}" aria-pressed="${i === 0}">${t}</button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button type="button" data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawGal(b.dataset.tab); });
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(shown, +b.dataset.i, b); });

const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb figcaption");
let lbList = [], li = 0, lbFrom = null;
function showLb(n) { li = (n + lbList.length) % lbList.length; const k = lbList[li]; lbImg.src = photo(k); lbImg.alt = PHOTOS[k][2]; lbCap.textContent = `${PHOTOS[k][2]} (${li + 1} מתוך ${lbList.length})`; }
function openLb(list, i, from) { lbList = list; lbFrom = from; showLb(i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); }
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lbFrom && lbFrom.focus(); }
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });
let lx = null;
lb.addEventListener("touchstart", (e) => (lx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) showLb(li + (dx > 0 ? 1 : -1)); lx = null; });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b>, בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b>, עזיבה: <b>${heDate(cout)}</b>, ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "בדיקת זמינות" opens the same form in a dialog ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), form = $(".form-box"), home = $(".form-home");
  let from = null;
  const open = (a) => {
    from = a;
    home.style.minHeight = home.offsetHeight + "px";       // the page keeps its height while the form is away
    box.appendChild(form);
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(form); home.style.minHeight = ""; }, 250);
    from && from.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("villa")) lines.push("וילה: " + f.get("villa"));
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${heDate(f.get("cin"))}${f.get("cout") ? " עד " + heDate(f.get("cout")) : ""}`);
  if (f.get("adults")) lines.push("מבוגרים: " + f.get("adults"));
  if (f.get("kids")) lines.push("ילדים: " + f.get("kids"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = "casa-arbel-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));

