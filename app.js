/* ============================================================
   باب الحرمين — Umrah Transport
   CONFIG: change these two values when Aji gives the real
   WhatsApp booking number and final rates.
   ============================================================ */
const CONFIG = {
  // TODO: replace with the real WhatsApp booking number (country code + number, digits only)
  whatsappNumber: "966500000000",
  // TODO: rates below are DEMO rates — replace with final rates
  demoRates: true
};

const VEHICLES = [
  { id: "camry",  name: "Toyota Camry",   desc: "Comfortable sedan",   passengers: 4,  bags: 2,  img: "assets/camry.jpg",  alt: "White Toyota Camry sedan" },
  { id: "staria", name: "Hyundai Staria", desc: "Family van — most popular", passengers: 7, bags: 6, img: "assets/staria.jpg", alt: "White Hyundai Staria family van" },
  { id: "hiace",  name: "Toyota HiAce",   desc: "Large group van",     passengers: 11, bags: 10, img: "assets/hiace.jpg",  alt: "White Toyota HiAce group van" },
  { id: "yukon",  name: "GMC Yukon",      desc: "VIP luxury SUV",      passengers: 6,  bags: 5,  img: "assets/yukon.webp", alt: "Black GMC Yukon luxury SUV" }
];

/* prices[vehicleId] in SAR — DEMO rates */
const ROUTES = [
  { id: "jed-mak", from: "Jeddah Airport", to: "Makkah",        sub: "Airport pickup · approx. 1.5 hours", prices: { camry: 250, staria: 300, hiace: 350, yukon: 500 } },
  { id: "mak-jed", from: "Makkah",         to: "Jeddah Airport", sub: "Airport drop-off · approx. 1.5 hours", prices: { camry: 200, staria: 250, hiace: 300, yukon: 450 } },
  { id: "mak-mad", from: "Makkah",         to: "Madinah",        sub: "Intercity · approx. 4.5 hours", prices: { camry: 400, staria: 500, hiace: 600, yukon: 800 } },
  { id: "mad-mak", from: "Madinah",        to: "Makkah",         sub: "Intercity · approx. 4.5 hours", prices: { camry: 400, staria: 500, hiace: 600, yukon: 800 } },
  { id: "jed-mad", from: "Jeddah Airport", to: "Madinah",        sub: "Airport pickup · approx. 5 hours", prices: { camry: 500, staria: 600, hiace: 700, yukon: 950 } },
  { id: "mad-jed", from: "Madinah",        to: "Jeddah Airport", sub: "Airport drop-off · approx. 5 hours", prices: { camry: 450, staria: 550, hiace: 650, yukon: 900 } },
  { id: "mak-ziyarat", from: "Makkah Ziyarat", to: "Full tour",  sub: "Jabal al-Noor, Mina, Arafat & more", prices: { camry: 200, staria: 250, hiace: 300, yukon: 400 } },
  { id: "mad-ziyarat", from: "Madinah Ziyarat", to: "Full tour", sub: "Quba, Qiblatain, Uhud & more", prices: { camry: 200, staria: 250, hiace: 300, yukon: 400 } },
  { id: "taif",    from: "Makkah",         to: "Taif Day Trip",  sub: "Full day · mountains & rose gardens", prices: { camry: 350, staria: 450, hiace: 550, yukon: 700 } }
];

const state = { vehicle: "camry", route: "jed-mak", step: 1 };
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
const fromPrice = v => Math.min(...ROUTES.map(r => r.prices[v.id]));

/* ---------- render: vehicles ---------- */
function renderVehicles() {
  $("#vehicleGrid").innerHTML = VEHICLES.map(v => `
    <button type="button" class="vehicle-card${v.id === state.vehicle ? " is-selected" : ""}" data-vehicle="${v.id}" role="radio" aria-checked="${v.id === state.vehicle}">
      <span class="check">${ICONS.check}</span>
      <span class="vehicle-photo"><img src="${v.img}" alt="${v.alt}" loading="lazy"></span>
      <span class="vehicle-body">
        <span class="vehicle-name">${v.name}</span>
        <span class="vehicle-desc" style="display:block">${v.desc}</span>
        <span class="vehicle-cap">${capLine(v)}</span>
        <span class="vehicle-from" style="display:block">from <strong>${fromPrice(v)} SAR</strong> <span class="demo-tag">demo</span></span>
      </span>
    </button>`).join("");
  $$("#vehicleGrid .vehicle-card").forEach(card =>
    card.addEventListener("click", () => { state.vehicle = card.dataset.vehicle; renderVehicles(); renderRoutes(); renderSummary(); fillCounts(); }));
}

/* ---------- render: routes ---------- */
function renderRoutes() {
  $("#routeNote").textContent = `Fixed rates for the ${vehicle().name} — whole car, not per person.`;
  $("#routeList").innerHTML = ROUTES.map(r => `
    <button type="button" class="route-card${r.id === state.route ? " is-selected" : ""}" data-route="${r.id}" role="radio" aria-checked="${r.id === state.route}">
      <span class="route-icon">${ICONS.pin}</span>
      <span class="route-text">
        <span class="route-name" style="display:block">${routeLabel(r)}</span>
        <span class="route-sub" style="display:block">${r.sub}</span>
      </span>
      <span class="route-price"><strong>${r.prices[state.vehicle]} SAR</strong><small>DEMO RATE</small></span>
    </button>`).join("");
  $$("#routeList .route-card").forEach(card =>
    card.addEventListener("click", () => { state.route = card.dataset.route; renderRoutes(); renderSummary(); }));
}

