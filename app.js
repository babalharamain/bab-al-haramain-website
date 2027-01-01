/* ============================================================
   باب الحرمين — Umrah Taxi
   CONFIG: Aji's WhatsApp booking number.
   Rates below are Aji's confirmed rates (new list, 2026-12-30).
   ============================================================ */
const CONFIG = {
  whatsappNumber: "923379248184"
};

const VEHICLES = [
  { id: "camry",   name: "Toyota Camry",   desc: "Comfortable sedan",         passengers: 4,  bags: 4,  img: "/assets/vehicle-camry-exterior.webp", interior: "/assets/vehicle-camry-interior.webp", alt: "Black Toyota Camry exterior", interiorAlt: "Toyota Camry interior" },
  { id: "staria",  name: "Hyundai Staria", desc: "Family van — most popular", passengers: 9,  bags: 9,  img: "/assets/vehicle-staria-exterior.webp", interior: "/assets/vehicle-staria-interior.webp", alt: "White Hyundai Staria exterior", interiorAlt: "Hyundai Staria interior" },
  { id: "h1",      name: "Hyundai H-1",    desc: "Spacious family van",       passengers: 9,  bags: 9,  img: "/assets/vehicle-h1-exterior.webp", interior: "/assets/vehicle-h1-interior.webp", alt: "Black Hyundai H-1 exterior", interiorAlt: "Hyundai H-1 interior" },
  { id: "hiace",   name: "Toyota HiAce",   desc: "Large group van",           passengers: 11, bags: 11, img: "/assets/vehicle-hiace-exterior.webp", interior: "/assets/vehicle-hiace-interior.webp", alt: "Silver Toyota HiAce exterior", interiorAlt: "Toyota HiAce interior" },
  { id: "coaster", name: "Toyota Coaster", desc: "Minibus for big groups",    passengers: 22, bags: 22, img: "/assets/vehicle-coaster-exterior.webp", interior: "/assets/vehicle-coaster-interior.webp", alt: "White Toyota Coaster exterior", interiorAlt: "Toyota Coaster interior" },
  { id: "yukon",   name: "GMC Yukon",      desc: "VIP luxury SUV",            passengers: 7,  bags: 7,  img: "/assets/vehicle-yukon-exterior.webp", interior: "/assets/vehicle-yukon-interior.webp", alt: "GMC Yukon exterior", interiorAlt: "GMC Yukon interior" }
];

/* prices[vehicleId] in SAR per vehicle — Aji's confirmed rates */
const ROUTES = [
  { id: "jed-mak",     from: "Jeddah Airport", to: "Makkah",         sub: "Airport pickup", prices: { camry: 250, staria: 300, h1: 275, hiace: 350, coaster: 500, yukon: 500 } },
  /* Proposed rates quoted to Aji 2026-12-30 — awaiting his approval, not live yet:
     jed-mad, jedcity-mak, mak-jedcity, mak-madapt, mad-jed, madapt-mak */
  { id: "jed-mad",     from: "Jeddah Airport", to: "Madinah",        sub: "Airport pickup", prices: { camry: 450, staria: 550, h1: 500, hiace: 600, coaster: 850, yukon: 900 } },
  { id: "jedcity-mak", from: "Jeddah City",    to: "Makkah",         sub: "City pickup", prices: { camry: 200, staria: 250, h1: 225, hiace: 300, coaster: 450, yukon: 450 } },
  { id: "hajj-mak",    from: "Hajj Terminal",  to: "Makkah",         sub: "Hajj Terminal pickup", prices: { camry: 350, staria: 370, h1: 370, hiace: 400, coaster: 600, yukon: 600 } },
  { id: "mak-jed",     from: "Makkah",         to: "Jeddah Airport", sub: "Airport drop-off", prices: { camry: 200, staria: 250, h1: 200, hiace: 250, coaster: 450, yukon: 400 } },
  { id: "mak-jedcity", from: "Makkah",         to: "Jeddah City",    sub: "City drop-off", prices: { camry: 150, staria: 200, h1: 175, hiace: 225, coaster: 400, yukon: 350 } },
  { id: "mak-mad",     from: "Makkah",         to: "Madinah",        sub: "Both ways — same rate each way", prices: { camry: 399, staria: 500, h1: 450, hiace: 550, coaster: 800, yukon: 850 } },
  { id: "mak-madapt",  from: "Makkah",         to: "Madinah Airport", sub: "Airport drop-off", prices: { camry: 450, staria: 550, h1: 500, hiace: 600, coaster: 850, yukon: 900 } },
  { id: "mad-jed",     from: "Madinah",        to: "Jeddah Airport", sub: "Airport drop-off", prices: { camry: 400, staria: 500, h1: 450, hiace: 550, coaster: 800, yukon: 850 } },
  { id: "madapt-mak",  from: "Madinah Airport", to: "Makkah",        sub: "Airport pickup", prices: { camry: 450, staria: 550, h1: 500, hiace: 600, coaster: 850, yukon: 900 } },
  { id: "mak-ziyarat", from: "Makkah Ziyarat", to: "Full tour",      sub: "12 places — see Ziyarat page", prices: { camry: 200, staria: 250, h1: 230, hiace: 300, coaster: 450, yukon: 450 } },
  { id: "mad-ziyarat", from: "Madinah Ziyarat", to: "Full tour",     sub: "9 places · 3–4 hours", prices: { camry: 200, staria: 250, h1: 230, hiace: 300, coaster: 450, yukon: 450 } },
  { id: "taif",        from: "Taif Ziyarat",   to: "Full tour",      sub: "5 places — see Ziyarat page", prices: { camry: 400, staria: 400, h1: 400, hiace: 500, coaster: 600, yukon: 700 } },
  { id: "badr",        from: "Madinah",        to: "Badr Ziyarat",   sub: "5 places — see Ziyarat page", prices: { camry: 300, staria: 400, h1: 400, hiace: 500, coaster: 600, yukon: 600 } },
  { id: "madapt-hotel", from: "Madinah Airport", to: "Hotel",        sub: "Airport pickup", prices: { camry: 200, staria: 250, h1: 200, hiace: 250, coaster: 350, yukon: 350 } },
  { id: "hotel-madapt", from: "Madinah Hotel",  to: "Airport",       sub: "Airport drop-off", prices: { camry: 150, staria: 200, h1: 150, hiace: 200, coaster: 300, yukon: 300 } }
];

