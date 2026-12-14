// Der erfundene Beispielzettel auf der Seite: Laden, Adresse, Namen und Nummern sind
// ausgedacht, auch die "echten" Werte vor dem Ersetzen.

"use strict";

const BREITE = 34; // Zeichen je Zeile

const mitte = (s) => " ".repeat(Math.floor((BREITE - s.length) / 2)) + s;
const zeile = (l, r) => l + " ".repeat(BREITE - l.length - r.length) + r;

// t:        Text wie gedruckt
// art:      was die Zeile ist (links neben dem Zettel)
// w:        was jedes Wort ist, in Reihenfolge; "-" = nichts Besonderes
// ersetzt:  Wortnummer -> [Art der Angabe, erfundener Ersatz gleicher Länge]
// gelesen:  Wortnummer -> was das Programm gelesen hat, wenn es vom Druck abweicht
// gruppe:   Warengruppe des Artikels; zuOben: Zeile gehört zum Artikel darüber
const ZETTEL = [
  { t: mitte("FRISCHMARKT"), art: "Laden", w: "name", fett: true },
  { t: mitte("Lindenstraße 14"), art: "Sonstiges",
    ersetzt: { 0: ["Straße", "Kastanienweg"], 1: ["Straße", "83"] } },
  { t: mitte("12345 Musterstadt"), art: "Sonstiges",
    ersetzt: { 0: ["PLZ + Ort", "36251"], 1: ["PLZ + Ort", "Waldbrunnen"] } },
  { t: mitte("Tel. 01234/56789-0"), art: "Sonstiges",
    ersetzt: { 1: ["Telefon", "07741/28105-3"] } },
  { t: mitte("USt-IdNr. DE123456789"), art: "Sonstiges",
    ersetzt: { 1: ["Steuernummer", "DE418027356"] } },
  { leer: true },
  { t: zeile("", "EUR"), art: "Sonstiges", w: "waehrung" },
  { t: zeile("BIO BANANEN", "1,49 B"), art: "Artikel", w: "name name preis steuer", gruppe: "Obst" },
  { t: zeile("GOUDA JUNG SCHEIBEN", "1,79 B"), art: "Artikel", w: "name name name preis steuer",
    gruppe: "Käse", gelesen: { 0: "G0UDA" } },
  { t: zeile("VOLLKORNBROT", "1,98 B"), art: "Artikel", w: "name preis steuer", gruppe: "Brot" },
  { t: "  2 Stk x 0,99", art: "Menge", w: "menge einheit - stueckpreis", zuOben: true },
  { t: zeile("MINERALWASSER", "0,49 A"), art: "Artikel", w: "name preis steuer", gruppe: "Wasser" },
  { t: zeile("PFAND 0,25", "0,25 A"), art: "Pfand", w: "name stueckpreis preis steuer", gruppe: "Pfand" },
  { t: zeile("SPUELMITTEL", "1,15 A"), art: "Artikel", w: "name preis steuer", gruppe: "Putzmittel" },
  { linie: "-" },
  { t: zeile("SUMME EUR", "7,15"), art: "Summe", w: "stichwort waehrung preis", fett: true },
  { t: zeile("Geg. Karte", "7,15"), art: "Zahlung", w: "stichwort stichwort preis" },
  { linie: "=" },
  { t: "Steuer    %    Netto Steuer Brutto", art: "MwSt." },
  { t: "A= 19,0%        1,59   0,30   1,89", art: "MwSt." },
  { t: "B=  7,0%        4,92   0,34   5,26", art: "MwSt." },
  { t: "Gesamt          6,51   0,64   7,15", art: "MwSt." },
  { leer: true },
  { t: zeile("14.12.2026 18:42", "Bon-Nr. 4711"), art: "Sonstiges",
    ersetzt: { 0: ["Datum/Uhrzeit", "03.11.2026"], 1: ["Datum/Uhrzeit", "10:17"], 3: ["Nummer", "8203"] } },
  { t: "Es bediente Sie: Anna M.", art: "Sonstiges",
    ersetzt: { 3: ["Name", "Jule"], 4: ["Name", "K."] } },
  // ab hier wird beim Zuschneiden abgeschnitten
  { schnitt: true },
  { t: "Kartenzahlung girocard", unten: true },
  { t: "Karte ############1234", unten: true },
  { t: "Terminal 52841093   TA 004127", unten: true },
  { t: "TSE-Sig. q7Hc2Lx9Vb0kR4…", unten: true },
  { leer: true, unten: true },
  { t: mitte("Vielen Dank für Ihren Einkauf!"), unten: true },
];

const HERVOR = new Set(["Artikel", "Menge", "Pfand"]); // farbig
const FETT = new Set(["Laden", "Summe", "Zahlung"]);

// ------------------------------------------------------------- aufbereiten

for (const [i, z] of ZETTEL.entries()) {
  if (!z.t || z.unten) continue;
  if (z.zuOben) z.oben = ZETTEL[i - 1];
  z.woerter = woerter(z);
}