/* ---------- render: summary + counts ---------- */
function renderSummary() {
  $("#summaryBox").innerHTML = `
    <div class="summary-main">
      <strong>${vehicle().name}</strong> · ${vehicle().passengers} passengers · ${vehicle().bags} bags<br>
      <span class="summary-route">${routeLabel(route())}</span>
    </div>
    <div class="summary-price"><strong>${price()} SAR</strong><small>Demo rate · pay on arrival</small></div>`;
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
function goStep(n) {
  state.step = n;
  $$("[data-step-panel]").forEach(p => p.classList.toggle("is-active", +p.dataset.stepPanel === n));
  $$("[data-step-tab]").forEach(t => {
    const s = +t.dataset.stepTab;
    t.classList.toggle("is-active", s === n);
    t.classList.toggle("is-done", s < n);
  });
  $("#booking").scrollIntoView({ behavior: "smooth", block: "start" });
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
        <p class="fleet-from">from <strong>${fromPrice(v)} SAR</strong> <span class="demo-tag">demo</span></p>
        <button type="button" class="btn btn-gold btn-small fleet-book" data-book-vehicle="${v.id}">Book ${v.name.split(" ").pop()}</button>
      </div>
    </article>`).join("");
  $$("[data-book-vehicle]").forEach(b => b.addEventListener("click", () => {
    state.vehicle = b.dataset.bookVehicle;
    renderVehicles(); renderRoutes(); renderSummary(); fillCounts(); goStep(2);
  }));
}
function renderRoutesTable() {
  $("#routesTable").innerHTML = ROUTES.map(r => `
    <button type="button" class="route-row" data-book-route="${r.id}">
      <span class="route-icon">${ICONS.pin}</span>
      <span class="route-row-name">${routeLabel(r)}<small>${r.sub}</small></span>
      <span class="route-row-price"><strong>${r.prices.camry} SAR</strong><small style="display:block;color:var(--muted);font-size:11px;letter-spacing:.06em">DEMO · CAMRY</small></span>
      <span class="route-row-arrow">${ICONS.arrow}</span>
    </button>`).join("");
  $$("[data-book-route]").forEach(b => b.addEventListener("click", () => {
    state.route = b.dataset.bookRoute;
    renderRoutes(); renderSummary(); goStep(1);
  }));
}

/* ---------- WhatsApp booking ---------- */
$("#bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#fName").value.trim(), phone = $("#fPhone").value.trim();
  const date = $("#fDate").value, time = $("#fTime").value;
  const err = $("#formError");
  const missing = [];
  if (!name) missing.push("your name");
  if (!phone) missing.push("your WhatsApp number");
  if (!date) missing.push("pickup date");
  if (!time) missing.push("pickup time");
  if (missing.length) {
    err.textContent = `Please add ${missing.join(", ")} so we can confirm your booking.`;
    err.hidden = false;
    err.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  err.hidden = true;
  const niceDate = new Date(date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const lines = [
    "Assalamu alaikum, I would like to book a ride with باب الحرمين Umrah Transport.",
    "",
    `Vehicle: ${vehicle().name} (${vehicle().passengers} passengers, ${vehicle().bags} bags)`,
    `Route: ${routeLabel(route())}`,
    `Rate: ${price()} SAR (demo rate — please confirm final rate)`,
    `Date: ${niceDate}`,
    `Pickup time: ${time}`,
    `Passengers: ${$("#fPassengers").value}`,
    `Luggage bags: ${$("#fBags").value}`,
    `Name: ${name}`,
    `WhatsApp: ${phone}`
  ];
  const pickup = $("#fPickup").value.trim(), dropoff = $("#fDropoff").value.trim();
  const flight = $("#fFlight").value.trim(), notes = $("#fNotes").value.trim();
  if (pickup) lines.push(`Pickup: ${pickup}`);
  if (dropoff) lines.push(`Drop-off: ${dropoff}`);
  if (flight) lines.push(`Flight: ${flight}`);
  if (notes) lines.push(`Notes: ${notes}`);
  lines.push("", "Payment: on arrival, as shown on the website. Please confirm my booking. Jazakumullah khairan.");
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
});

/* ---------- misc ---------- */
const waChat = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent("Assalamu alaikum, I have a question about booking with باب الحرمين Umrah Transport.")}`;
$("#contactWhatsapp").href = waChat;
$("#floatWhatsapp").href = waChat;
$("#year").textContent = new Date().getFullYear();
$("#fDate").min = new Date().toISOString().slice(0, 10);

const menuBtn = $("#menuBtn"), mainNav = $("#mainNav");
menuBtn.addEventListener("click", () => {
  const open = mainNav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open);
});
$$("#mainNav a").forEach(a => a.addEventListener("click", () => mainNav.classList.remove("is-open")));

renderVehicles();
renderRoutes();
renderSummary();
fillCounts();
renderFleet();
renderRoutesTable();

const floatBtn = $("#floatWhatsapp");
const toggleFloat = () => floatBtn.classList.toggle("is-visible", window.scrollY > 560);
window.addEventListener("scroll", toggleFloat, { passive: true });
toggleFloat();
