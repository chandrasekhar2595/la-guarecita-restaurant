/* =========================================================
   La Guarecita Restaurant — interactions, i18n + menu data
   -----------------------------------------------------------
   Bilingual site: English (en) / Spanish (es).
   • Static text is translated via [data-i18n] / [data-i18n-html]
     keys defined in the T dictionary below.
   • Menu items carry their own {en, es} strings.
   Items marked { real: true } have prices confirmed from the
   restaurant's live online listings (Jul 2026). Others are
   representative of their categories — confirm current pricing
   by phone. Edit freely below.
   ========================================================= */

/* ---------- UI translations ---------- */
const T = {
  en: {
    "nav.about": "About",
    "nav.menu": "Menu",
    "nav.specialties": "Specialties",
    "nav.visit": "Visit",

    "hero.eyebrow": "Katy, Texas · Since day one",
    "hero.h1": "Authentic Mexican<br />flavor, made fresh<br />every day.",
    "hero.sub": "Street tacos, homemade flour tortillas, and traditional breakfast served with generous portions and our famous salsa verde.",
    "hero.cta.menu": "View the Menu",
    "hero.cta.dir": "Get Directions",
    "hero.badge1": "🌮 Real street tacos",
    "hero.badge2": "🫓 Homemade tortillas",
    "hero.badge3": "🍳 Breakfast all day",

    "about.eyebrow": "Our Story",
    "about.h2": "A little taste of home in Katy",
    "about.p1": "At <strong>La Guarecita</strong>, every plate is cooked the way it should be — slow, honest, and full of flavor. From sunrise breakfast tacos to hearty weekend menudo, we serve the dishes our families grew up on, made from scratch with ingredients we're proud of.",
    "about.p2": "Pull up a booth, grab a basket of warm homemade tortillas, and stay a while. You're always welcome at our table.",
    "about.hl1": "Fresh daily open",
    "about.hl2": "Made from scratch",
    "about.hl3": "Loved by locals",
    "about.card1": "Salsa Verde",
    "about.card2": "Street Tacos",
    "about.card3": "Fresh Tortillas",
    "about.card4": "Breakfast",

    "menu.eyebrow": "Buen Provecho",
    "menu.h2": "Our Menu",
    "menu.sub": "A taste of what's cooking. Prices &amp; availability may change — call <a href=\"tel:+12813918226\">(281) 391-8226</a> to confirm today's specials.",
    "menu.tab.breakfast": "Desayunos",
    "menu.tab.tacos": "Tacos &amp; Tortas",
    "menu.tab.plates": "Platillos",
    "menu.tab.soups": "Soups &amp; Sides",
    "menu.foot": "Vegetarian, vegan & gluten-free options available — just ask your server.",

    "spec.eyebrow": "Casa Favorites",
    "spec.h2": "What we're famous for",
    "spec.c1.h": "Street Tacos",
    "spec.c1.p": "Corn tortillas, tender meat, onion, cilantro, and a squeeze of lime — simple and perfect.",
    "spec.c2.h": "Homemade Tortillas",
    "spec.c2.p": "Flour tortillas pressed and grilled fresh throughout the day. You'll taste the difference.",
    "spec.c3.h": "Traditional Breakfast",
    "spec.c3.p": "Huevos rancheros, chilaquiles, and breakfast tacos to start the morning right.",
    "spec.c4.h": "Weekend Menudo",
    "spec.c4.p": "Slow-simmered, rich and comforting — the way abuela made it.",

    "visit.eyebrow": "Come See Us",
    "visit.h2": "Visit La Guarecita",
    "visit.loc": "📍 Location",
    "visit.dir": "Get directions →",
    "visit.contact": "📞 Contact",
    "visit.hours": "🕒 Hours",
    "visit.row1": "Monday – Friday",
    "visit.row2": "Saturday – Sunday",
    "visit.call": "Call to Order",

    "footer.tag": "Authentic Mexican Cuisine · Katy, TX",
    "footer.copy": "La Guarecita Restaurant · Made with love 🌶️",
  },

  es: {
    "nav.about": "Nosotros",
    "nav.menu": "Menú",
    "nav.specialties": "Especialidades",
    "nav.visit": "Visítanos",

    "hero.eyebrow": "Katy, Texas · Desde el primer día",
    "hero.h1": "Auténtico sabor<br />mexicano, hecho<br />fresco cada día.",
    "hero.sub": "Tacos de la calle, tortillas de harina hechas a mano y desayuno tradicional servidos con porciones generosas y nuestra famosa salsa verde.",
    "hero.cta.menu": "Ver el Menú",
    "hero.cta.dir": "Cómo Llegar",
    "hero.badge1": "🌮 Tacos de la calle",
    "hero.badge2": "🫓 Tortillas hechas a mano",
    "hero.badge3": "🍳 Desayuno todo el día",

    "about.eyebrow": "Nuestra Historia",
    "about.h2": "Un pedacito de casa en Katy",
    "about.p1": "En <strong>La Guarecita</strong>, cada plato se cocina como debe ser — con calma, honestidad y mucho sabor. Desde los tacos de desayuno al amanecer hasta el menudo de fin de semana, servimos los platillos con los que crecieron nuestras familias, hechos desde cero con ingredientes de los que estamos orgullosos.",
    "about.p2": "Siéntate en una mesa, toma una canasta de tortillas calientes hechas a mano y quédate un rato. Siempre eres bienvenido en nuestra mesa.",
    "about.hl1": "Abrimos temprano",
    "about.hl2": "Hecho desde cero",
    "about.hl3": "Favorito local",
    "about.card1": "Salsa Verde",
    "about.card2": "Tacos de Calle",
    "about.card3": "Tortillas Frescas",
    "about.card4": "Desayuno",

    "menu.eyebrow": "Buen Provecho",
    "menu.h2": "Nuestro Menú",
    "menu.sub": "Una muestra de lo que cocinamos. Los precios y la disponibilidad pueden cambiar — llama al <a href=\"tel:+12813918226\">(281) 391-8226</a> para confirmar los especiales de hoy.",
    "menu.tab.breakfast": "Desayunos",
    "menu.tab.tacos": "Tacos &amp; Tortas",
    "menu.tab.plates": "Platillos",
    "menu.tab.soups": "Sopas y Guarniciones",
    "menu.foot": "Opciones vegetarianas, veganas y sin gluten disponibles — solo pregunta a tu mesero.",

    "spec.eyebrow": "Favoritos de la Casa",
    "spec.h2": "Por lo que somos famosos",
    "spec.c1.h": "Tacos de Calle",
    "spec.c1.p": "Tortillas de maíz, carne suave, cebolla, cilantro y un toque de limón — simple y perfecto.",
    "spec.c2.h": "Tortillas Hechas a Mano",
    "spec.c2.p": "Tortillas de harina prensadas y asadas frescas durante todo el día. Notarás la diferencia.",
    "spec.c3.h": "Desayuno Tradicional",
    "spec.c3.p": "Huevos rancheros, chilaquiles y tacos de desayuno para empezar bien la mañana.",
    "spec.c4.h": "Menudo de Fin de Semana",
    "spec.c4.p": "Cocinado a fuego lento, rico y reconfortante — como lo hacía la abuela.",

    "visit.eyebrow": "Ven a Vernos",
    "visit.h2": "Visita La Guarecita",
    "visit.loc": "📍 Ubicación",
    "visit.dir": "Cómo llegar →",
    "visit.contact": "📞 Contacto",
    "visit.hours": "🕒 Horario",
    "visit.row1": "Lunes – Viernes",
    "visit.row2": "Sábado – Domingo",
    "visit.call": "Llama para Ordenar",

    "footer.tag": "Auténtica Cocina Mexicana · Katy, TX",
    "footer.copy": "La Guarecita Restaurant · Hecho con cariño 🌶️",
  },
};