const state = { vehicle: "camry", route: "jed-mak", routeSet: false, step: 1, trip: "oneway", passengers: 2 };
const params = new URLSearchParams(location.search);
if (VEHICLES.some(v => v.id === params.get("vehicle"))) state.vehicle = params.get("vehicle");
if (ROUTES.some(r => r.id === params.get("route"))) { state.route = params.get("route"); state.routeSet = true; }
if (params.get("trip") === "round") state.trip = "round";
const requestedPassengers = parseInt(params.get("passengers"), 10);
if (requestedPassengers >= 1 && requestedPassengers <= 22) state.passengers = requestedPassengers;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const vehicle = () => VEHICLES.find(v => v.id === state.vehicle);
const route = () => ROUTES.find(r => r.id === state.route);
const isRoundTrip = () => state.trip === "round";
const tripLabel = () => isRoundTrip() ? "Round Trip" : "One Way";
const fareFor = (r, vehicleId) => r.prices[vehicleId] * (isRoundTrip() ? 2 : 1);
const price = () => fareFor(route(), state.vehicle);
const routeLabel = r => r.to === "Full tour" ? r.from : `${r.from} → ${r.to}`;

const ICONS = {
  users: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 19a4 4 0 0 0-8 0M12 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 12 11ZM19 19a3.4 3.4 0 0 0-2.6-3.3M16.4 5a3.2 3.2 0 0 1 0 5.9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2L5 8ZM9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.4-6.5-10.4A6.5 6.5 0 0 1 12 4a6.5 6.5 0 0 1 6.5 6.6C18.5 15.6 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10.4" r="2.3" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
const capLine = v => `<span>${ICONS.users}${v.passengers} passengers</span><span>${ICONS.bag}${v.bags} bags</span>`;

/* ---------- render: vehicles ---------- */
function renderVehicles() {
  $("#vehicleGrid")?.removeAttribute("aria-busy");
  const note = $("#vehicleNote");
  if (note) note.textContent = state.routeSet ? `${tripLabel()} fixed rates for ${routeLabel(route())} — whole car, not per person.${isRoundTrip() ? " Round Trip fare is double the one-way fare." : ""}` : "Select From and To first — vehicle rates appear only after your route is selected.";
  $("#vehicleGrid").innerHTML = VEHICLES.map(v => `
    <button type="button" class="vehicle-card${v.id === state.vehicle ? " is-selected" : ""}" data-vehicle="${v.id}" data-tilt-card role="radio" aria-checked="${v.id === state.vehicle}">
      <span class="check">${ICONS.check}</span>
      <span class="vehicle-photo"><img src="${v.img}" alt="${v.alt}" loading="lazy" decoding="async"></span>
      <span class="vehicle-body">
        <span class="vehicle-name">${v.name}</span>
        <span class="vehicle-desc" style="display:block">${v.desc}</span>
        <span class="vehicle-cap">${capLine(v)}</span>
        ${state.routeSet ? `<span class="vehicle-price"><strong>${fareFor(route(), v.id)} SAR</strong><small>${routeLabel(route())} · ${tripLabel()} fixed rate</small></span>` : ""}
      </span>
    </button>`).join("");
  $$("#vehicleGrid .vehicle-card").forEach(card =>
    card.addEventListener("click", () => { state.vehicle = card.dataset.vehicle; renderVehicles(); renderRoutes(); renderSummary(); fillCounts(); }));
}

/* ---------- render: routes ---------- */
function renderRoutes() {
  if (!$("#routeList")) return;
  $("#routeNote").textContent = state.routeSet ? `${tripLabel()} fixed rate for the selected route and ${vehicle().name} — whole car, not per person.` : "Select a route first — its rate appears only after selection.";
  $("#routeList").innerHTML = ROUTES.map(r => `
    <button type="button" class="route-card${state.routeSet && r.id === state.route ? " is-selected" : ""}" data-route="${r.id}" role="radio" aria-checked="${state.routeSet && r.id === state.route}">
      <span class="route-icon">${ICONS.pin}</span>
      <span class="route-text">
        <span class="route-name" style="display:block">${routeLabel(r)}</span>
        <span class="route-sub" style="display:block">${r.sub}</span>
      </span>
      ${state.routeSet && r.id === state.route ? `<span class="route-price"><strong>${fareFor(r, state.vehicle)} SAR</strong><small>${tripLabel().toUpperCase()} FIXED RATE</small></span>` : `<span class="route-price route-price-hidden"><strong>Select route</strong><small>RATE AFTER SELECTION</small></span>`}
    </button>`).join("");
  $$("#routeList .route-card").forEach(card =>
    card.addEventListener("click", () => { state.route = card.dataset.route; state.routeSet = true; renderRoutes(); renderVehicles(); renderSummary(); }));
}

/* ---------- render: summary + counts ---------- */
function renderSummary() {
  if (!$("#summaryBox")) return;
  if (!state.routeSet) {
    $("#summaryBox").innerHTML = `<div class="summary-main"><strong>${vehicle().name}</strong> · ${vehicle().passengers} passengers · ${vehicle().bags} bags<br><span class="summary-route">Select From and To to see the rate</span></div>`;
    if ($("#whatsappBtnLabel")) $("#whatsappBtnLabel").textContent = "Book on WhatsApp";
    return;
  }
  $("#summaryBox").innerHTML = `
    <div class="summary-main">
      <strong>${vehicle().name}</strong> · ${vehicle().passengers} passengers · ${vehicle().bags} bags<br>
      <span class="summary-route">${routeLabel(route())} · ${tripLabel()}</span>
    </div>
    <div class="summary-price"><strong>${price()} SAR</strong><small>${tripLabel()} fixed rate${isRoundTrip() ? " (double one-way)" : ""} · pay on arrival</small></div>`;
  $("#whatsappBtnLabel").textContent = `Book on WhatsApp — ${price()} SAR (${tripLabel()})`;
}
function fillCounts() {
  const v = vehicle();
  const p = $("#fPassengers"), b = $("#fBags");
  if (!p || !b) return;
  /* Keep the passenger count chosen on the homepage even while a smaller
     vehicle is selected; validation asks for a bigger vehicle instead of
     silently changing the customer's number. */
  const pv = Math.max(1, Math.min(parseInt(p.value) || state.passengers || 2, 22));
  state.passengers = pv;
  const bv = Math.min(parseInt(b.value) || 2, v.bags);
  p.innerHTML = Array.from({ length: Math.max(v.passengers, pv) }, (_, i) => `<option value="${i + 1}"${i + 1 === pv ? " selected" : ""}>${i + 1}</option>`).join("");
  p.value = String(pv);
  b.innerHTML = Array.from({ length: v.bags + 1 }, (_, i) => `<option value="${i}"${i === bv ? " selected" : ""}>${i}</option>`).join("");
}

/* ---------- steps ---------- */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function goStep(n, scroll = true) {
  const previous = state.step;
  state.step = n;
  $$("[data-step-panel]").forEach(p => {
    const active = +p.dataset.stepPanel === n;
    p.classList.toggle("is-active", active);
    p.classList.toggle("from-right", active && n > previous);
    p.classList.toggle("from-left", active && n < previous);
  });
  $$("[data-step-tab]").forEach(t => {
    const s = +t.dataset.stepTab;
    t.classList.toggle("is-active", s === n);
    t.classList.toggle("is-done", s < n);
  });
  const bk = $("#booking"); if (bk && scroll) bk.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
}

function runButtonProgress(button, done, delay = 460) {
  if (!button || prefersReducedMotion || button.classList.contains("is-progressing")) {
    if (button?.classList.contains("is-progressing")) return;
    done();
    return;
  }
  if (!button.querySelector(".btn-progress-fill")) {
    const fill = document.createElement("span");
    fill.className = "btn-progress-fill";
    fill.setAttribute("aria-hidden", "true");
    button.prepend(fill);
  }
  button.classList.add("is-progressing");
  button.setAttribute("aria-busy", "true");
  window.setTimeout(() => {
    button.classList.remove("is-progressing");
    button.classList.add("is-progress-done");
    button.removeAttribute("aria-busy");
    done();
    window.setTimeout(() => button.classList.remove("is-progress-done"), 520);
  }, delay);
}

function showVehicleSkeleton() {
  const grid = $("#vehicleGrid");
  if (!grid || prefersReducedMotion) return;
  grid.setAttribute("aria-busy", "true");
  grid.innerHTML = Array.from({ length: 6 }, () => `
    <div class="vehicle-skeleton" aria-hidden="true">
      <span class="skeleton-photo"></span>
      <span class="skeleton-line skeleton-line-wide"></span>
      <span class="skeleton-line"></span>
      <span class="skeleton-line skeleton-line-price"></span>
    </div>`).join("");
}

$$("[data-next]").forEach(b => b.addEventListener("click", () =>
  runButtonProgress(b, () => goStep(+b.dataset.next))));
$$("[data-back]").forEach(b => b.addEventListener("click", () => goStep(+b.dataset.back)));

/* ---------- fleet + popular routes ---------- */
const FAVOURITE_KEY = "bab-al-haramain-favourite-vehicles";
function favouriteVehicles() {
  /* Security (20-point checklist): browser storage holds only
     favourite vehicle ids — never tokens/secrets — and stored
     values are validated against the known vehicle list, so
     tampered storage cannot inject markup or unknown ids. */
  try {
    const stored = JSON.parse(localStorage.getItem(FAVOURITE_KEY) || "[]");
    if (!Array.isArray(stored)) return new Set();
    return new Set(stored.filter(id => VEHICLES.some(v => v.id === id)));
  } catch { return new Set(); }
}
function renderFleet() {
  const favourites = favouriteVehicles();
  $("#fleetGrid").innerHTML = VEHICLES.map(v => `
    <article class="fleet-card" data-tilt-card>
      <button type="button" class="liquid-heart${favourites.has(v.id) ? " is-favourite" : ""}" data-favourite="${v.id}" aria-pressed="${favourites.has(v.id)}" aria-label="${favourites.has(v.id) ? "Remove" : "Save"} ${v.name} as favourite">
        <span class="liquid-heart-shape" aria-hidden="true"><span class="liquid-heart-fill"></span><span class="liquid-heart-wave"></span></span>
        <span class="liquid-heart-drops" aria-hidden="true"><i></i><i></i><i></i></span>
      </button>
      <div class="fleet-photo vehicle-photo-pair"><figure><img src="${v.img}" alt="${v.alt}" loading="lazy" decoding="async"><figcaption>Exterior</figcaption></figure><figure><img src="${v.interior}" alt="${v.interiorAlt}" loading="lazy" decoding="async"><figcaption>Interior</figcaption></figure></div>
      <div class="fleet-body">
        <h3 class="fleet-name">${v.name}</h3>
        <p class="fleet-desc">${v.desc}</p>
        <div class="fleet-cap">${capLine(v)}</div><p class="vehicle-features">Air-conditioned · Private vehicle · Whole car</p><p class="vehicle-detail">${v.passengers <= 4 ? "Best for a couple or small family." : v.passengers <= 7 ? "Best for a family wanting extra comfort." : v.passengers <= 9 ? "Best for a family with luggage." : v.passengers <= 11 ? "Best for a larger family or group." : "Best for a big group travelling together."}</p><p class="vehicle-detail">Rate appears after you select From and To.</p>
        <a class="btn btn-gold btn-small fleet-book" href="/book?vehicle=${v.id}">Book ${v.name.split(" ").pop()}</a>
      </div>
    </article>`).join("");
  $$("[data-book-vehicle]").forEach(b => b.addEventListener("click", () => {
    state.vehicle = b.dataset.bookVehicle;
    renderVehicles(); renderRoutes(); renderSummary(); fillCounts(); goStep(1);
  }));
  $$("[data-favourite]").forEach(button => button.addEventListener("click", () => {
    const favourites = favouriteVehicles();
    const id = button.dataset.favourite;
    const vehicleName = VEHICLES.find(v => v.id === id)?.name || "Vehicle";
    if (favourites.has(id)) favourites.delete(id); else favourites.add(id);
    try { localStorage.setItem(FAVOURITE_KEY, JSON.stringify([...favourites])); } catch {}
    const active = favourites.has(id);
    button.classList.toggle("is-favourite", active);
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-label", `${active ? "Remove" : "Save"} ${vehicleName} as favourite`);
    button.classList.remove("is-popping");
    void button.offsetWidth;
    button.classList.add("is-popping");
  }));
}

/* ---------- vehicles carousel (home + Vehicles page) ---------- */
function vehicleSlide(v){
  return `<article class="vehicle-slide" data-vehicle-slide="${v.id}">
    <div class="vehicle-slide-photo vehicle-photo-pair"><figure><img src="${v.img}" alt="${v.alt}" loading="lazy" decoding="async"><figcaption>Exterior</figcaption></figure><figure><img src="${v.interior}" alt="${v.interiorAlt}" loading="lazy" decoding="async"><figcaption>Interior</figcaption></figure></div>
    <div class="vehicle-slide-body">
      <h3>${v.name}</h3><p>${v.desc}</p>
      <div class="fleet-cap">${capLine(v)}</div>
      <p class="vehicle-features">Air-conditioned · Private vehicle · Comfortable ride</p><p class="vehicle-detail">Select From and To to see this vehicle’s rate.</p>
      <a class="btn btn-gold btn-small" href="/book?vehicle=${v.id}">Book ${v.name}</a>
    </div></article>`;
}
function initVehicleCarousels(){
  $$("[data-vehicle-carousel]").forEach(wrap=>{
    const track=$("[data-carousel-track]",wrap), dots=$("[data-carousel-dots]",wrap);
    if(!track||track.dataset.ready) return; track.dataset.ready="1";
    track.innerHTML=VEHICLES.map(v=>vehicleSlide(v)).join("");
    if(dots) dots.innerHTML=VEHICLES.map((v,i)=>`<button type="button" data-carousel-dot="${i}" aria-label="Show ${v.name}"></button>`).join("");
    const slides=$$(".vehicle-slide",track);
    const go=i=>{const n=Math.max(0,Math.min(slides.length-1,i));slides[n].scrollIntoView({behavior:prefersReducedMotion?"auto":"smooth",inline:"start",block:"nearest"});};
    const current=()=>{let best=0,d=1e9;slides.forEach((el,i)=>{const x=Math.abs(el.offsetLeft-track.scrollLeft);if(x<d){d=x;best=i;}});return best;};
    const sync=()=>{const c=current();$$("[data-carousel-dot]",wrap).forEach((d,i)=>{d.classList.toggle("is-active",i===c);d.setAttribute("aria-current",String(i===c));});};
    $("[data-carousel-prev]",wrap)?.addEventListener("click",()=>go(current()-1));
    $("[data-carousel-next]",wrap)?.addEventListener("click",()=>go(current()+1));
    $$("[data-carousel-dot]",wrap).forEach(d=>d.addEventListener("click",()=>go(+d.dataset.carouselDot)));
    track.addEventListener("scroll",()=>requestAnimationFrame(sync),{passive:true});
    sync();
  });
}
const ROUTE_PAGES = {
  "jed-mak": "/jeddah-airport-to-makkah",
  "jed-mad": "/jeddah-airport-to-madinah",
  "mak-jed": "/makkah-to-jeddah-airport",
  "mak-mad": "/makkah-to-madinah",
  "mad-jed": "/madinah-to-jeddah-airport",
  "mak-ziyarat": "/makkah-ziyarat-tour",
  "mad-ziyarat": "/madinah-ziyarat-tour",
  "taif": "/taif-ziyarat-tour",
  "badr": "/badr-ziyarat-tour"
};
function routeRow(r) {
  return `<a class="route-row" href="${ROUTE_PAGES[r.id] || `/book?route=${r.id}`}">
      <span class="route-icon">${ICONS.pin}</span>
      <span class="route-row-name">${routeLabel(r)}<small>${r.sub}</small></span>
      <span class="route-row-price route-row-select"><strong>View route</strong><small style="display:block;color:var(--muted);font-size:11px;letter-spacing:.06em">RATES AFTER SELECTION</small></span>
      <span class="route-row-arrow">${ICONS.arrow}</span>
    </a>`;
}
function renderPopular() {
  const el = $("#popularRoutes"); if (!el) return;
  el.innerHTML = ["jed-mak","mak-mad","mak-ziyarat","mad-ziyarat"].map(id => routeRow(ROUTES.find(r => r.id === id))).join("");
}
function renderFullRates(selectedId = "") {
  const el = $("#fullRates"); if (!el) return;
  const selected = ROUTES.find(r => r.id === selectedId);
  const cards = ROUTES.map(r => `
    <article class="route-choice-card${selected?.id === r.id ? " is-selected" : ""}" data-route-choice="${r.id}">
      <div><h3>${routeLabel(r)}</h3><p>${r.sub}</p></div>
      <div class="route-choice-actions">
        ${ROUTE_PAGES[r.id] ? `<a class="btn btn-outline btn-small" href="${ROUTE_PAGES[r.id]}">Route page</a>` : ""}
        <button class="btn btn-gold btn-small" type="button" data-select-route="${r.id}">${selected?.id === r.id ? "Route selected" : "Select route"}</button>
      </div>
    </article>`).join("");
  const detail = selected ? `
    <section class="selected-route-rates" id="selectedRouteRates" aria-live="polite">
      <p class="section-kicker">SELECTED ROUTE</p>
      <h2>${routeLabel(selected)}</h2>
      <p>One-way fixed rates for the whole vehicle, not per person. Round Trip is double the one-way rate.</p>
      <div class="selected-rate-grid">
        ${VEHICLES.map(v => `<a class="selected-rate-card" href="/book?vehicle=${v.id}&route=${selected.id}">
          <img src="${v.img}" alt="${v.alt}" loading="lazy" decoding="async">
          <span><strong>${v.name}</strong><small>${v.passengers} passengers · ${v.bags} bags</small></span>
          <b>${selected.prices[v.id]} SAR</b>
        </a>`).join("")}
      </div>
    </section>` : `<p class="route-select-note" id="routeSelectNote">Select a route above to see vehicle rates. No rates are shown before a route is selected.</p>`;
  el.innerHTML = `<div class="route-choice-grid">${cards}</div>${detail}`;
  $$("[data-select-route]", el).forEach(button => button.addEventListener("click", () => {
    renderFullRates(button.dataset.selectRoute);
    $("#selectedRouteRates")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
  }));
}

/* ---------- WhatsApp booking ---------- */
const bookingForm = $("#bookingForm");

/* Security: strip control chars and markup from free text before it is
   placed in the WhatsApp message; cap lengths. Client-side only — there
   is no server, so this guards message formatting, not a backend. */
const cleanText = (value, max) => String(value || "")
  .replace(/[\u0000-\u001F\u007F<>`]/g, " ")
  .replace(/\s+/g, " ").trim().slice(0, max);

if (bookingForm) bookingForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = cleanText($("#fName").value, 80);
  const pickup = cleanText($("#fPickup").value, 200), dropoff = cleanText($("#fDropoff").value, 200);
  const phone = cleanText($("#fPhone").value, 20);
  const flight = cleanText($("#fFlight")?.value, 40);
  const passengers = parseInt($("#fPassengers").value, 10);
  const bags = parseInt($("#fBags").value, 10);
  const date = $("#fDate").value, time = $("#fTime").value;
  const err = $("#formError");
  const missing = [];
  if (!state.routeSet) missing.push("From and To route");
  if (!name) missing.push("your name");
  if (!pickup) missing.push("pickup point address");
  if (!dropoff) missing.push("drop point address");
  const phoneDigits = phone.replace(/\D/g, "");
  if (!/^[+0-9][0-9 ()-]*$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) missing.push("a valid phone number");
  if (!passengers || passengers < 1) missing.push("number of passengers");
  if (!date) missing.push("date");
  if (!time) missing.push("time");
  if (Number.isNaN(bags) || bags < 0) missing.push("number of bags");
  let problem = "";
  if (!missing.length && passengers > vehicle().passengers) problem = `The ${vehicle().name} takes up to ${vehicle().passengers} passengers. Please choose a bigger vehicle or fewer passengers.`;
  if (!missing.length && !problem && bags > vehicle().bags) problem = `The ${vehicle().name} takes up to ${vehicle().bags} bags. Please choose a bigger vehicle or fewer bags.`;
  if (!missing.length && !problem) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const chosen = new Date(date + "T00:00:00");
    const horizon = new Date(today); horizon.setFullYear(horizon.getFullYear() + 2);
    if (Number.isNaN(chosen.getTime())) problem = "Please choose a valid date.";
    else if (chosen < today) problem = "Please choose a date that is not in the past.";
    else if (chosen > horizon) problem = "Please choose a date within the next two years.";
    else if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) problem = "Please choose a valid time.";
  }
  if (missing.length || problem) {
    err.textContent = problem || `Please add ${missing.join(", ")} so we can confirm your booking.`;
    err.hidden = false;
    err.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  err.hidden = true;
  const niceDate = new Date(date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const lines = [
    "Assalamu alaikum, I would like to book a ride with باب الحرمين عمرہ ٹیکسی.",
    "",
    `Trip type: ${tripLabel()}`,
    `Route: ${routeLabel(route())}`,
    `Vehicle: ${vehicle().name}`,
    `Rate: ${price()} SAR (${tripLabel()} fixed rate${isRoundTrip() ? " — double the one-way fare" : ""} — please confirm)`,
    "",
    `Name: ${name}`,
    `Pickup point address: ${pickup}`,
    `Drop point address: ${dropoff}`,
    `Phone number: ${phone}`,
    ...(flight ? [`Flight number: ${flight}`] : []),
    `Number of passengers: ${passengers}`,
    `Date: ${niceDate}`,
    `Time: ${time}`,
    `Number of bags: ${bags}`,
    "",
    "Payment: on arrival, as shown on the website. Please confirm my booking and reply with the driver name, driver phone number, vehicle and vehicle plate number. Jazakumullah khairan."
  ];
  const submitButton = bookingForm.querySelector('button[type="submit"]');
  if (submitButton && !prefersReducedMotion) {
    if (!submitButton.querySelector(".btn-progress-fill")) {
      const fill = document.createElement("span");
      fill.className = "btn-progress-fill";
      fill.setAttribute("aria-hidden", "true");
      submitButton.prepend(fill);
    }
    submitButton.classList.add("is-progressing");
    submitButton.setAttribute("aria-busy", "true");
    $("#whatsappBtnLabel").textContent = "Opening WhatsApp…";
    window.setTimeout(() => {
      submitButton.classList.remove("is-progressing");
      submitButton.removeAttribute("aria-busy");
      renderSummary();
    }, 900);
  }
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
});

/* ---------- destinations: From/To pickers (home + book step 1) ----------
   Single source of truth. Every pair offered maps to a route in ROUTES
   above, so Next always works and vehicle rates always exist.
   The To list is rebuilt from the chosen From, so a customer can never
   pick a combination with no fixed rate. Makkah<->Madinah is one route
   ("both ways — same rate each way"), offered in both directions. */
const DESTINATION_PAIRS = [
  { from: "Jeddah Airport",  to: "Makkah",          routeId: "jed-mak" },
  { from: "Jeddah Airport",  to: "Madinah",         routeId: "jed-mad" },
  { from: "Jeddah City",     to: "Makkah",          routeId: "jedcity-mak" },
  { from: "Hajj Terminal",   to: "Makkah",          routeId: "hajj-mak" },
  { from: "Makkah",          to: "Jeddah Airport",  routeId: "mak-jed" },
  { from: "Makkah",          to: "Jeddah City",     routeId: "mak-jedcity" },
  { from: "Makkah",          to: "Madinah",         routeId: "mak-mad" },
  { from: "Makkah",          to: "Madinah Airport", routeId: "mak-madapt" },
  { from: "Madinah",         to: "Makkah",          routeId: "mak-mad" },
  { from: "Madinah",         to: "Jeddah Airport",  routeId: "mad-jed" },
  { from: "Makkah",          to: "Makkah Ziyarat",  routeId: "mak-ziyarat" },
  { from: "Madinah",         to: "Madinah Ziyarat", routeId: "mad-ziyarat" },
  { from: "Makkah",          to: "Taif Ziyarat",    routeId: "taif" },
  { from: "Madinah",         to: "Badr Ziyarat",    routeId: "badr" },
  { from: "Madinah Airport", to: "Madinah Hotel",   routeId: "madapt-hotel" },
  { from: "Madinah Airport", to: "Makkah",          routeId: "madapt-mak" },
  { from: "Madinah Hotel",   to: "Madinah Airport", routeId: "hotel-madapt" }
];
const FROM_PLACES = [...new Set(DESTINATION_PAIRS.map(p => p.from))];
const pairsFrom = from => DESTINATION_PAIRS.filter(p => p.from === from);
const pairFor = (from, to) => DESTINATION_PAIRS.find(p => p.from === from && p.to === to);

function fillOptions(el, values, selected, placeholder = "") {
  el.innerHTML = (placeholder ? `<option value=""${selected ? "" : " selected"} disabled>${placeholder}</option>` : "") +
    values.map(v => `<option value="${v}"${v === selected ? " selected" : ""}>${v}</option>`).join("");
  el.value = selected || "";
}

/* Wires a From/To pair. No route is selected until the customer chooses
   both From and To, unless initialRouteId came from a route-specific link. */
function initDestinationPicker(fromEl, toEl, initialRouteId, onChange) {
  if (!fromEl || !toEl) return;
  const initial = DESTINATION_PAIRS.find(p => p.routeId === initialRouteId);
  fillOptions(fromEl, FROM_PLACES, initial?.from || "", "Select From");
  const syncTo = (keepTo) => {
    if (!fromEl.value) {
      fillOptions(toEl, [], "", "Select To");
      onChange(null);
      return;
    }
    const options = pairsFrom(fromEl.value);
    const chosen = options.find(p => p.to === keepTo);
    fillOptions(toEl, options.map(p => p.to), chosen?.to || "", "Select To");
    onChange(chosen || null);
  };
  fromEl.addEventListener("change", () => syncTo(""));
  toEl.addEventListener("change", () => onChange(pairFor(fromEl.value, toEl.value) || null));
  if (initial) syncTo(initial.to); else syncTo("");
}

function destinationNote(pair) {
  return `${pair.from} \u2192 ${pair.to} \u00b7 fixed rates for every vehicle on the next step.`;
}

/* home hero */
(function initHeroBook() {
  const btn = $("#heroBookBtn"), msg = $("#heroBookMsg");
  const menuToggle = $("#menuToggle"), mainNav = $("#mainNav");
  menuToggle?.addEventListener("click", () => {
    const open = mainNav?.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(open)));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  if (!btn) return;
  let trip = "oneway", routeId = "";
  const syncHref = () => {
    const q = new URLSearchParams({ trip });
    if (routeId) q.set("route", routeId);
    const vehicleId = $("#heroVehicle")?.value;
    const date = $("#heroDate")?.value;
    const passengers = $("#heroPassengers")?.value;
    if (vehicleId) q.set("vehicle", vehicleId);
    if (date) q.set("date", date);
    if (passengers) q.set("passengers", passengers);
    btn.href = routeId ? `/book?${q.toString()}` : "#";
    btn.setAttribute("aria-disabled", String(!routeId));
    btn.classList.toggle("is-disabled", !routeId);
  };
  $$(".trip-tab").forEach(tab => tab.addEventListener("click", () => {
    trip = tab.dataset.trip === "Round Trip" ? "round" : "oneway";
    $$(".trip-tab").forEach(t => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
    syncHref();
  }));
  ["#heroVehicle", "#heroDate", "#heroPassengers"].forEach(sel => {
    $(sel)?.addEventListener("change", syncHref);
    $(sel)?.addEventListener("input", syncHref);
  });
  const heroDate = $("#heroDate");
  if (heroDate) heroDate.min = new Date().toISOString().slice(0, 10);
  initDestinationPicker($("#heroFrom"), $("#heroTo"), "", pair => {
    routeId = pair?.routeId || "";
    syncHref();
    if (msg) {
      msg.textContent = pair ? destinationNote(pair) : "Select From and To first — vehicle rates will appear after your route is selected.";
      msg.hidden = false;
    }
  });
  btn.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (!routeId) {
      if (msg) { msg.textContent = "Please select From and To first."; msg.hidden = false; }
      $("#heroFrom")?.focus();
      return;
    }
    syncHref(); /* read the final homepage values at tap time */
    runButtonProgress(btn, () => { window.location.href = btn.href; }, 420);
  });
})();

/* booking step 1 */
function initDestinationStep() {
  $$("[data-book-trip]").forEach(tab=>{
    const sync=()=>{const active=(tab.dataset.bookTrip==="round")===isRoundTrip();tab.classList.toggle("is-active",active);tab.setAttribute("aria-selected",String(active));};
    sync();
    tab.addEventListener("click",()=>{state.trip=tab.dataset.bookTrip==="round"?"round":"oneway";$$("[data-book-trip]").forEach(t=>{const a=t===tab;t.classList.toggle("is-active",a);t.setAttribute("aria-selected",String(a));});renderVehicles();renderRoutes();renderSummary();});
  });
  const nextBtn = $("#destNext"), msg = $("#destMsg");
  if (!nextBtn) return;
  initDestinationPicker($("#bookFrom"), $("#bookTo"), state.routeSet ? state.route : "", pair => {
    state.routeSet = Boolean(pair);
    if (pair) state.route = pair.routeId;
    nextBtn.disabled = !pair;
    nextBtn.setAttribute("aria-disabled", String(!pair));
    if (msg) {
      msg.textContent = pair ? destinationNote(pair) : "Select From and To first — vehicle rates appear on the next step.";
      msg.hidden = false;
    }
    renderVehicles(); renderRoutes(); renderSummary();
  });
  nextBtn.addEventListener("click", () => {
    if (!state.routeSet) return;
    if (prefersReducedMotion) { renderVehicles(); goStep(2); return; }
    showVehicleSkeleton();
    runButtonProgress(nextBtn, () => {
      goStep(2);
      window.setTimeout(renderVehicles, 360);
    }, 420);
  });
}

/* ---------- misc / page init ---------- */
const waChat = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent("Assalamu alaikum, I have a question about booking with باب الحرمين عمرہ ٹیکسی.")}`;
const floatBtn = $("#floatWhatsapp");
if (floatBtn) floatBtn.href = waChat;
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
const dateEl = $("#fDate");
if (dateEl) {
  dateEl.min = new Date().toISOString().slice(0, 10);
  const homeDate = params.get("date");
  if (homeDate && /^\d{4}-\d{2}-\d{2}$/.test(homeDate) && homeDate >= dateEl.min) dateEl.value = homeDate;
}

if ($("#vehicleGrid")) {
  renderVehicles(); renderRoutes(); renderSummary(); fillCounts();
  $("#fPassengers")?.addEventListener("change", event => { state.passengers = parseInt(event.target.value, 10) || state.passengers; });
  const routePreselected = state.routeSet;
  initDestinationStep();
  goStep(routePreselected ? 2 : 1, false);
}
if ($("#fleetGrid")) renderFleet();
initVehicleCarousels();
renderPopular();
renderFullRates();

/* ziyarat tour tabs */
$$("[data-tour-tab]").forEach(tab => tab.addEventListener("click", () => {
  $$("[data-tour-tab]").forEach(t => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", t === tab); });
  $$("[data-tour-panel]").forEach(p => p.classList.toggle("is-active", p.dataset.tourPanel === tab.dataset.tourTab));
}));
const tourParam = params.get("tour");
if (tourParam) { const t = $(`[data-tour-tab="${tourParam}"]`); if (t) t.click(); }


/* ---------- professional transitions (reel adaptations) ---------- */
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 900px)");

/* Tab pill glide: main navigation + Ziyarat tour tabs. */
function initPillTabs(containerSelector, tabSelector, pillClass, storageKey = "") {
  const container = $(containerSelector);
  if (!container) return;
  const tabs = $$(tabSelector, container);
  if (!tabs.length) return;
  const pill = document.createElement("span");
  pill.className = pillClass;
  pill.setAttribute("aria-hidden", "true");
  container.prepend(pill);
  container.classList.add("has-pill");
  const activeTab = () => tabs.find(tab => tab.classList.contains("is-active")) || tabs[0];
  const movePill = (tab, instant = false) => {
    if (!tab) return;
    if (instant || prefersReducedMotion) pill.classList.add("no-transition");
    pill.style.width = `${tab.offsetWidth}px`;
    pill.style.height = `${tab.offsetHeight}px`;
    pill.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`;
    if (instant || prefersReducedMotion) requestAnimationFrame(() => pill.classList.remove("no-transition"));
  };

  let startTab = activeTab();
  if (storageKey) {
    try {
      const previous = Number(sessionStorage.getItem(storageKey));
      if (Number.isInteger(previous) && tabs[previous] && tabs[previous] !== startTab) {
        movePill(tabs[previous], true);
        requestAnimationFrame(() => requestAnimationFrame(() => movePill(startTab)));
      } else {
        movePill(startTab, true);
      }
    } catch { movePill(startTab, true); }
  } else {
    movePill(startTab, true);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("pointerenter", () => { if (finePointer.matches) movePill(tab); });
    tab.addEventListener("focus", () => movePill(tab));
    tab.addEventListener("click", event => {
      movePill(tab);
      if (!storageKey) {
        requestAnimationFrame(() => movePill(activeTab()));
        return;
      }
      try { sessionStorage.setItem(storageKey, String(index)); } catch {}
      const href = tab.getAttribute("href");
      if (!href || prefersReducedMotion || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      window.setTimeout(() => { window.location.href = href; }, 240);
    });
  });
  container.addEventListener("pointerleave", () => movePill(activeTab()));
  container.addEventListener("focusout", event => {
    if (!container.contains(event.relatedTarget)) movePill(activeTab());
  });
  window.addEventListener("resize", () => movePill(activeTab(), true), { passive: true });
  if (document.fonts?.ready) document.fonts.ready.then(() => movePill(activeTab(), true));
}
initPillTabs(".tab-bar", ".tab", "tab-pill", "bab-al-haramain-previous-tab");
initPillTabs(".tour-tabs", ".tour-tab", "tour-pill");

/* Search expand + origin-aware suggestions + compact squash toggle. */
(function initRateTools() {
  const search = $("#routeSearch");
  const searchButton = $("#routeSearchBtn");
  const input = $("#routeSearchInput");
  const clear = $("#routeSearchClear");
  const suggestions = $("#routeSuggestions");
  const status = $("#routeSearchStatus");
  const tableWrap = $("#fullRates");
  const compactToggle = $("#compactRatesToggle");
  if (!search || !searchButton || !input || !tableWrap) return;

  const rows = () => $$(".route-choice-card", tableWrap);
  const applyFilter = () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    rows().forEach(row => {
      const show = !query || row.textContent.toLowerCase().includes(query);
      row.hidden = !show;
      if (show) visible += 1;
    });
    clear.hidden = !query;
    suggestions.hidden = !search.classList.contains("is-open") || Boolean(query);
    status.textContent = query
      ? (visible ? `${visible} route${visible === 1 ? "" : "s"} found for “${input.value.trim()}”.` : `No route found for “${input.value.trim()}”. Try Makkah, Madinah or Airport.`)
      : "";
  };
  const setSearchOpen = open => {
    search.classList.toggle("is-open", open);
    searchButton.setAttribute("aria-expanded", String(open));
    if (open) {
      const buttonRect = searchButton.getBoundingClientRect();
      const searchRect = search.getBoundingClientRect();
      suggestions.style.transformOrigin = `${buttonRect.left - searchRect.left + buttonRect.width / 2}px 0`;
      suggestions.hidden = Boolean(input.value.trim());
      window.setTimeout(() => input.focus(), prefersReducedMotion ? 0 : 180);
    } else {
      suggestions.hidden = true;
      input.value = "";
      applyFilter();
    }
  };
  searchButton.addEventListener("click", () => setSearchOpen(!search.classList.contains("is-open")));
  input.addEventListener("input", applyFilter);
  input.addEventListener("keydown", event => {
    if (event.key === "Escape") { setSearchOpen(false); searchButton.focus(); }
  });
  clear.addEventListener("click", () => { input.value = ""; applyFilter(); input.focus(); });
  $$("[data-route-query]", suggestions).forEach(button => button.addEventListener("click", () => {
    input.value = button.dataset.routeQuery;
    applyFilter();
    input.focus();
  }));

  if (compactToggle) {
    const setCompact = compact => {
      compactToggle.setAttribute("aria-checked", String(compact));
      tableWrap.classList.toggle("is-compact", compact);
      try { localStorage.setItem("bab-al-haramain-compact-rates", compact ? "1" : "0"); } catch {}
    };
    try { setCompact(localStorage.getItem("bab-al-haramain-compact-rates") === "1"); } catch {}
    compactToggle.addEventListener("click", () => {
      compactToggle.classList.remove("is-squashing");
      void compactToggle.offsetWidth;
      compactToggle.classList.add("is-squashing");
      setCompact(compactToggle.getAttribute("aria-checked") !== "true");
    });
  }
})();

/* Origin-aware FAQ expansion: the answer grows from the tapped point. */
$$(".faq-list details").forEach(details => {
  const summary = $("summary", details);
  const answer = $("p", details);
  if (!summary || !answer) return;
  summary.addEventListener("click", event => {
    const rect = details.getBoundingClientRect();
    const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
    const y = event.clientY ? event.clientY - rect.top : 24;
    answer.style.transformOrigin = `${x}px ${Math.max(0, y - summary.offsetHeight)}px`;
    answer.classList.remove("origin-open");
    void answer.offsetWidth;
    answer.classList.add("origin-open");
  });
});

/* Magnetic primary buttons + velocity tilt, desktop fine-pointer only. */
if (finePointer.matches && !prefersReducedMotion) {
  $$(".btn-large, .header-wa, .fleet-book").forEach(button => {
    button.classList.add("magnetic-btn");
    button.addEventListener("pointermove", event => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      button.style.setProperty("--magnetic-x", `${(x * 7).toFixed(2)}px`);
      button.style.setProperty("--magnetic-y", `${(y * 5 - 2).toFixed(2)}px`);
    });
    button.addEventListener("pointerleave", () => {
      button.style.setProperty("--magnetic-x", "0px");
      button.style.setProperty("--magnetic-y", "0px");
    });
  });

  let lastPointer = null;
  let tiltFrame = 0;
  document.addEventListener("pointermove", event => {
    const card = event.target.closest?.("[data-tilt-card], .service-card, .why-card");
    if (!card) { lastPointer = null; return; }
    const now = performance.now();
    const velocityX = lastPointer ? (event.clientX - lastPointer.x) / Math.max(1, now - lastPointer.time) : 0;
    const velocityY = lastPointer ? (event.clientY - lastPointer.y) / Math.max(1, now - lastPointer.time) : 0;
    lastPointer = { x: event.clientX, y: event.clientY, time: now };
    if (tiltFrame) return;
    tiltFrame = requestAnimationFrame(() => {
      tiltFrame = 0;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = Math.max(-5, Math.min(5, px * 6 + velocityX * 2.2));
      const rotateX = Math.max(-5, Math.min(5, -py * 6 - velocityY * 2.2));
      card.classList.add("velocity-tilt");
      card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
    });
  }, { passive: true });
  document.addEventListener("pointerout", event => {
    const card = event.target.closest?.("[data-tilt-card], .service-card, .why-card");
    if (card && !card.contains(event.relatedTarget)) {
      card.classList.remove("velocity-tilt");
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
      lastPointer = null;
    }
  }, { passive: true });
}

/* Hold to confirm clearing booking details. */
(function initHoldReset() {
  const button = $("#holdReset");
  const status = $("#holdResetStatus");
  const form = $("#bookingForm");
  if (!button || !form) return;
  const holdMs = 900;
  let startedAt = 0;
  let frame = 0;
  let completed = false;
  const setProgress = value => button.style.setProperty("--hold-progress", String(Math.max(0, Math.min(1, value))));
  const cancel = () => {
    if (completed) return;
    cancelAnimationFrame(frame);
    startedAt = 0;
    button.classList.remove("is-holding");
    setProgress(0);
    if (status) status.textContent = "Press and hold if you want to start the details again.";
  };
  const complete = () => {
    completed = true;
    cancelAnimationFrame(frame);
    ["fName", "fPickup", "fDropoff", "fPhone", "fDate", "fTime"].forEach(id => {
      const field = document.getElementById(id);
      if (field) field.value = "";
    });
    fillCounts();
    const error = $("#formError");
    if (error) error.hidden = true;
    button.classList.remove("is-holding");
    button.classList.add("is-complete");
    setProgress(1);
    $(".hold-reset-label", button).textContent = "Details cleared";
    if (status) status.textContent = "Details cleared. Route and vehicle are unchanged.";
    window.setTimeout(() => {
      completed = false;
      button.classList.remove("is-complete");
      $(".hold-reset-label", button).textContent = "Hold to clear details";
      setProgress(0);
    }, 1600);
  };
  const tick = now => {
    const progress = (now - startedAt) / holdMs;
    setProgress(progress);
    if (progress >= 1) complete();
    else frame = requestAnimationFrame(tick);
  };
  const start = event => {
    if (completed || (event.type === "keydown" && event.repeat)) return;
    if (event.type === "keydown" && ![" ", "Enter"].includes(event.key)) return;
    event.preventDefault();
    startedAt = performance.now();
    button.classList.add("is-holding");
    if (status) status.textContent = "Keep holding to clear the details…";
    frame = requestAnimationFrame(tick);
  };
  button.addEventListener("pointerdown", start);
  button.addEventListener("pointerup", cancel);
  button.addEventListener("pointerleave", cancel);
  button.addEventListener("pointercancel", cancel);
  button.addEventListener("keydown", start);
  button.addEventListener("keyup", cancel);
  button.addEventListener("blur", cancel);
  button.addEventListener("contextmenu", event => event.preventDefault());
})();
