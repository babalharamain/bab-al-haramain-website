/* ============================================================
   باب الحرمين — Umrah Transport
   CONFIG: Aji's WhatsApp booking number.
   Rates below are Aji's confirmed rates (new list, 2026-12-30).
   ============================================================ */
const CONFIG = {
  whatsappNumber: "923379248184"
};

const VEHICLES = [
  { id: "camry",   name: "Toyota Camry",   desc: "Comfortable sedan",         passengers: 4,  bags: 4,  img: "assets/camry-black.webp", alt: "Black Toyota Camry sedan" },
  { id: "staria",  name: "Hyundai Staria", desc: "Family van — most popular", passengers: 9,  bags: 9,  img: "assets/staria.jpg",  alt: "White Hyundai Staria family van" },
  { id: "h1",      name: "Hyundai H-1",    desc: "Spacious family van",       passengers: 9,  bags: 9,  img: "assets/h1-black.webp", alt: "Black Hyundai H-1 passenger van" },
  { id: "hiace",   name: "Toyota HiAce",   desc: "Large group van",           passengers: 11, bags: 11, img: "assets/hiace.jpg",   alt: "White Toyota HiAce group van" },
  { id: "coaster", name: "Toyota Coaster", desc: "Minibus for big groups",    passengers: 22, bags: 22, img: "assets/coaster.webp", alt: "White Toyota Coaster minibus" },
  { id: "yukon",   name: "GMC Yukon",      desc: "VIP luxury SUV",            passengers: 7,  bags: 7,  img: "assets/yukon.webp",  alt: "Black GMC Yukon luxury SUV" }
];

/* prices[vehicleId] in SAR per vehicle — Aji's confirmed rates */
const ROUTES = [
  { id: "jed-mak",     from: "Jeddah Airport", to: "Makkah",         sub: "Airport pickup", prices: { camry: 250, staria: 300, h1: 275, hiace: 350, coaster: 500, yukon: 500 } },
  { id: "hajj-mak",    from: "Hajj Terminal",  to: "Makkah",         sub: "Hajj Terminal pickup", prices: { camry: 350, staria: 370, h1: 370, hiace: 400, coaster: 600, yukon: 600 } },
  { id: "mak-jed",     from: "Makkah",         to: "Jeddah Airport", sub: "Airport drop-off", prices: { camry: 200, staria: 250, h1: 200, hiace: 250, coaster: 450, yukon: 400 } },
  { id: "mak-mad",     from: "Makkah",         to: "Madinah",        sub: "Both ways — same rate each way", prices: { camry: 399, staria: 500, h1: 450, hiace: 550, coaster: 800, yukon: 850 } },
  { id: "mak-ziyarat", from: "Makkah Ziyarat", to: "Full tour",      sub: "12 places — see Ziyarat page", prices: { camry: 200, staria: 250, h1: 230, hiace: 300, coaster: 450, yukon: 450 } },
  { id: "mad-ziyarat", from: "Madinah Ziyarat", to: "Full tour",     sub: "9 places · 3–4 hours", prices: { camry: 200, staria: 250, h1: 230, hiace: 300, coaster: 450, yukon: 450 } },
  { id: "taif",        from: "Taif Ziyarat",   to: "Full tour",      sub: "5 places — see Ziyarat page", prices: { camry: 400, staria: 400, h1: 400, hiace: 500, coaster: 600, yukon: 700 } },
  { id: "badr",        from: "Madinah",        to: "Badr Ziyarat",   sub: "5 places — see Ziyarat page", prices: { camry: 300, staria: 400, h1: 400, hiace: 500, coaster: 600, yukon: 600 } },
  { id: "madapt-hotel", from: "Madinah Airport", to: "Hotel",        sub: "Airport pickup", prices: { camry: 200, staria: 250, h1: 200, hiace: 250, coaster: 350, yukon: 350 } },
  { id: "hotel-madapt", from: "Madinah Hotel",  to: "Airport",       sub: "Airport drop-off", prices: { camry: 150, staria: 200, h1: 150, hiace: 200, coaster: 300, yukon: 300 } }
];