/* ---------- Menu data (bilingual) ---------- */
const MENU = {
  breakfast: {
    items: [
      { name: { en: "Breakfast Tacos", es: "Tacos de Desayuno" },
        desc: { en: "Flour tortilla with egg and your choice of bacon, chorizo, potato or bean.",
                es: "Tortilla de harina con huevo y tu elección de tocino, chorizo, papa o frijol." },
        price: "$1.75", real: true, tag: { en: "Popular", es: "Popular" } },
      { name: { en: "Omelet", es: "Omelette" },
        desc: { en: "Fluffy three-egg omelet served with rice, beans and tortillas.",
                es: "Omelette esponjoso de tres huevos servido con arroz, frijoles y tortillas." },
        price: "$7.00", real: true },
      { name: { en: "Huevos Rancheros", es: "Huevos Rancheros" },
        desc: { en: "Two eggs over crispy tortillas smothered in our house ranchero salsa.",
                es: "Dos huevos sobre tortillas crujientes bañados en nuestra salsa ranchera de la casa." },
        price: "$8.00" },
      { name: { en: "Chilaquiles", es: "Chilaquiles" },
        desc: { en: "Crispy tortilla chips simmered in salsa verde or roja, topped with crema and queso.",
                es: "Totopos crujientes cocinados en salsa verde o roja, con crema y queso." },
        price: "$9.00" },
    ],
  },
  tacos: {
    items: [
      { name: { en: "Street Tacos", es: "Tacos de Calle" },
        desc: { en: "Corn tortillas, tender meat, onion, cilantro and lime. Order by the taco.",
                es: "Tortillas de maíz, carne suave, cebolla, cilantro y limón. Ordena por taco." },
        price: "$2.50", tag: { en: "Signature", es: "Especialidad" } },
      { name: { en: "Torta de Pollo", es: "Torta de Pollo" },
        desc: { en: "Grilled chicken torta with avocado, beans, lettuce and tomato.",
                es: "Torta de pollo asado con aguacate, frijoles, lechuga y tomate." },
        price: "$6.00", real: true },
      { name: { en: "Torta al Pastor", es: "Torta al Pastor" },
        desc: { en: "Marinated pastor pork on a toasted bolillo with all the fixings.",
                es: "Cerdo al pastor marinado en bolillo tostado con todos los complementos." },
        price: "$6.00", real: true },
      { name: { en: "Burritos", es: "Burritos" },
        desc: { en: "Big flour tortilla stuffed with your choice of meat, rice and beans.",
                es: "Gran tortilla de harina rellena con tu elección de carne, arroz y frijoles." },
        price: "$7.00", real: true },
    ],
  },
  plates: {
    items: [
      { name: { en: "Fajita Plate", es: "Plato de Fajitas" },
        desc: { en: "Sizzling beef or chicken fajitas with peppers, onions, rice, beans and tortillas.",
                es: "Fajitas de res o pollo a la plancha con pimientos, cebolla, arroz, frijoles y tortillas." },
        price: "$10.00", real: true, tag: { en: "Popular", es: "Popular" } },
      { name: { en: "Pollo Plate", es: "Plato de Pollo" },
        desc: { en: "Grilled or guisado chicken served with rice, beans and homemade tortillas.",
                es: "Pollo asado o guisado servido con arroz, frijoles y tortillas hechas a mano." },
        price: "$10.00", real: true },
      { name: { en: "Enchiladas al Carbon", es: "Enchiladas al Carbón" },
        desc: { en: "Grilled enchiladas topped with cheese and salsa — a house favorite.",
                es: "Enchiladas asadas cubiertas con queso y salsa — favorito de la casa." },
        price: "$11.00", tag: { en: "Signature", es: "Especialidad" } },
      { name: { en: "Gorditas", es: "Gorditas" },
        desc: { en: "Handmade masa pockets stuffed with your choice of filling. (each)",
                es: "Bolsitas de masa hechas a mano rellenas con tu elección. (cada una)" },
        price: "$4.00", real: true },
    ],
  },
  soups: {
    items: [
      { name: { en: "Menudo", es: "Menudo" },
        desc: { en: "Traditional slow-simmered soup — served weekends. Comes with tortillas.",
                es: "Sopa tradicional cocinada a fuego lento — servida los fines de semana. Con tortillas." },
        price: "$9.00", real: true, tag: { en: "Weekends", es: "Fines de semana" } },
      { name: { en: "Caldo de Res", es: "Caldo de Res" },
        desc: { en: "Hearty beef and vegetable soup, rich and comforting.",
                es: "Sustancioso caldo de res y verduras, rico y reconfortante." },
        price: "$10.00", real: true },
      { name: { en: "Rice & Beans", es: "Arroz y Frijoles" },
        desc: { en: "Mexican rice and refried or charro beans on the side.",
                es: "Arroz mexicano y frijoles refritos o charros de acompañamiento." },
        price: "$3.50" },
      { name: { en: "Chips & Salsa Verde", es: "Totopos con Salsa Verde" },
        desc: { en: "Warm chips with our famous tomatillo salsa verde.",
                es: "Totopos calientes con nuestra famosa salsa verde de tomatillo." },
        price: "$3.00" },
    ],
  },
};