function woerter(z) {
  const arten = (z.w || "").split(" ");
  const out = [];
  for (const m of z.t.matchAll(/\S+/g)) {
    const k = out.length;
    const w = { gedruckt: m[0], spalte: m.index, art: arten[k] && arten[k] !== "-" ? arten[k] : "" };
    w.gelesen = z.gelesen?.[k] ?? w.gedruckt;
    if (z.ersetzt?.[k]) [w.angabe, w.ersatz] = z.ersetzt[k];
    w.text = w.ersatz ?? w.gelesen; // was am Ende auf dem Zettel steht
    out.push(w);
  }
  return out;
}

// ------------------------------------------------------------- zeichnen

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function wortHtml(w) {
  const cls = ["w"];
  if (w.art) cls.push("f-" + w.art);
  let inner = esc(w.gedruckt);
  if (w.angabe) {
    cls.push("cz");
    inner = `<span class="orig">${esc(w.gedruckt)}</span><span class="fake">${esc(w.ersatz)}</span>`;
  } else if (w.gelesen !== w.gedruckt) {
    cls.push("misread");
    inner = `<span class="orig">${esc(w.gedruckt)}</span><span class="read">${esc(w.gelesen)}</span>`;
  }
  return `<span class="${cls.join(" ")}">${inner}</span>`;
}

const schlicht = (cls, papier) =>
  `<div class="ln ${cls}"><span class="role"></span><span class="paper">${papier}</span><span class="label"></span></div>`;

function zeileHtml(z) {
  const unten = z.unten ? " below" : "";
  if (z.schnitt) return schlicht("cut", `<span class="scissors">✂</span>`);
  if (z.linie) return schlicht("sep" + unten, z.linie.repeat(BREITE));
  if (z.leer) return schlicht("blank" + unten, " ");
  if (z.unten) return schlicht("below", esc(z.t.padEnd(BREITE)));
  let html = "", pos = 0;
  for (const w of z.woerter) {
    html += z.t.slice(pos, w.spalte) + wortHtml(w);
    pos = w.spalte + w.gedruckt.length;
  }
  html += " ".repeat(BREITE - pos);
  const artCls = HERVOR.has(z.art) ? " hervor" : FETT.has(z.art) ? " fett" : "";
  const art = `<span class="role${artCls}">${esc(z.art)}</span>`;
  // rechts: in Schritt 3 und 4 die Art der ersetzten Angaben, in Schritt 5 die Warengruppe
  const angaben = [...new Set(z.woerter.filter((w) => w.angabe).map((w) => w.angabe))];
  const angabe = angaben.length ? `<span class="kind">← ${esc(angaben.join(", "))}</span>` : "";
  const gruppe = z.gruppe ? `<span class="cls">${esc(z.gruppe)}</span>`
    : z.oben ? `<span class="cls link">↑ zu ${esc(z.oben.gruppe)}</span>` : "";
  return `<div class="ln${z.fett ? " big" : ""}">${art}`
    + `<span class="paper">${html}</span><span class="label">${angabe}${gruppe}</span></div>`;
}

// ------------------------------------------------------------- nachrechnen

const cent = (s) => Math.round(parseFloat(s.replace(",", ".")) * 100);
const wort = (z, art) => z.woerter.find((w) => w.art === art).text;

function nachrechnen() {
  const posten = ZETTEL.filter((z) => z.gruppe);
  const teile = posten.map((z) => {
    const menge = ZETTEL.find((x) => x.oben === z);
    return menge ? `${wort(menge, "menge")} × ${wort(menge, "stueckpreis")}` : wort(z, "preis");
  });
  const summe = wort(ZETTEL.find((z) => z.art === "Summe"), "preis");
  const ok = posten.reduce((s, z) => s + cent(wort(z, "preis")), 0) === cent(summe);
  return `${teile.join(" + ")} = ${summe} ${ok ? "✓" : "✗"}`;
}

// ------------------------------------------------------------- Seite

function init() {
  const demo = document.getElementById("beispiel");
  if (!demo) return;
  demo.classList.add("js");
  demo.querySelector(".receipt").innerHTML = ZETTEL.map(zeileHtml).join("");
  demo.querySelector(".check-sum").textContent = nachrechnen();

  const steps = [...demo.querySelectorAll(".step")];
  const nav = demo.querySelector(".stepper");
  nav.innerHTML = steps.map((s, i) =>
    `<button type="button" data-step="${i + 1}"><b>${i + 1}</b> ${esc(s.dataset.title)}</button>`).join("");
  const prev = demo.querySelector(".prev"), next = demo.querySelector(".next");
  let current = 1;
  const go = (n, link = true) => {
    current = Math.max(1, Math.min(steps.length, n));
    if (link) history.replaceState(null, "", "#schritt-" + current);
    demo.dataset.step = current;
    steps.forEach((s, i) => (s.hidden = i + 1 !== current));
    nav.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-current", i + 1 === current ? "step" : "false"));
    prev.disabled = current === 1;
    next.disabled = current === steps.length;
  };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) go(+b.dataset.step);
  });
  prev.addEventListener("click", () => go(current - 1));
  next.addEventListener("click", () => go(current + 1));
  demo.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(current + 1);
    if (e.key === "ArrowLeft") go(current - 1);
  });
  const m = location.hash.match(/^#schritt-(\d)$/);
  go(m ? +m[1] : 1, false);
  if (m) demo.scrollIntoView();
}

init();