const state = { vehicle: "camry", route: "jed-mak", routeSet: false, step: 1 };
const params = new URLSearchParams(location.search);
if (VEHICLES.some(v => v.id === params.get("vehicle"))) state.vehicle = params.get("vehicle");
if (ROUTES.some(r => r.id === params.get("route"))) { state.route = params.get("route"); state.routeSet = true; }
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const vehicle = () => VEHICLES.find(v => v.id === state.vehicle);
const route = () => ROUTES.find(r => r.id === state.route);
const price = () => route().prices[state.vehicle];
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
  const note = $("#vehicleNote");
  if (note) note.textContent = state.routeSet ? `Fixed rates for ${routeLabel(route())} — whole car, not per person.` : "";
  $("#vehicleGrid").innerHTML = VEHICLES.map(v => `
    <button type="button" class="vehicle-card${v.id === state.vehicle ? " is-selected" : ""}" data-vehicle="${v.id}" role="radio" aria-checked="${v.id === state.vehicle}">
      <span class="check">${ICONS.check}</span>
      <span class="vehicle-photo"><img src="${v.img}" alt="${v.alt}" loading="lazy"></span>
      <span class="vehicle-body">
        <span class="vehicle-name">${v.name}</span>
        <span class="vehicle-desc" style="display:block">${v.desc}</span>
        <span class="vehicle-cap">${capLine(v)}</span>
        ${state.routeSet ? `<span class="vehicle-price"><strong>${route().prices[v.id]} SAR</strong><small>${routeLabel(route())} · fixed rate</small></span>` : ""}
      </span>
    </button>`).join("");
  $$("#vehicleGrid .vehicle-card").forEach(card =>
    card.addEventListener("click", () => { state.vehicle = card.dataset.vehicle; renderVehicles(); renderRoutes(); renderSummary(); fillCounts(); }));
}

/* ---------- render: routes ---------- */
function renderRoutes() {
  if (!$("#routeList")) return;
  $("#routeNote").textContent = `Fixed rates for the ${vehicle().name} — whole car, not per person.`;
  $("#routeList").innerHTML = ROUTES.map(r => `
    <button type="button" class="route-card${r.id === state.route ? " is-selected" : ""}" data-route="${r.id}" role="radio" aria-checked="${r.id === state.route}">
      <span class="route-icon">${ICONS.pin}</span>
      <span class="route-text">
        <span class="route-name" style="display:block">${routeLabel(r)}</span>
        <span class="route-sub" style="display:block">${r.sub}</span>
      </span>
      <span class="route-price"><strong>${r.prices[state.vehicle]} SAR</strong><small>FIXED RATE</small></span>
    </button>`).join("");
  $$("#routeList .route-card").forEach(card =>
    card.addEventListener("click", () => { state.route = card.dataset.route; state.routeSet = true; renderRoutes(); renderVehicles(); renderSummary(); }));
}

/* ---------- render: summary + counts ---------- */
function renderSummary() {
  $("#summaryBox").innerHTML = `
    <div class="summary-main">
      <strong>${vehicle().name}</strong> · ${vehicle().passengers} passengers · ${vehicle().bags} bags<br>
      <span class="summary-route">${routeLabel(route())}</span>
    </div>
    <div class="summary-price"><strong>${price()} SAR</strong><small>Fixed rate · pay on arrival</small></div>`;
  $("#whatsappBtnLabel").textContent = `Book on WhatsApp — ${price()} SAR`;
}
function fillCounts() {
  const v = vehicle();
  const p = $("#fPassengers"), b = $("#fBags");
  const pv = Math.min(parseInt(p.value) || 2, v.passengers);
  const bv = Math.min(parseInt(b.value) || 2, v.bags);
  p.innerHTML = Array.from({ length: v.passengers }, (_, i) => `<option value="${i + 1}"${i + 1 === pv ? " selected" : ""}>${i + 1}</option>`).join("");
  b.innerHTML = Array.from({ length: v.bags + 1 }, (_, i) => `<option value="${i}"${i === bv ? " selected" : ""}>${i}</option>`).join("");
}