/* ---------- State ---------- */
let currentLang = "en";
let currentCat = "breakfast";

/* ---------- Render menu panels in the active language ---------- */
function renderMenu(lang) {
  const wrap = document.getElementById("menuPanels");
  if (!wrap) return;

  wrap.innerHTML = Object.entries(MENU).map(([cat, group]) => {
    const rows = group.items.map((it) => {
      const tag = it.tag ? `<span class="mi-tag">${it.tag[lang]}</span>` : "";
      return `
      <div class="menu-item">
        <div class="mi-main">
          <div class="mi-name">${it.name[lang]}${tag}</div>
          <div class="mi-desc">${it.desc[lang]}</div>
        </div>
        <div class="mi-dots"></div>
        <div class="mi-price">${it.price}</div>
      </div>`;
    }).join("");

    return `<div class="menu-panel ${cat === currentCat ? "is-active" : ""}" data-cat="${cat}" role="tabpanel">${rows}</div>`;
  }).join("");
}

/* ---------- Apply a language across the whole page ---------- */
function applyLang(lang) {
  if (!T[lang]) lang = "en";
  currentLang = lang;
  const dict = T[lang];

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = dict[el.dataset.i18n];
    if (val != null) el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const val = dict[el.dataset.i18nHtml];
    if (val != null) el.innerHTML = val;
  });

  // Menu items live in JS, so re-render them.
  renderMenu(lang);

  // Reflect state on the toggle buttons.
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  try { localStorage.setItem("lg-lang", lang); } catch (_) {}
}

/* ---------- Language toggle ---------- */
function initLang() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  let saved = null;
  try { saved = localStorage.getItem("lg-lang"); } catch (_) {}

  // Use saved choice; otherwise fall back to the browser's language.
  const browserPrefersEs = (navigator.language || "en").toLowerCase().startsWith("es");
  const initial = saved || (browserPrefersEs ? "es" : "en");
  applyLang(initial);
}

/* ---------- Menu tabs ---------- */
function initTabs() {
  const tabs = document.querySelectorAll(".menu-tab");
  const panels = () => document.querySelectorAll(".menu-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentCat = tab.dataset.cat;
      tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
      panels().forEach((p) => p.classList.toggle("is-active", p.dataset.cat === currentCat));
    });
  });
}

/* ---------- Mobile nav ---------- */
function initNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initLang();   // also performs the first renderMenu()
  initNav();
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
});
