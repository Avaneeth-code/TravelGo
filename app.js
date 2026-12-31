"use strict";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inr = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
const destById = id => DESTINATIONS.find(d => d.id === id);
const packById = id => PACKAGES.find(p => p.id === id);
const plural = (n, word) => `${n} ${n === 1 ? word : word === "person" ? "people" : word + "s"}`;
const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset()*60000).toISOString().slice(0,10); };
const fmtDate = s => new Date(s + "T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});

/* ---------- Illustrations (original SVG scenes) ---------- */
function scene(kind){
  const skies = {beach:["#ff9a62","#ffd98a"],backwater:["#7fc8c2","#e4f3c8"],mountain:["#4f7fc4","#cfe6f7"],
                 palace:["#e9829a","#ffd7b0"],island:["#2fb6d6","#c6f0ee"],city:["#33296b","#f08a5d"]};
  const [top,bottom] = skies[kind] || skies.beach;
  const palm = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#0f3d2e"><path d="M0 0q10-50 2-90l8-1q10 45 0 91z"/><path d="M6-90q-30-22-55 6 28-10 55-2zM6-90q-8-35-42-32 26 8 40 34zM6-90q20-35 52-22-32 2-49 25zM6-90q35-6 48 24-22-20-48-18z"/></g>`;
  const art = {
    beach:`<circle cx="270" cy="92" r="34" fill="#fff3c4"/><path d="M0 130h400v120H0z" fill="#137f8c"/><path d="M0 152q50-8 100 0t100 0 100 0 100 0v98H0z" fill="#0f6674"/><path d="M0 200q120-35 220 5t180 0v45H0z" fill="#f5d08a"/>${palm(55,222,1.1)}${palm(95,225,.75)}`,
    backwater:`<path d="M0 130q70-60 150-15t130-20 120 15v60H0z" fill="#3f8f5a"/><path d="M0 150h400v100H0z" fill="#2b7f7a"/><path d="M120 185h160l-25 28h-112z" fill="#5a3418"/><path d="M145 185q55-55 112 0z" fill="#c89446"/><path d="M175 168h18v17h-18zM208 168h18v17h-18z" fill="#4a2b12"/><path d="M60 228h90M240 232h110" stroke="#bfe6df" stroke-width="3"/>${palm(30,170,.8)}${palm(372,165,.9)}`,
    mountain:`<path d="M-20 210 90 70l70 80 65-105 120 140 75-60v125H-20z" fill="#35527a"/><path d="M90 70l-30 38 20-6 12 12 15-12 13 4zM225 45l-33 53 20-8 14 16 17-18 23 8z" fill="#fff"/><path d="M0 190q100-30 200 5t200-15v70H0z" fill="#245c46"/>${[20,55,90,300,335,370].map(x=>`<path d="M${x} 232l16-48 16 48z" fill="#123a2b"/>`).join("")}`,
    palace:`<circle cx="70" cy="70" r="26" fill="#fff1c1"/><g fill="#b4475a"><path d="M80 130h240v90H80z"/><path d="M160 90h80v40h-80z"/><path d="M160 90q40-60 80 0zM80 130q22-38 44 0zM276 130q22-38 44 0zM124 130q18-24 36 0zM240 130q18-24 36 0z"/></g><g fill="#ffe0bd">${[100,140,180,220,260].map(x=>`<path d="M${x} 200v-30q14-20 28 0v30z"/>`).join("")}</g><path d="M0 218h400v32H0z" fill="#8a3345"/>`,
    island:`<circle cx="320" cy="60" r="28" fill="#fff6c9"/><path d="M0 140h400v110H0z" fill="#0f8fa6"/><path d="M60 170q90-70 190 0z" fill="#2f8a57"/><path d="M45 172q110-14 225 0-110 22-225 0z" fill="#f7dc9c"/>${palm(135,150,.75)}${palm(180,145,.95)}<path d="M290 190l30-55v55z" fill="#fff"/><path d="M280 195h55l-10 12h-35z" fill="#7a3b20"/><path d="M30 225h80M180 235h120" stroke="#b9f0ef" stroke-width="3"/>`,
    city:`<circle cx="310" cy="85" r="30" fill="#ffd27d"/><g fill="#1b1b45"><path d="M20 120h40v130H20zM70 150h35v100H70zM115 95h30v155h-30zM155 140h28v110h-28zM190 120l7-80 3-28 3 28 7 80v130h-20zM230 130h45v120h-45zM285 165h30v85h-30zM325 110h35v140h-35zM365 160h35v90h-35z"/></g><g stroke="#ffd27d" stroke-width="3" stroke-dasharray="4 9">${[32,48,127,240,262,338,348].map(x=>`<path d="M${x} 170v65"/>`).join("")}</g>`
  }[kind];
  const gid = "sky-" + kind;
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".75" stop-color="${bottom}"/></linearGradient></defs><rect width="400" height="250" fill="url(#${gid})"/>${art}</svg>`;
}
// each inline gradient needs a unique id, or hidden views break the visible ones
let picNo = 0;
const picture = d => `<div class="pic">${d.photo
  ? `<img src="${esc(d.photo)}" alt="${esc(d.name)}" loading="lazy">`
  : uniqueScene(d.scene)}</div>`;
function uniqueScene(kind){ const n = ++picNo; return scene(kind).replace(/sky-\w+/g, m => `${m}-${n}`); }

/* ---------- Storage ---------- */
const KEY = "travelgo.trips.v1";
let memory = [];
const warn = msg => { const n = $("#storage-note"); n.textContent = msg; n.hidden = false; };

function cleanTrip(t){
  if (!t || typeof t !== "object" || typeof t.id !== "string" || !destById(t.destination)) return null;
  const int = (v,min,max) => Number.isInteger(v) && v >= min && v <= max;
  if (!int(t.days,1,30) || !int(t.people,1,20) || !(t.budget > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(t.date)) return null;
  const pick = k => Object.hasOwn(OPTIONS[k], t[k]) ? t[k] : "standard";
  return {id:t.id, name:String(t.name ?? ""), destination:t.destination, date:t.date, days:t.days, people:t.people,
          budget:Number(t.budget), stay:pick("stay"), transport:pick("transport"), food:pick("food"), activity:pick("activity"),
          packageId: packById(t.packageId) ? t.packageId : "", savedAt:String(t.savedAt ?? "")};
}
function loadTrips(){
  let raw;
  try { raw = localStorage.getItem(KEY); }
  catch { warn("This browser is blocking storage. Trips will be lost when you close the page."); return memory; }
  if (raw === null) return [];
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) throw new Error("not a list");
    const good = data.map(cleanTrip).filter(Boolean);
    if (good.length !== data.length) backup(raw);
    return good;
  } catch {
    backup(raw);
    return [];
  }
}
function backup(raw){
  try { localStorage.setItem(KEY + ".backup", raw); } catch {}
  warn("Some saved trip data was unreadable. A backup copy was kept in this browser.");
}
function saveTrips(list){
  memory = list;
  try { localStorage.setItem(KEY, JSON.stringify(list)); return true; }
  catch { warn("Trips could not be saved on this device. They will be lost when you close the page."); return false; }
}

/* ---------- Cost maths ---------- */
function calculate(t){
  const d = destById(t.destination);
  if (!d || !(t.days >= 1) || !(t.people >= 1)) return null;
  const m = k => OPTIONS[k][t[k]][1];
  const nights = Math.max(t.days - 1, 1), rooms = Math.ceil(t.people / 2);
  const c = {
    Accommodation: Math.round(d.rates.room * m("stay") * nights * rooms),
    Transportation: Math.round(d.rates.travel * m("transport") * t.people),
    Food: Math.round(d.rates.food * m("food") * t.days * t.people),
    Activities: Math.round(d.rates.act * m("activity") * t.days * t.people)
  };
  return {parts:c, nights, rooms, total: Object.values(c).reduce((a,b) => a+b, 0)};
}

/* ---------- Toast and dialog ---------- */
let toastTimer;
function toast(msg){ $("#toast").textContent = msg; clearTimeout(toastTimer); toastTimer = setTimeout(() => $("#toast").textContent = "", 3500); }
const modal = $("#modal");
function openModal(html){ modal.innerHTML = html; if (!modal.open) modal.showModal(); }
modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("[data-close]")) modal.close(); });

/* ---------- Destinations ---------- */
const destCard = d => `<article class="card">${picture(d)}<div class="card-body">
  <h3>${d.name}</h3><p class="muted">${d.country} · ${d.type}</p><p>${d.blurb}</p>
  <div class="card-foot"><span class="price"><small>from </small>${inr(d.from)}</span>
  <button class="btn" type="button" data-details="${d.id}" aria-label="View details for ${d.name}">View details</button></div></div></article>`;

function renderDestinations(){
  const q = $("#f-search").value.trim().toLowerCase(), country = $("#f-country").value,
        type = $("#f-type").value, max = Number($("#f-budget").value) || Infinity;
  const list = DESTINATIONS.filter(d => d.name.toLowerCase().includes(q) && (!country || d.country === country) && (!type || d.type === type) && d.from <= max);
  $("#result-count").textContent = `${plural(list.length,"destination")} found`;
  $("#dest-grid").innerHTML = list.length ? list.map(destCard).join("")
    : `<div class="empty"><h3>No destinations match</h3><p>Try a shorter name or a higher budget, or clear the filters.</p></div>`;
}
function showDestination(id){
  const d = destById(id);
  openModal(`${picture(d)}<div class="pad"><h2 id="modal-title">${d.name}, ${d.country}</h2><p>${d.about}</p>
    <p><strong>Best time:</strong> ${d.best}</p><ul class="chips">${d.sights.map(s => `<li>${s}</li>`).join("")}</ul>
    <div class="actions" style="margin-top:1rem"><button class="btn accent" type="button" data-plan="${d.id}">Plan this trip</button>
    <button class="btn ghost" type="button" data-close>Close</button></div></div>`);
}

/* ---------- Packages and comparison ---------- */
let compare = [];
try { const s = JSON.parse(sessionStorage.getItem("travelgo.compare")); if (Array.isArray(s)) compare = s.filter(packById).slice(0,3); } catch {}

function renderPackages(){
  const f = $("#p-dest").value;
  $("#pack-grid").innerHTML = PACKAGES.filter(p => !f || p.dest === f).map(p => {
    const on = compare.includes(p.id);
    return `<article class="card ${on ? "selected" : ""}">${picture(destById(p.dest))}<div class="card-body">
      <h3>${p.name}</h3><p class="muted">${destById(p.dest).name} · ${p.days} days, ${p.days-1} nights</p>
      <ul class="chips">${p.has.map(i => `<li>${i === 0 ? p.stars + " hotel" : i === 4 ? p.activities + (p.activities === 1 ? " activity" : " activities") : FACILITIES[i]}</li>`).join("")}</ul>
      <p class="muted"><a href="${p.url}" target="_blank" rel="noopener">Listing on MakeMyTrip<span class="sr"> for ${p.name}</span></a>${p.note ? " · " + p.note : ""}</p>
      <div class="card-foot"><span class="price">${inr(p.price)}<small> / person</small></span>
      <button class="btn" type="button" data-book="${p.id}" aria-label="Book ${p.name}">Book</button></div>
      <label class="check"><input type="checkbox" data-compare="${p.id}" ${on ? "checked" : ""}> Compare ${p.name}</label></div></article>`;
  }).join("");
}
function renderCompare(){
  const picked = compare.map(packById);
  try { sessionStorage.setItem("travelgo.compare", JSON.stringify(compare)); } catch {}
  $("#compare-clear").hidden = !picked.length;
  $("#compare-status").textContent = picked.length >= 2 ? `Comparing ${picked.length} packages.`
    : picked.length === 1 ? "1 package selected. Tick one more to compare." : "No packages selected yet. Tick at least two above.";
  if (picked.length < 2) { $("#compare-table").innerHTML = ""; return; }
  const low = Math.min(...picked.map(p => p.price));
  const row = (label, cell) => `<tr role="row"><th scope="row" role="rowheader">${label}</th>${picked.map(p => `<td role="cell">${cell(p)}</td>`).join("")}</tr>`;
  $("#compare-table").innerHTML = `<table class="compare" role="table" style="--cols:${picked.length}">
    <thead><tr role="row"><td></td>${picked.map(p => `<th scope="col" role="columnheader">${p.name}</th>`).join("")}</tr></thead><tbody>
    ${row("Destination", p => destById(p.dest).name)}
    ${row("Duration", p => `${p.days} days, ${p.days-1} nights`)}
    ${row("Price per person", p => `<strong>${inr(p.price)}</strong>${p.price === low ? '<br><span class="yes">Lowest price</span>' : ""}`)}
    ${row("Price per day", p => inr(Math.round(p.price / p.days)))}
    ${FACILITIES.map((f,i) => row(f, p => p.has.includes(i) ? `<span class="yes">✓ ${i === 0 ? p.stars : i === 4 ? p.activities : "Included"}</span>` : '<span class="no">✕ Not listed</span>')).join("")}
    ${row("Source", p => `<a href="${p.url}" target="_blank" rel="noopener">MakeMyTrip</a>`)}
    ${row("", p => `<button class="btn accent" type="button" data-book="${p.id}" aria-label="Book ${p.name}">Book</button>`)}
    </tbody></table>`;
}

/* ---------- Booking ---------- */
const form = $("#booking-form");
const FIELDS = ["name","destination","date","days","people","budget","stay","transport","food","activity"];
let editingId = null, packageId = "";

function readForm(){
  const v = Object.fromEntries(FIELDS.map(k => [k, form.elements[k].value.trim()]));
  return {...v, days:Number(v.days), people:Number(v.people), budget:Number(v.budget), packageId};
}
function renderSummary(){
  const t = readForm(), valid = Number.isInteger(t.days) && t.days >= 1 && t.days <= 30 && Number.isInteger(t.people) && t.people >= 1 && t.people <= 20;
  const c = valid ? calculate(t) : null;
  if (!c) { $("#summary").innerHTML = `<p>Choose a destination, 1–30 days and 1–20 people to see your estimate.</p>`; return; }
  const p = packById(packageId), diff = t.budget - c.total;
  $("#summary").innerHTML = `<p class="route">${destById(t.destination).name}</p>
    <p>${plural(t.days,"day")}, ${plural(t.people,"person")}${t.date ? ", from " + fmtDate(t.date) : ""}</p><hr class="tear">
    <table class="costs"><tbody>${Object.entries(c.parts).map(([k,v]) => `<tr><th scope="row">${k}</th><td class="num">${inr(v)}</td></tr>`).join("")}</tbody>
    <tfoot><tr><th scope="row">Estimate</th><td class="num">${inr(c.total)}</td></tr></tfoot></table>
    <p class="muted">${plural(c.nights,"night")}, ${plural(c.rooms,"room")} (2 people per room). Sample rates.</p>
    ${t.budget > 0 ? `<p class="verdict ${diff >= 0 ? "ok" : "over"}">${diff >= 0 ? `Within budget, ${inr(diff)} to spare` : `Over budget by ${inr(-diff)}`}</p>` : ""}
    ${p ? `<hr class="tear"><p><strong>${p.name}</strong><br>Listed package price: ${inr(p.price)} per person for ${p.days} days. The estimate above is calculated separately.</p>` : ""}`;
}
function validate(t){
  const errors = {};
  if (t.name.length < 2) errors.name = "Enter your full name (at least 2 characters).";
  if (!destById(t.destination)) errors.destination = "Choose a destination.";
  if (!t.date) errors.date = "Pick your travel date.";
  else if (t.date < today()) errors.date = "Pick today or a later date.";
  if (!Number.isInteger(t.days) || t.days < 1 || t.days > 30) errors.days = "Enter a whole number from 1 to 30.";
  if (!Number.isInteger(t.people) || t.people < 1 || t.people > 20) errors.people = "Enter a whole number from 1 to 20.";
  if (!(t.budget >= 1000)) errors.budget = "Enter a budget of at least ₹1,000.";
  return errors;
}
function showErrors(errors, fields, prefix = ""){
  let first;
  for (const f of fields) {
    const input = $("#" + prefix + f), msg = errors[f] || "";
    $("#err-" + prefix + f).textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    input.setAttribute("aria-describedby", "err-" + prefix + f);
    if (msg && !first) first = input;
  }
  first?.focus();
  return !first;
}
const CHECKED = ["name","destination","date","days","people","budget"];

function fillForm(values){
  const defaults = {name:"",destination:"goa",date:"",days:3,people:2,budget:20000,stay:"standard",transport:"standard",food:"standard",activity:"standard"};
  const v = {...defaults, ...values};
  FIELDS.forEach(k => form.elements[k].value = v[k]);
  packageId = v.packageId || "";
  showErrors({}, CHECKED);
  renderSummary();
}
function setEditing(trip){
  editingId = trip ? trip.id : null;
  $("#edit-banner").hidden = !trip;
  $("#edit-banner").textContent = trip ? `Editing your ${destById(trip.destination).name} trip for ${fmtDate(trip.date)}.` : "";
  $("#submit-btn").textContent = trip ? "Save changes" : "Save booking request";
  $("#cancel-edit").hidden = !trip;
}
// Start a new trip from elsewhere in the site, keeping the traveller's name
function plan(values){
  const name = form.elements.name.value;
  setEditing(null);
  fillForm({name, ...values});
  modal.close();
  location.hash = "booking";
}
form.addEventListener("input", e => {
  if (e.target.name === "destination" && packById(packageId)?.dest !== e.target.value) packageId = "";
  if (e.target.getAttribute("aria-invalid") === "true") {
    const err = $("#err-" + e.target.id); err.textContent = ""; e.target.setAttribute("aria-invalid","false");
  }
  renderSummary();
});
form.addEventListener("submit", e => {
  e.preventDefault();
  const t = readForm();
  if (!showErrors(validate(t), CHECKED)) return;
  const list = loadTrips(), i = list.findIndex(x => x.id === editingId);
  const trip = {...t, id: i >= 0 ? editingId : "TG-" + Date.now().toString(36).toUpperCase(), savedAt: new Date().toISOString()};
  if (i >= 0) list[i] = trip; else list.push(trip);
  const stored = saveTrips(list);
  setEditing(null); fillForm({}); renderTrips();
  location.hash = "my-trips";
  toast(!stored ? "Kept for this visit only." : i >= 0 ? "Changes saved." : "Booking request saved.");
});
$("#cancel-edit").addEventListener("click", () => { setEditing(null); fillForm({}); location.hash = "my-trips"; });

/* ---------- My Trips ---------- */
function renderTrips(){
  const list = loadTrips().sort((a,b) => a.date.localeCompare(b.date));
  $("#trip-count").textContent = list.length;
  $("#trip-list").innerHTML = list.length ? list.map(t => {
    const d = destById(t.destination);
    return `<article class="trip"><div><h2>${d.name}</h2>
      <p>${fmtDate(t.date)} · ${plural(t.days,"day")} · ${plural(t.people,"person")}</p>
      <p class="muted">${esc(t.name)} · ${esc(t.id)}${t.date < today() ? " · Past date" : ""}</p></div>
      <p class="price">${inr(calculate(t).total)}<small> estimate</small></p>
      <div class="actions">${[["view","View","btn"],["edit","Edit","btn ghost"],["delete","Delete","btn ghost"]].map(([a,label,cls]) =>
        `<button type="button" class="${cls}" data-trip="${a}" data-id="${esc(t.id)}" aria-label="${label} ${d.name} trip on ${fmtDate(t.date)}">${label}</button>`).join("")}</div></article>`;
  }).join("") : `<div class="empty"><h2>No saved trips yet</h2><p>Estimate a trip and save it, and it will appear here.</p><a class="btn accent" href="#booking">Plan a trip</a></div>`;
}
function tripAction(action, id){
  const t = loadTrips().find(x => x.id === id);
  if (!t) { renderTrips(); toast("That trip no longer exists."); return; }
  const d = destById(t.destination), c = calculate(t);
  if (action === "view") {
    const rows = [["Reference",t.id],["Traveller",t.name],["Travel date",fmtDate(t.date)],["Duration",plural(t.days,"day")],["People",t.people],
      ...["stay","transport","food","activity"].map(k => [{stay:"Stay",transport:"Travel",food:"Food",activity:"Activities"}[k], OPTIONS[k][t[k]][0]]),
      ["Package", packById(t.packageId)?.name || "Custom trip"],
      ...Object.entries(c.parts).map(([k,v]) => [k + " cost", inr(v)]), ["Estimate",inr(c.total)],["Your budget",inr(t.budget)]];
    openModal(`<div class="pad"><h2 id="modal-title">${d.name} trip</h2><dl>${rows.map(([k,v]) => `<dt>${k}</dt><dd class="num">${esc(v)}</dd>`).join("")}</dl>
      <button class="btn ghost" type="button" data-close>Close</button></div>`);
  } else if (action === "edit") {
    setEditing(t); fillForm(t); location.hash = "booking";
  } else {
    openModal(`<div class="pad"><h2 id="modal-title">Delete this trip?</h2><p>Your ${d.name} trip on ${fmtDate(t.date)} will be removed. This can't be undone.</p>
      <div class="actions"><button class="btn danger" type="button" data-confirm="${esc(t.id)}">Delete trip</button><button class="btn ghost" type="button" data-close autofocus>Keep trip</button></div></div>`);
  }
}

/* ---------- Contact ---------- */
$("#contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#c-name").value.trim(), email = $("#c-email").value.trim(), message = $("#c-message").value.trim();
  const errors = {};
  if (name.length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter an email like name@example.com.";
  if (message.length < 10) errors.message = "Write at least 10 characters.";
  const ok = showErrors(errors, ["name","email","message"], "c-");
  $("#contact-status").textContent = ok ? "Your message is complete, but it was not sent. A support channel has not been connected yet." : "";
});

/* ---------- Navigation and shared clicks ---------- */
const VIEWS = {home:"Home",destinations:"Destinations",packages:"Packages",booking:"Booking","my-trips":"My Trips",contact:"Contact"};
function route(moveFocus){
  const view = Object.hasOwn(VIEWS, location.hash.slice(1)) ? location.hash.slice(1) : "home";
  $$(".view").forEach(s => s.hidden = s.id !== "view-" + view);
  $$("#nav a").forEach(a => a.hash === "#" + view ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
  $("#nav").classList.remove("open"); $(".nav-toggle").setAttribute("aria-expanded","false");
  document.title = view === "home" ? "TravelGo – Travel Booking Website" : `${VIEWS[view]} · TravelGo`;
  if (view === "my-trips") renderTrips();
  if (modal.open) modal.close();
  if (moveFocus) { scrollTo(0,0); $(`#view-${view} h1`).focus({preventScroll:true}); }
}
addEventListener("hashchange", () => route(true));
addEventListener("storage", e => { if (e.key === KEY) renderTrips(); });
$(".skip").addEventListener("click", e => { e.preventDefault(); $("#main").focus(); });
$(".nav-toggle").addEventListener("click", e => e.currentTarget.setAttribute("aria-expanded", $("#nav").classList.toggle("open")));

document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset;
  if (d.details) showDestination(d.details);
  if (d.plan) plan({destination:d.plan});
  if (d.book) { const p = packById(d.book); plan({destination:p.dest, days:p.days, packageId:p.id}); }
  if (d.trip) tripAction(d.trip, d.id);
  if (d.confirm) {
    saveTrips(loadTrips().filter(t => t.id !== d.confirm));
    if (editingId === d.confirm) { setEditing(null); fillForm({}); }
    modal.close(); renderTrips(); $("#h-trips").focus(); toast("Trip deleted.");
  }
});
document.addEventListener("change", e => {
  const id = e.target.dataset?.compare; if (!id) return;
  if (e.target.checked && compare.length >= 3) { e.target.checked = false; toast("You can compare up to 3 packages. Untick one first."); return; }
  compare = e.target.checked ? [...compare, id] : compare.filter(x => x !== id);
  e.target.closest(".card").classList.toggle("selected", e.target.checked);
  renderCompare();
});
$("#compare-clear").addEventListener("click", () => { compare = []; renderPackages(); renderCompare(); });
$("#p-dest").addEventListener("change", renderPackages);
$("#filters").addEventListener("input", renderDestinations);
$("#filters").addEventListener("change", renderDestinations);
$("#filters").addEventListener("submit", e => e.preventDefault());
$("#filters").addEventListener("reset", () => setTimeout(renderDestinations));
$("#quick-form").addEventListener("submit", e => {
  e.preventDefault();
  plan({destination:$("#q-dest").value, days:Number($("#q-days").value), people:Number($("#q-people").value)});
});

/* ---------- Start ---------- */
const options = list => list.map(([v,label]) => `<option value="${v}">${label}</option>`).join("");
const destOptions = options(DESTINATIONS.map(d => [d.id, d.name]));
$("#q-dest").innerHTML = destOptions;
$("#destination").innerHTML = destOptions;
$("#p-dest").insertAdjacentHTML("beforeend", destOptions);
$("#f-country").insertAdjacentHTML("beforeend", options([...new Set(DESTINATIONS.map(d => d.country))].map(c => [c,c])));
$("#f-type").insertAdjacentHTML("beforeend", options([...new Set(DESTINATIONS.map(d => d.type))].map(c => [c,c])));
Object.entries(OPTIONS).forEach(([k,o]) => $("#" + k).innerHTML = options(Object.entries(o).map(([v,[label]]) => [v,label])));
$("#date").min = today();
$(".hero-art").innerHTML = scene("beach").replace(/sky-beach/g,"sky-hero");
$("#featured").innerHTML = ["goa","kerala","manali","dubai"].map(id => destCard(destById(id))).join("");
fillForm({});
renderDestinations(); renderPackages(); renderCompare(); renderTrips();
route(false);