/* ---------- steps ---------- */
function goStep(n, scroll = true) {
  state.step = n;
  $$("[data-step-panel]").forEach(p => p.classList.toggle("is-active", +p.dataset.stepPanel === n));
  $$("[data-step-tab]").forEach(t => {
    const s = +t.dataset.stepTab;
    t.classList.toggle("is-active", s === n);
    t.classList.toggle("is-done", s < n);
  });
  const bk = $("#booking"); if (bk && scroll) bk.scrollIntoView({ behavior: "smooth", block: "start" });
}
$$("[data-next]").forEach(b => b.addEventListener("click", () => goStep(+b.dataset.next)));
$$("[data-back]").forEach(b => b.addEventListener("click", () => goStep(+b.dataset.back)));

/* ---------- fleet + popular routes ---------- */
function renderFleet() {
  $("#fleetGrid").innerHTML = VEHICLES.map(v => `
    <article class="fleet-card">
      <div class="fleet-photo"><img src="${v.img}" alt="${v.alt}" loading="lazy"></div>
      <div class="fleet-body">
        <h3 class="fleet-name">${v.name}</h3>
        <p class="fleet-desc">${v.desc}</p>
        <div class="fleet-cap">${capLine(v)}</div>
        <a class="btn btn-gold btn-small fleet-book" href="book.html?vehicle=${v.id}">Book ${v.name.split(" ").pop()}</a>
      </div>
    </article>`).join("");
  $$("[data-book-vehicle]").forEach(b => b.addEventListener("click", () => {
    state.vehicle = b.dataset.bookVehicle;
    renderVehicles(); renderRoutes(); renderSummary(); fillCounts(); goStep(1);
  }));
}
function routeRow(r) {
  return `<a class="route-row" href="book.html?route=${r.id}">
      <span class="route-icon">${ICONS.pin}</span>
      <span class="route-row-name">${routeLabel(r)}<small>${r.sub}</small></span>
      <span class="route-row-price"><strong>${r.prices.camry} SAR</strong><small style="display:block;color:var(--muted);font-size:11px;letter-spacing:.06em">CAMRY</small></span>
      <span class="route-row-arrow">${ICONS.arrow}</span>
    </a>`;
}
function renderPopular() {
  const el = $("#popularRoutes"); if (!el) return;
  el.innerHTML = ["jed-mak","mak-mad","mak-ziyarat","mad-ziyarat"].map(id => routeRow(ROUTES.find(r => r.id === id))).join("");
}
function renderFullRates() {
  const el = $("#fullRates"); if (!el) return;
  const head = VEHICLES.map(v => `<th scope="col"><a href="fleet.html">${v.name.replace("Toyota ","").replace("Hyundai ","").replace("GMC ","")}</a><small>${v.passengers} passengers</small></th>`).join("");
  const rows = ROUTES.map(r => `<tr><th scope="row">${routeLabel(r)}<small>${r.sub}</small></th>` +
    VEHICLES.map(v => `<td><a class="rate-cell" href="book.html?vehicle=${v.id}&route=${r.id}" aria-label="Book ${v.name} for ${routeLabel(r)} at ${r.prices[v.id]} SAR">${r.prices[v.id]}</a></td>`).join("") + "</tr>").join("");
  el.innerHTML = `<table class="rate-table"><thead><tr><th scope="col" class="rate-corner">Route</th>${head}</tr></thead><tbody>${rows}</tbody></table>
    <p class="rate-table-note">All prices in SAR, per vehicle. Tap any price to book that vehicle on that route.</p>`;
}

/* ---------- WhatsApp booking ---------- */
const bookingForm = $("#bookingForm");
if (bookingForm) bookingForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#fName").value.trim();
  const pickup = $("#fPickup").value.trim(), dropoff = $("#fDropoff").value.trim();
  const phone = $("#fPhone").value.trim();
  const passengers = parseInt($("#fPassengers").value, 10);
  const bags = parseInt($("#fBags").value, 10);
  const date = $("#fDate").value, time = $("#fTime").value;
  const err = $("#formError");
  const missing = [];
  if (!name) missing.push("your name");
  if (!pickup) missing.push("pickup point address");
  if (!dropoff) missing.push("drop point address");
  if (!phone || phone.replace(/\D/g, "").length < 7) missing.push("a valid phone number");
  if (!passengers || passengers < 1) missing.push("number of passengers");
  if (!date) missing.push("date");
  if (!time) missing.push("time");
  if (Number.isNaN(bags) || bags < 0) missing.push("number of bags");
  let problem = "";
  if (!missing.length && passengers > vehicle().passengers) problem = `The ${vehicle().name} takes up to ${vehicle().passengers} passengers. Please choose a bigger vehicle or fewer passengers.`;
  if (!missing.length && !problem && bags > vehicle().bags) problem = `The ${vehicle().name} takes up to ${vehicle().bags} bags. Please choose a bigger vehicle or fewer bags.`;
  if (!missing.length && !problem) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (new Date(date + "T00:00:00") < today) problem = "Please choose a date that is not in the past.";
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
    "Assalamu alaikum, I would like to book a ride with باب الحرمين Umrah Transport.",
    "",
    `Route: ${routeLabel(route())}`,
    `Vehicle: ${vehicle().name}`,
    `Rate: ${price()} SAR (fixed rate — please confirm)`,
    "",
    `Name: ${name}`,
    `Pickup point address: ${pickup}`,
    `Drop point address: ${dropoff}`,
    `Phone number: ${phone}`,
    `Number of passengers: ${passengers}`,
    `Date: ${niceDate}`,
    `Time: ${time}`,
    `Number of bags: ${bags}`,
    "",
    "Payment: on arrival, as shown on the website. Please confirm my booking. Jazakumullah khairan."
  ];
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
});

/* ---------- home hero From/To ---------- */
const HERO_ROUTE_MAP = {
  "Jeddah Airport|Makkah": "jed-mak",
  "Hajj Terminal|Makkah": "hajj-mak",
  "Makkah|Jeddah Airport": "mak-jed",
  "Makkah|Madinah": "mak-mad",
  "Madinah|Makkah": "mak-mad",
  "Makkah|Taif": "taif",
  "Madinah|Badr": "badr",
  "Madinah Airport|Madinah Hotel": "madapt-hotel",
  "Madinah Hotel|Madinah Airport": "hotel-madapt",
  "Makkah|Makkah Ziyarat": "mak-ziyarat",
  "Madinah|Madinah Ziyarat": "mad-ziyarat",
  "Makkah|Taif Ziyarat": "taif",
  "Madinah|Badr Ziyarat": "badr"
};
const ROUTE_DESTINATIONS = {
  "jed-mak": ["Jeddah Airport", "Makkah"],
  "hajj-mak": ["Hajj Terminal", "Makkah"],
  "mak-jed": ["Makkah", "Jeddah Airport"],
  "mak-mad": ["Makkah", "Madinah"],
  "mak-ziyarat": ["Makkah", "Makkah Ziyarat"],
  "mad-ziyarat": ["Madinah", "Madinah Ziyarat"],
  "taif": ["Makkah", "Taif Ziyarat"],
  "badr": ["Madinah", "Badr Ziyarat"],
  "madapt-hotel": ["Madinah Airport", "Madinah Hotel"],
  "hotel-madapt": ["Madinah Hotel", "Madinah Airport"]
};
function initHeroBook() {
  const fromEl = $("#heroFrom"), toEl = $("#heroTo"), btn = $("#heroBookBtn"), msg = $("#heroBookMsg");
  if (!fromEl || !toEl || !btn) return;
  const update = () => {
    const from = fromEl.value, to = toEl.value;
    const routeId = HERO_ROUTE_MAP[`${from}|${to}`];
    if (routeId) {
      btn.href = `book.html?route=${routeId}`;
      btn.textContent = "Next";
      if (msg) { msg.hidden = true; msg.innerHTML = ""; }
    } else {
      const text = encodeURIComponent(`Assalamu alaikum, I would like to book a ride from ${from} to ${to} with باب الحرمين Umrah Transport. Please confirm the rate.`);
      btn.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${text}`;
      btn.textContent = "Ask on WhatsApp";
      if (msg) {
        msg.innerHTML = `No fixed online rate for ${from} → ${to} yet. Message us on <a href="${btn.href}" target="_blank" rel="noopener">WhatsApp</a> and we will confirm the rate.`;
        msg.hidden = false;
      }
    }
  };
  fromEl.addEventListener("change", update);
  toEl.addEventListener("change", update);
  update();
}
initHeroBook();

/* ---------- booking step 1: destination ---------- */
function initDestinationStep() {
  const fromEl = $("#bookFrom"), toEl = $("#bookTo"), nextBtn = $("#destNext"), msg = $("#destMsg");
  if (!fromEl || !toEl || !nextBtn) return;
  if (state.routeSet && ROUTE_DESTINATIONS[state.route]) {
    [fromEl.value, toEl.value] = ROUTE_DESTINATIONS[state.route];
  }
  const sync = () => {
    const routeId = HERO_ROUTE_MAP[`${fromEl.value}|${toEl.value}`];
    if (routeId) {
      state.route = routeId; state.routeSet = true;
      if (msg) { msg.hidden = true; msg.innerHTML = ""; }
    } else {
      state.routeSet = false;
      if (msg) {
        const text = encodeURIComponent(`Assalamu alaikum, I would like to book a ride from ${fromEl.value} to ${toEl.value} with باب الحرمين Umrah Transport. Please confirm the rate.`);
        msg.innerHTML = `No fixed online rate for ${fromEl.value} → ${toEl.value} yet. Message us on <a href="https://wa.me/${CONFIG.whatsappNumber}?text=${text}" target="_blank" rel="noopener">WhatsApp</a> and we will confirm the rate, or choose another destination.`;
        msg.hidden = false;
      }
    }
    renderVehicles(); renderRoutes(); renderSummary();
    return routeId;
  };
  fromEl.addEventListener("change", sync);
  toEl.addEventListener("change", sync);
  nextBtn.addEventListener("click", () => { if (sync()) goStep(2); });
  sync();
}

/* ---------- misc / page init ---------- */
const waChat = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent("Assalamu alaikum, I have a question about booking with باب الحرمين Umrah Transport.")}`;
const floatBtn = $("#floatWhatsapp");
if (floatBtn) floatBtn.href = waChat;
const yearEl = $("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
const dateEl = $("#fDate");
if (dateEl) dateEl.min = new Date().toISOString().slice(0, 10);

if ($("#vehicleGrid")) {
  renderVehicles(); renderRoutes(); renderSummary(); fillCounts();
  const routePreselected = state.routeSet;
  initDestinationStep();
  goStep(routePreselected ? 2 : 1, false);
}
if ($("#fleetGrid")) renderFleet();
renderPopular();
renderFullRates();

/* ziyarat tour tabs */
$$("[data-tour-tab]").forEach(tab => tab.addEventListener("click", () => {
  $$("[data-tour-tab]").forEach(t => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", t === tab); });
  $$("[data-tour-panel]").forEach(p => p.classList.toggle("is-active", p.dataset.tourPanel === tab.dataset.tourTab));
}));
const tourParam = params.get("tour");
if (tourParam) { const t = $(`[data-tour-tab="${tourParam}"]`); if (t) t.click(); }

