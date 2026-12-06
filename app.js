// Mappe Concettuali – interfaccia. Un programma FreeShelf, licenza MIT.
import * as M from "./motore.js";

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const INK = "#1f2a4d", BLU = "#2f5bea";
const I = {
  indietro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  annulla: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 010 11H11"/></svg>',
  ripeti: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 000 11H13"/></svg>',
  figlio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="9" width="8" height="6" rx="2"/><rect x="15" y="4" width="7" height="6" rx="2"/><path d="M10 12h2.5a2 2 0 002-2V7H15"/><path d="M18.5 14v6M15.5 17h6"/></svg>',
  fratello: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="11" height="7" rx="2"/><rect x="4" y="14" width="11" height="7" rx="2" stroke-dasharray="3 2"/><path d="M19.5 14.5v6M16.5 17.5h6"/></svg>',
  collega: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="18" r="3"/><circle cx="19" cy="6" r="3"/><path d="M7.5 16C11 15 10 9 16.5 7.6" stroke-dasharray="3 3"/></svg>',
  matita: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  immagine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2"/><path d="M9 9.5h.01M15 9.5h.01"/></svg>',
  leggi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/></svg>',
  ferma: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  cestino: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  piu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  meno: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  adatta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  esporta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/></svg>',
  testo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L9.5 5h1L16 19M6 14h8"/><path d="M17 12.5c.6-.9 1.6-1.4 2.6-1.2 1 .2 1.4 1 1.4 2V19M21 16c-2.7-.5-4.5.3-4.5 1.6 0 2.1 3.4 1.9 4.5-.4"/></svg>',
  forma: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="6" width="11" height="9" rx="2.5"/><ellipse cx="16" cy="15" rx="5.5" ry="4"/></svg>',
  ramo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  inverti: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>'
};
const EMOJI = ["⭐", "❗", "❓", "💡", "📌", "✅", "❌", "⚠️", "📅", "⏳", "🔑", "📖", "✏️", "🧠", "🎯", "🔍", "🌍", "🌊", "☀️", "🌧️", "🔥", "🌱", "🌳", "🐾", "👤", "👥", "🏛️", "👑", "⚔️", "🏭", "🚂", "⚖️", "🔬", "🧪", "⚛️", "🧬", "➕", "➗", "📐", "💰", "🎵", "🎨", "⚽", "❤️", "🍎", "🏠", "🚀", "🗺️"];

/* ---------------- avvisi e domande ---------------- */
let timerAvviso;
function avvisa(t, ms = 3200) { const a = $("#avviso"); a.textContent = t; a.classList.remove("nascosto"); clearTimeout(timerAvviso); timerAvviso = setTimeout(() => a.classList.add("nascosto"), ms); }
function chiedi(testo, si = "Sì") {
  const d = $("#domanda"); $("#domandaTesto").textContent = testo; $("#domandaSi").textContent = si;
  return new Promise(ok => { $("#domandaSi").onclick = () => { d.close(); ok(true); }; $("#domandaNo").onclick = () => { d.close(); ok(false); }; d.onclose = () => ok(false); d.showModal(); });
}
const risultato = () => dispatchEvent(new Event("freeshelf:risultato"));
const nomeFile = t => (String(t || "Mappa").replace(/[\\/:*?"<>|#&]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "Mappa");
function scarica(blob, nome) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 8000); }

/* ======================================================================
   DISEGNO: la stessa funzione serve per l'editor, le miniature e l'esportazione
   ====================================================================== */
const ctx = document.createElement("canvas").getContext("2d");
const cacheL = new Map();
function larghezza(t, font) { const k = font + "\u0000" + t; let v = cacheL.get(k); if (v === undefined) { ctx.font = font; v = ctx.measureText(t).width; if (cacheL.size > 5000) cacheL.clear(); cacheL.set(k, v); } return v; }
function aCapo(testo, font, max) {
  const out = [];
  for (const para of testo.split("\n")) {
    let riga = "";
    for (const p of para.split(/\s+/).filter(Boolean)) {
      const prova = riga ? riga + " " + p : p;
      if (larghezza(prova, font) <= max) { riga = prova; continue; }
      if (riga) out.push(riga);
      if (larghezza(p, font) <= max * 1.6) { riga = p; continue; } // una parola lunga allarga il riquadro piuttosto che spezzarsi
      riga = ""; // parola lunghissima: la spezza
      for (const c of p) { if (larghezza(riga + c, font) > max && riga) { out.push(riga); riga = c; } else riga += c; }
    }
    out.push(riga);
  }
  return out.length ? out : [""];
}
function misura(m, n) {
  const st = m.stile, f = M.FONT[st.font] || M.FONT.lexend, radice = n.id === m.radice;
  const dim = Math.round(st.dimensione * (radice ? 1.3 : 1));
  const font = `${radice ? f.pesoRadice : f.peso} ${dim}px "${f.famiglia}"`;
  const testo = st.maiuscolo ? n.testo.toLocaleUpperCase("it") : n.testo;
  const max = st.dimensione * (radice ? 12 : 10.5) * (st.font === "opendyslexic" ? 1.45 : 1) * (st.maiuscolo ? 1.2 : 1);
  const righe = aCapo(testo, font, max);
  const lh = dim * (st.font === "opendyslexic" ? 1.45 : 1.32);
  const tw = Math.max(...righe.map(r => larghezza(r, font)));
  const maxReale = Math.max(max, tw);
  const eh = n.emoji ? dim * 1.85 : 0;
  let iw = 0, ih = 0;
  if (n.immagine && n.iw) { const s = Math.min(1, 170 / n.iw, 120 / n.ih); iw = n.iw * s; ih = n.ih * s; }
  const padX = dim * .9, padY = dim * .6;
  const vuoto = !n.testo.trim() && !n.emoji && !n.immagine;
  const th = (vuoto ? 1 : righe.length) * lh;
  let w = Math.max(tw, iw, dim * 2.4) + 2 * padX, h = th + eh + (ih ? ih + dim * .35 : 0) + 2 * padY;
  if (n.forma === "ovale") { w *= 1.22; h *= 1.3; }
  return { w, h, righe, dim, lh, font, famiglia: f.famiglia, peso: radice ? f.pesoRadice : f.peso, eh, iw, ih, padY, max: maxReale, radice, vuoto };
}
function misuraEtichetta(m, t) {
  const st = m.stile, f = M.FONT[st.font] || M.FONT.lexend, dimL = Math.round(st.dimensione * .8);
  if (st.maiuscolo) t = t.toLocaleUpperCase("it");
  const font = `400 ${dimL}px "${f.famiglia}"`;
  return { t, dimL, font, famiglia: f.famiglia, w: larghezza(t, font) + dimL * 1.1, h: dimL * 1.6 };
}
export function misureDi(m) {
  const mis = new Map(); for (const n of m.nodi) mis.set(n.id, misura(m, n));
  // lo spazio per la parola legame, così la disposizione automatica non la schiaccia tra i concetti
  for (const a of m.archi) if (a.ramo && a.etichetta && mis.has(a.a)) mis.get(a.a).etW = misuraEtichetta(m, a.etichetta).w;
  return mis;
}

function puntiArco(m, a, mis) {
  const A = M.nodo(m, a.da), B = M.nodo(m, a.a), ma = mis.get(a.da), mb = mis.get(a.a);
  if (!A || !B || !ma || !mb) return null;
  const dx = B.x - A.x, dy = B.y - A.y, disp = m.stile.disposizione;
  let o;
  if (a.ramo && disp === "mentale") o = "h";
  else if (a.ramo && disp === "albero") o = "v";
  else o = Math.abs(dx) - (ma.w + mb.w) / 2 > Math.abs(dy) - (ma.h + mb.h) / 2 ? "h" : "v";
  let s, e, c1, c2;
  if (o === "h") {
    const sx = Math.sign(dx) || 1;
    s = [A.x + sx * ma.w / 2, A.y]; e = [B.x - sx * mb.w / 2, B.y];
    const k = (e[0] - s[0]) / 2; c1 = [s[0] + k, s[1]]; c2 = [e[0] - k, e[1]];
  } else {
    const sy = Math.sign(dy) || 1;
    s = [A.x, A.y + sy * ma.h / 2]; e = [B.x, B.y - sy * mb.h / 2];
    const k = (e[1] - s[1]) / 2; c1 = [s[0], s[1] + k]; c2 = [e[0], e[1] - k];
  }
  if (!a.ramo) {
    // i collegamenti trasversali fanno un arco, così non passano sotto agli altri concetti
    const R = M.nodo(m, m.radice), lx = e[0] - s[0], ly = e[1] - s[1], L = Math.hypot(lx, ly) || 1;
    let nx = -ly / L, ny = lx / L;
    const midx = (s[0] + e[0]) / 2, midy = (s[1] + e[1]) / 2, dot = nx * (midx - R.x) + ny * (midy - R.y);
    if (dot < 0 || (Math.abs(dot) < 20 && ny < 0)) { nx = -nx; ny = -ny; }
    const off = Math.min(220, Math.max(60, L * .3)) * 1.33;
    c1 = [s[0] + lx * .25 + nx * off, s[1] + ly * .25 + ny * off]; c2 = [s[0] + lx * .75 + nx * off, s[1] + ly * .75 + ny * off];
  }
  const mx = (s[0] + 3 * c1[0] + 3 * c2[0] + e[0]) / 8, my = (s[1] + 3 * c1[1] + 3 * c2[1] + e[1]) / 8;
  return { d: `M${s[0].toFixed(1)},${s[1].toFixed(1)} C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${e[0].toFixed(1)},${e[1].toFixed(1)}`, mx, my };
}

function disegna(m, mis, o = {}) {
  const p = o.prefisso || "x";
  const vis = new Set(m.nodi.filter(n => M.visibile(m, n.id)).map(n => n.id));
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const bordo = (a, b, c, d) => { x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, c); y1 = Math.max(y1, d); };
  const st = m.stile, f = M.FONT[st.font] || M.FONT.lexend;
  const dimL = Math.round(st.dimensione * .8);
  let archi = "", nodi = "", etichette = "";
  for (const a of m.archi) {
    if (!vis.has(a.da) || !vis.has(a.a)) continue;
    const pt = puntiArco(m, a, mis); if (!pt) continue;
    const scelto = o.sel?.tipo === "arco" && o.sel.id === a.id;
    const freccia = a.etichetta || !a.ramo;
    const col = scelto ? BLU : INK;
    archi += `<g class="arco" data-id="${a.id}">${o.esporta ? "" : `<path class="colpo" d="${pt.d}" fill="none" stroke="transparent" stroke-width="16"/>`}<path d="${pt.d}" fill="none" stroke="${col}" stroke-width="${scelto ? 3.5 : 2.5}" stroke-linecap="round"${a.ramo ? "" : ' stroke-dasharray="8 6"'}${freccia ? ` marker-end="url(#${p}${scelto ? "fb" : "f"})"` : ""}/>`;
    if (a.etichetta) {
      const { t, w, h } = misuraEtichetta(m, a.etichetta);
      etichette += `<g class="arco" data-id="${a.id}" transform="translate(${pt.mx.toFixed(1)},${pt.my.toFixed(1)})"><rect x="${(-w / 2).toFixed(1)}" y="${(-h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(h / 2).toFixed(1)}" fill="#fff" stroke="${scelto ? BLU : "#c4cce2"}" stroke-width="1.5"/><text text-anchor="middle" y="${(dimL * .35).toFixed(1)}" font-family="${esc(f.famiglia)}, sans-serif" font-size="${dimL}" fill="${INK}" font-style="italic">${esc(t)}</text></g>`;
      bordo(pt.mx - w / 2, pt.my - h / 2, pt.mx + w / 2, pt.my + h / 2);
    }
    archi += "</g>";
  }
  for (const n of m.nodi) {
    if (!vis.has(n.id)) continue;
    const q = mis.get(n.id), w = q.w, h = q.h, x = n.x - w / 2, y = n.y - h / 2;
    bordo(x - 8, y - 8, x + w + 8, y + h + 8);
    const scelto = o.sel?.tipo === "nodo" && o.sel.id === n.id;
    const cls = ["nodo", o.trascinati?.has(n.id) ? "trascinato" : "", o.bersaglio === n.id ? "bersaglio" : "", o.modifica === n.id ? "modifica-testo" : ""].join(" ");
    const sw = q.radice ? 3 : 2;
    const fill = M.colore(n.colore);
    let forma;
    if (n.forma === "ovale") forma = (dx, dy, extra) => `<ellipse ${extra} cx="${(w / 2 + dx).toFixed(1)}" cy="${(h / 2 + dy).toFixed(1)}" rx="${(w / 2).toFixed(1)}" ry="${(h / 2).toFixed(1)}"/>`;
    else { const rx = n.forma === "pillola" ? h / 2 : n.forma === "rettangolo" ? 3 : Math.min(14, h / 2); forma = (dx, dy, extra) => `<rect ${extra} x="${dx}" y="${dy}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx.toFixed(1)}"/>`; }
    let g = `<g class="${cls.trim()}" data-id="${n.id}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">`;
    g += forma(3, 4, `fill="${INK}" opacity=".18"`);
    g += forma(0, 0, `class="forma" fill="${fill}" stroke="${INK}" stroke-width="${sw}"`);
    let cima = q.padY + (n.forma === "ovale" ? (h - (h / 1.3)) / 2 : 0);
    if (n.emoji) { g += `<text x="${(w / 2).toFixed(1)}" y="${(cima + q.eh * .78).toFixed(1)}" text-anchor="middle" font-size="${(q.dim * 1.5).toFixed(0)}">${esc(n.emoji)}</text>`; cima += q.eh; }
    if (n.immagine && q.iw) { g += `<image href="${n.immagine}" x="${((w - q.iw) / 2).toFixed(1)}" y="${cima.toFixed(1)}" width="${q.iw.toFixed(1)}" height="${q.ih.toFixed(1)}" preserveAspectRatio="xMidYMid meet"/>`; cima += q.ih + q.dim * .35; }
    if (q.vuoto && o.segnaposto) g += `<text class="testo" x="${(w / 2).toFixed(1)}" y="${(cima + q.lh / 2 + q.dim * .35).toFixed(1)}" text-anchor="middle" font-family="${esc(q.famiglia)}, sans-serif" font-size="${q.dim}" fill="#9aa3c2">…</text>`;
    else {
      g += `<text class="testo" text-anchor="middle" font-family="${esc(q.famiglia)}, sans-serif" font-weight="${q.peso}" font-size="${q.dim}" fill="${INK}">`;
      q.righe.forEach((r, i) => { g += `<tspan x="${(w / 2).toFixed(1)}" y="${(cima + q.lh * i + q.lh / 2 + q.dim * .35).toFixed(1)}">${esc(r) || " "}</tspan>`; });
      g += `</text>`;
    }
    if (n.chiuso) {
      const quanti = M.discendenti(m, n.id).length;
      const sotto = st.disposizione === "albero", sx = n.x < (M.nodo(m, m.radice)?.x ?? 0) - 1;
      const bx = sotto ? w / 2 : sx ? -22 : w + 22, by = sotto ? h + 22 : h / 2;
      g += `<g data-apri="${n.id}" style="cursor:pointer"><circle cx="${bx}" cy="${by}" r="13" fill="#fff" stroke="${INK}" stroke-width="2"/><text x="${bx}" y="${by + 4.5}" text-anchor="middle" font-family="Lexend, sans-serif" font-size="12" font-weight="700" fill="${INK}">+${quanti}</text></g>`;
      bordo(n.x - w / 2 - 30, y, n.x + w / 2 + 30, y + h + 30);
    }
    if (scelto) g += `<rect x="-7" y="-7" width="${(w + 14).toFixed(1)}" height="${(h + 14).toFixed(1)}" rx="${n.forma === "pillola" || n.forma === "ovale" ? ((h + 14) / 2).toFixed(1) : 18}" fill="none" stroke="${BLU}" stroke-width="3" stroke-dasharray="8 5"/>`;
    g += "</g>";
    nodi += g;
  }
  if (x0 === Infinity) { x0 = -100; y0 = -50; x1 = 100; y1 = 50; }
  const defs = `<defs>${[["f", INK], ["fb", BLU]].map(([id, c]) => `<marker id="${p}${id}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0,0.5 L10,5 L0,9.5 z" fill="${c}"/></marker>`).join("")}</defs>`;
  return { markup: defs + `<g class="archi">${archi}</g><g class="nodi">${nodi}</g><g class="etichette">${etichette}</g>`, bordi: { x0, y0, x1, y1 } };
}
function preparata(m) { const mis = misureDi(m); M.disponi(m, mis); return mis; }
function svgMini(m, cls = "") {
  const copia = JSON.parse(JSON.stringify(m)); const mis = preparata(copia);
  const { markup, bordi: b } = disegna(copia, mis, { prefisso: "m" + copia.id });
  const pad = 30, w = b.x1 - b.x0 + 2 * pad, h = b.y1 - b.y0 + 2 * pad;
  return `<svg class="${cls}" viewBox="${b.x0 - pad} ${b.y0 - pad} ${w} ${h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${markup}</svg>`;
}

/* ======================================================================
   NAVIGAZIONE
   ====================================================================== */
const app = $("#app");
let chiudiVista = null;
async function vai() {
  if (chiudiVista) { chiudiVista(); chiudiVista = null; }
  const h = location.hash;
  if (/[#&]m=/.test(h)) {
    try { const m = M.mappaDaLink(h); m.titolo = m.titolo || "Mappa ricevuta"; await M.salva(m); history.replaceState(null, "", "#/mappa/" + m.id); avvisa("Mappa ricevuta: ora è tra le tue mappe"); }
    catch (e) { console.error(e); avvisa("Il link della mappa non è completo."); history.replaceState(null, "", "#/"); }
    return vai();
  }
  const mm = h.match(/^#\/mappa\/([a-z0-9]+)/);
  if (mm) { const m = await M.carica(mm[1]); if (m) return editor(m); location.hash = "#/"; return; }
  if (h === "#/appunti") return appunti();
  return home();
}
addEventListener("hashchange", vai);
await Promise.all(Object.values(M.FONT).map(f => document.fonts.load(`${f.peso} 20px "${f.famiglia}"`).catch(() => {}))).catch(() => {});
await document.fonts.load('700 20px "Lexend"').catch(() => {});

async function nuova(m) { await M.salva(m); location.hash = "#/mappa/" + m.id; }
function apriFile() {
  const i = document.createElement("input"); i.type = "file"; i.accept = ".json,application/json";
  i.onchange = async () => { try { const m = M.daFile(await i.files[0].text()); await nuova(m); } catch (e) { avvisa(e.message || "Non riesco ad aprire il file."); } };
  i.click();
}

/* ---------------- home ---------------- */
async function home() {
  document.title = "Mappe Concettuali – mappe e schemi per studiare, gratis";
  const mie = await M.tutte();
  const vetrina = M.mappaEsempio(M.ESEMPI[0]);
  app.innerHTML = `
  <div id="home" class="quaderno">
    <header class="testata"><span class="marchio">${logo()}Mappe Concettuali</span><span class="spinta"></span><a href="https://freeshelf-it.github.io/" style="font-size:15px">Un programma FreeShelf</a></header>
    <main class="home">
      <section class="eroe">
        <div>
          <h1>Le mappe per studiare, fatte in un attimo.</h1>
          <p>Scrivi i concetti e collegali, oppure incolla gli appunti: la mappa si costruisce da sola. Caratteri ad alta leggibilità, stampato maiuscolo e lettura ad alta voce per chi ha un DSA. Gratis, senza account.</p>
          <div class="azioni">
            <button class="btn primario" id="nuovaVuota">${I.piu}Nuova mappa</button>
            <a class="btn" href="#/appunti">Dagli appunti</a>
            <button class="btn" id="apriFile">Apri un file</button>
          </div>
        </div>
        <div class="vetrina quaderno">${svgMini(vetrina)}</div>
      </section>
      <div class="punti">
        <div class="punto"><b>Dagli appunti</b><span>Una scaletta o un testo del libro diventano una mappa.</span></div>
        <div class="punto"><b>Pensata per i DSA</b><span>Lexend, Atkinson o OpenDyslexic, maiuscolo e voce.</span></div>
        <div class="punto"><b>Pronta per l'interrogazione</b><span>Scarica il PDF o l'immagine da stampare.</span></div>
        <div class="punto"><b>Resta tua</b><span>Le mappe stanno nel tuo browser. Le condividi con un link.</span></div>
      </div>
      <h2>Le tue mappe</h2>
      ${mie.length ? `<div class="griglia" id="mie">${mie.map(m => `
        <div class="scheda" role="link" tabindex="0" data-mappa="${m.id}">
          <div class="mini quaderno">${svgMini(m)}</div>
          <div class="info"><b>${esc(m.titolo || "Mappa")}<small>${m.nodi.length} concetti · ${new Date(m.modificata).toLocaleDateString("it-IT", { day: "numeric", month: "short" })}</small></b>
          <button class="menu" data-menu="${m.id}" aria-label="Altre azioni per ${esc(m.titolo)}">⋯</button></div>
        </div>`).join("")}</div>` : `<p class="vuoto">Qui troverai le mappe che crei. Restano salvate in questo browser: per portarle su un altro dispositivo usa <b>Esporta → File della mappa</b> o un link.</p>`}
      <h2>Parti da un esempio</h2>
      <div class="griglia">${M.ESEMPI.map((e, i) => `
        <div class="scheda" role="button" tabindex="0" data-esempio="${i}"><div class="mini quaderno">${svgMini(M.mappaEsempio(e))}</div><div class="info"><b>${esc(e.nome)}<small>${e.disposizione === "albero" ? "Schema ad albero" : "Mappa mentale"}</small></b></div></div>`).join("")}</div>
    </main>
    <footer><p>Le mappe restano nel tuo browser: nessun account, nessun dato inviato. Caratteri Lexend, Atkinson Hyperlegible e OpenDyslexic (SIL Open Font License). Lettura dei PDF con PDF.js (Apache 2.0); AI opzionale con Gemma 4 di Google (Apache 2.0) e Transformers.js. Un programma <a href="https://freeshelf-it.github.io/">FreeShelf</a>, gratis e open source (MIT) · <a href="https://github.com/Freeshelf-it/mappe-concettuali">codice</a></p></footer>
  </div>`;
  $("#nuovaVuota").onclick = () => nuova(M.mappaVuota("Concetto principale"));
  $("#apriFile").onclick = apriFile;
  $$("[data-esempio]").forEach(s => { const apri = () => { const m = M.mappaEsempio(M.ESEMPI[+s.dataset.esempio]); nuova(m); }; s.onclick = apri; s.onkeydown = e => e.key === "Enter" && apri(); });
  $$("[data-mappa]").forEach(s => { s.onclick = e => { if (!e.target.closest("[data-menu]")) location.hash = "#/mappa/" + s.dataset.mappa; }; s.onkeydown = e => e.key === "Enter" && e.target === s && (location.hash = "#/mappa/" + s.dataset.mappa); });
  $$("[data-menu]").forEach(b => b.onclick = e => {
    e.stopPropagation();
    const id = b.dataset.menu, r = b.getBoundingClientRect();
    menu(r.right - 220 + scrollX, r.bottom + 6 + scrollY, [
      ["Duplica", async () => { const m = await M.carica(id); m.id = M.nuovoId(); m.titolo += " (copia)"; m.modificata = Date.now(); await M.salva(m); home(); }],
      ["Elimina", async () => { const m = await M.carica(id); if (await chiedi(`Eliminare la mappa "${m.titolo}"? Non si può recuperare.`, "Elimina")) { await M.cancella(id); home(); } }]
    ], document.body);
  });
}
function logo() { return `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 20L8 9M20 20l13-8M20 20l-1 13" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="11" y="14" width="18" height="12" rx="4" fill="#ffd84d" stroke="${INK}" stroke-width="2.5"/><circle cx="7" cy="8" r="5" fill="#8cc8ff" stroke="${INK}" stroke-width="2.5"/><circle cx="34" cy="10" r="5" fill="#ff9fc0" stroke="${INK}" stroke-width="2.5"/><circle cx="19" cy="34" r="5" fill="#7fe0b0" stroke="${INK}" stroke-width="2.5"/></svg>`; }
function menu(x, y, voci, dove) {
  $$(".pop.menu-rapido").forEach(p => p.remove());
  const p = document.createElement("div"); p.className = "pop menu-rapido"; p.style.cssText = `left:${Math.max(8, x)}px;top:${y}px;min-width:200px;position:absolute`;
  p.innerHTML = voci.map((v, i) => `<button class="voce" data-i="${i}">${v[0]}</button>`).join("");
  dove.appendChild(p);
  p.onclick = e => { const b = e.target.closest("[data-i]"); if (b) { p.remove(); voci[+b.dataset.i][1](); } };
  setTimeout(() => addEventListener("pointerdown", function via(e) { if (!p.contains(e.target)) { p.remove(); removeEventListener("pointerdown", via, true); } }, true));
}

/* ---------------- dagli appunti ---------------- */
let iaWorker = null, iaRichiesta = 0;
function appunti() {
  document.title = "Dagli appunti alla mappa – Mappe Concettuali";
  app.innerHTML = `
  <div class="quaderno" style="min-height:100%">
    <header class="testata"><a class="marchio" href="#/" style="color:inherit;text-decoration:none">${logo()}Mappe Concettuali</a></header>
    <main class="foglio">
      <p style="margin:10px 0 0"><a href="#/">← Le tue mappe</a></p>
      <h1>Dagli appunti alla mappa</h1>
      <p class="sotto">Incolla una <b>scaletta</b> (con trattini o rientri): diventa subito una mappa, ogni rientro è un ramo. Oppure incolla un <b>testo del libro</b>: un'AI che gira sul tuo computer trova i concetti principali.</p>
      <textarea class="appunti" id="testo" placeholder="La cellula
- Nucleo
  - (contiene il) DNA
- Citoplasma
- Membrana
  - (regola gli) scambi con l'esterno"></textarea>
      <div class="riga">
        <button class="btn" id="file">Carica un file</button><span class="nota">.txt, PDF o Word</span>
        <span class="spinta"></span>
        <span class="segmenti" id="disp"><button data-d="mentale" aria-pressed="true">Mappa mentale</button><button data-d="albero" aria-pressed="false">Albero</button></span>
      </div>
      <p class="nota" id="capito" style="min-height:1.5em;margin:4px 0"></p>
      <div class="riga"><button class="btn primario" id="crea" disabled>Crea la mappa</button><button class="btn nascosto" id="righe">Ogni riga è un concetto</button><button class="btn nascosto" id="fermaIa">Ferma</button></div>
      <div id="zonaIa" class="nascosto"><p class="nota" id="statoIa"></p><div class="anteprima-ia" id="anteprimaIa"></div></div>
      <p class="avviso" style="margin-top:22px"><b>L'AI è facoltativa e gira sul tuo computer</b> (Gemma 4 di Google): gli appunti non escono dal browser. Si scarica una volta sola, circa 3 GB, e va meglio con una scheda grafica e Chrome o Edge aggiornati. Controlla sempre la mappa: l'AI può sbagliare o dimenticare qualcosa.</p>
      <p class="nota">Per mettere una parola sul collegamento scrivila tra parentesi all'inizio della voce: <b>- (è formata da) Atomi</b>.</p>
    </main>
  </div>`;
  let disp = "mentale";
  $$("#disp button").forEach(b => b.onclick = () => { disp = b.dataset.d; $$("#disp button").forEach(x => x.setAttribute("aria-pressed", x === b)); });
  const t = $("#testo");
  const aggiorna = () => {
    const v = t.value.trim(), scaletta = M.sembraScaletta(v);
    $("#crea").disabled = !v;
    $("#crea").textContent = !v || scaletta ? "Crea la mappa" : "Trova i concetti con l'AI";
    $("#righe").classList.toggle("nascosto", !v || scaletta);
    $("#capito").textContent = !v ? "" : scaletta ? "È una scaletta: ogni rientro diventa un ramo." : v.split("\n").filter(Boolean).length > 1 && v.length < 600 ? "Sembra un elenco senza rientri: puoi usare ogni riga come concetto, oppure farti aiutare dall'AI." : "È un testo: l'AI trova i concetti principali e li organizza.";
  };
  t.oninput = aggiorna;
  t.onkeydown = e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !$("#crea").disabled) $("#crea").click(); };
  $("#file").onclick = () => {
    const i = document.createElement("input"); i.type = "file"; i.accept = ".txt,.md,.pdf,.docx,text/plain,application/pdf";
    i.onchange = async () => {
      const f = i.files[0]; if (!f) return; const n = f.name.toLowerCase();
      $("#capito").textContent = "Leggo " + f.name + "…";
      try { t.value = n.endsWith(".pdf") ? await M.testoDaPdf(await f.arrayBuffer()) : n.endsWith(".docx") ? M.testoDaDocx(await f.arrayBuffer()) : await f.text(); }
      catch (e) { console.error(e); avvisa("Non riesco a leggere questo file."); }
      aggiorna();
    };
    i.click();
  };
  const crea = async m => { if (!m || m.nodi.length < 2) { avvisa("Non ho trovato concetti: prova a mettere una voce per riga."); return; } m.stile.disposizione = disp; await nuova(m); };
  $("#righe").onclick = () => crea(M.daScaletta(t.value.split("\n").map(r => r.trim()).filter(Boolean).map((r, i) => i ? "- " + r : r).join("\n")));
  $("#crea").onclick = () => {
    const v = t.value.trim();
    if (M.sembraScaletta(v)) return crea(M.daScaletta(v));
    conIa(v, crea);
  };
  chiudiVista = () => { if (iaWorker) iaWorker.postMessage({ tipo: "ferma" }); };
}
function conIa(testo, fatto) {
  $("#zonaIa").classList.remove("nascosto"); $("#crea").disabled = true; $("#fermaIa").classList.remove("nascosto");
  $("#statoIa").textContent = "Preparo il modello…"; $("#anteprimaIa").textContent = "";
  if (!iaWorker) iaWorker = new Worker("ia-worker.js", { type: "module" });
  const richiesta = ++iaRichiesta;
  const fine = () => { $("#crea") && ($("#crea").disabled = false); $("#fermaIa")?.classList.add("nascosto"); };
  $("#fermaIa").onclick = () => { iaWorker.postMessage({ tipo: "ferma" }); };
  iaWorker.onmessage = e => {
    const d = e.data, stato = $("#statoIa"); if (!stato) return;
    if (d.tipo === "download") stato.textContent = `Scarico il modello AI (una volta sola): ${Math.round(d.totale ? d.presi / d.totale * 100 : 0)}%`;
    if (d.tipo === "pronto") stato.textContent = d.dispositivo === "webgpu" ? "Leggo il testo e trovo i concetti…" : "Leggo il testo e trovo i concetti (senza scheda grafica ci vorrà qualche minuto)…";
    if (d.richiesta !== richiesta) return;
    if (d.tipo === "pezzo") $("#anteprimaIa").textContent = d.testo;
    if (d.tipo === "fine") { fine(); stato.textContent = ""; const m = M.daScaletta(d.testo, "Mappa"); fatto(m); }
    if (d.tipo === "errore") { fine(); stato.textContent = "L'AI non è partita su questo computer: " + d.messaggio; }
  };
  iaWorker.postMessage({ tipo: "scrivi", richiesta, scelta: "rapida", massimo: 700, messaggi: [{ role: "user", content:
`Sei un insegnante. Leggi il testo e crea una mappa concettuale per studiarlo, in italiano.
Regole:
- Prima riga: il concetto principale (da 2 a 5 parole), senza trattino.
- Sotto, un elenco con il trattino, rientrato di due spazi per ogni livello, al massimo 3 livelli.
- Ogni voce è breve: parole chiave, al massimo 6 parole, niente frasi lunghe.
- Quando aiuta a capire il legame, metti all'inizio della voce una parola-legame tra parentesi, per esempio: - (è formata da) Atomi
- Da 12 a 30 voci in tutto. Usa solo informazioni presenti nel testo.
- Rispondi solo con la mappa, senza introduzione e senza commenti.

Testo:
"""
${testo.slice(0, 7000)}
"""` }] });
}

/* ======================================================================
   EDITOR
   ====================================================================== */
function editor(m) {
  document.title = (m.titolo || "Mappa") + " – Mappe Concettuali";
  app.innerHTML = `
  <div id="editorMappa">
    <div class="barra">
      <a class="ico" href="#/" aria-label="Le tue mappe" title="Le tue mappe">${I.indietro}</a>
      <input id="titolo" aria-label="Titolo della mappa" maxlength="120">
      <button class="ico" id="annulla" title="Annulla (Ctrl+Z)" aria-label="Annulla">${I.annulla}</button>
      <button class="ico" id="ripeti" title="Ripeti (Ctrl+Y)" aria-label="Ripeti">${I.ripeti}</button>
      <span class="spinta"></span>
      <span class="segmenti" id="disp" role="group" aria-label="Disposizione"><button data-d="mentale">Mappa mentale</button><button data-d="albero">Albero</button><button data-d="libera">Libera</button></span>
      <span class="sep"></span>
      <button class="ico" id="btnTesto" aria-haspopup="true">${I.testo}<span class="testo-ico">Testo</span></button>
      <button class="ico" id="btnEsporta" aria-haspopup="true">${I.esporta}<span class="testo-ico">Esporta</span></button>
    </div>
    <div class="area quaderno" id="area">
      <svg id="tela" role="application" aria-label="Mappa: usa Tab per un nuovo ramo, Invio per un concetto accanto, le frecce per muoverti"><g id="vista"><g id="contenuto"></g></g></svg>
      <textarea id="scrittura" class="nascosto" aria-label="Testo del concetto" spellcheck="true"></textarea>
      <input id="scritturaArco" class="nascosto" aria-label="Parola legame" placeholder="parola legame" maxlength="60">
      <div class="fluttua nascosto" id="barraNodo"></div>
      <div class="fluttua" id="zoom"><button class="ico" id="zPiu" aria-label="Ingrandisci">${I.piu}</button><button class="ico" id="zAdatta" aria-label="Mostra tutta la mappa">${I.adatta}</button><button class="ico" id="zMeno" aria-label="Rimpicciolisci">${I.meno}</button></div>
      <div class="aiuto" id="aiuto"><b>Doppio clic</b> per scrivere · <kbd>Tab</kbd> nuovo ramo · <kbd>Invio</kbd> concetto accanto · trascina un concetto sopra un altro per spostarlo. <button id="aiutoVia">Ho capito</button></div>
    </div>
  </div>`;
  if (localStorage.getItem("mc-aiuto-visto")) $("#aiuto").remove(); else $("#aiutoVia").onclick = () => { localStorage.setItem("mc-aiuto-visto", "1"); $("#aiuto").remove(); };

  const tela = $("#tela"), area = $("#area"), cont = $("#contenuto");
  let sel = { tipo: "nodo", id: m.radice }, mis = new Map(), vista = { x: 0, y: 0, k: 1 };
  let storia = [], futuro = [], modo = "", inModifica = null, opzDisegno = {};
  const istantanea = () => JSON.stringify({ titolo: m.titolo, stile: m.stile, nodi: m.nodi, archi: m.archi, radice: m.radice });
  const ripristina = s => { Object.assign(m, JSON.parse(s)); };
  const auto = () => m.stile.disposizione !== "libera";

  /* salvataggio */
  let timerSalva = null;
  const salvaPresto = () => { clearTimeout(timerSalva); timerSalva = setTimeout(() => { m.modificata = Date.now(); M.salva(m).catch(e => { console.error(e); avvisa("Non riesco a salvare: il browser potrebbe avere la memoria piena."); }); }, 350); };
  const salvaOra = () => { if (timerSalva) { clearTimeout(timerSalva); timerSalva = null; m.modificata = Date.now(); M.salva(m).catch(() => {}); } };

  /* disegno */
  function ridisegna(disponi = false) {
    mis = misureDi(m);
    if (disponi && auto()) M.disponi(m, mis);
    if (sel && (sel.tipo === "nodo" ? !M.nodo(m, sel.id) || !M.visibile(m, sel.id) : !m.archi.some(a => a.id === sel.id))) sel = null;
    cont.innerHTML = disegna(m, mis, { prefisso: "e", sel, modifica: inModifica, segnaposto: true, ...opzDisegno }).markup;
    aggiornaBarre();
    if (inModifica) posizionaScrittura();
  }
  function applicaVista() {
    $("#vista").setAttribute("transform", `translate(${vista.x.toFixed(1)},${vista.y.toFixed(1)}) scale(${vista.k.toFixed(4)})`);
    area.style.backgroundSize = `${24 * vista.k}px ${24 * vista.k}px`;
    area.style.backgroundPosition = `${vista.x}px ${vista.y}px`;
    if (inModifica) posizionaScrittura();
    if (!$("#scritturaArco").classList.contains("nascosto")) posizionaArco();
  }
  function adatta() {
    const b = disegna(m, mis).bordi, r = tela.getBoundingClientRect();
    const pad = 60, sotto = 80;
    const k = Math.min(1.4, Math.max(.2, Math.min((r.width - 2 * pad) / (b.x1 - b.x0), (r.height - pad - sotto) / (b.y1 - b.y0))));
    vista = { k, x: r.width / 2 - (b.x0 + b.x1) / 2 * k, y: (r.height - sotto + pad) / 2 - (b.y0 + b.y1) / 2 * k };
    if (k < .5) { // mappa grande su uno schermo piccolo: meglio leggibile, centrata sul concetto principale
      const R = M.nodo(m, m.radice); vista.k = .55; vista.x = r.width / 2 - R.x * .55; vista.y = (r.height - sotto + pad) / 2 - R.y * .55;
    }
    applicaVista();
  }
  const mondo = (cx, cy) => { const r = tela.getBoundingClientRect(); return [(cx - r.left - vista.x) / vista.k, (cy - r.top - vista.y) / vista.k]; };
  function zoomA(k, cx, cy) {
    const r = tela.getBoundingClientRect(); cx ??= r.left + r.width / 2; cy ??= r.top + r.height / 2;
    k = Math.min(3, Math.max(.2, k));
    const [wx, wy] = mondo(cx, cy);
    vista.k = k; vista.x = cx - r.left - wx * k; vista.y = cy - r.top - wy * k; applicaVista();
  }
  function mostraNodo(id) {
    const n = M.nodo(m, id), q = mis.get(id); if (!n || !q) return;
    const r = tela.getBoundingClientRect();
    const sx = n.x * vista.k + vista.x, sy = n.y * vista.k + vista.y, mw = q.w * vista.k / 2 + 30, mh = q.h * vista.k / 2 + 30;
    if (sx - mw < 0) vista.x += mw - sx; if (sx + mw > r.width) vista.x -= sx + mw - r.width;
    if (sy - mh < 0) vista.y += mh - sy; if (sy + mh > r.height - 90) vista.y -= sy + mh - (r.height - 90);
    applicaVista();
  }

  /* modifiche con annulla */
  function cambia(fn, disponi = true) { storia.push(istantanea()); if (storia.length > 150) storia.shift(); futuro = []; fn(); ridisegna(disponi); salvaPresto(); }
  function annulla() { chiudiScrittura(true); if (!storia.length) return; futuro.push(istantanea()); ripristina(storia.pop()); $("#titolo").value = m.titolo; ridisegna(); salvaPresto(); }
  function ripeti() { chiudiScrittura(true); if (!futuro.length) return; storia.push(istantanea()); ripristina(futuro.pop()); $("#titolo").value = m.titolo; ridisegna(); salvaPresto(); }

  /* barre */
  function aggiornaBarre() {
    $("#annulla").disabled = !storia.length; $("#ripeti").disabled = !futuro.length;
    $$("#disp button").forEach(b => b.setAttribute("aria-pressed", b.dataset.d === m.stile.disposizione));
    const b = $("#barraNodo");
    if (!sel || modo) { b.classList.add("nascosto"); return; }
    b.classList.remove("nascosto");
    const chiave = sel.tipo + sel.id + JSON.stringify(sel.tipo === "nodo" ? M.nodo(m, sel.id) : m.archi.find(a => a.id === sel.id)) + parlando;
    if (b.dataset.chiave === chiave) return; b.dataset.chiave = chiave;
    if (sel.tipo === "arco") {
      const a = m.archi.find(x => x.id === sel.id);
      b.innerHTML = `<button class="ico" data-az="etichetta">${I.matita}Parola legame</button>${a.ramo ? "" : `<button class="ico" data-az="inverti">${I.inverti}Inverti</button>`}<span class="sep"></span><button class="ico" data-az="elimina" aria-label="Elimina il collegamento">${I.cestino}</button>`;
      return;
    }
    const n = M.nodo(m, sel.id), haFigli = M.figli(m, n.id).length > 0;
    b.innerHTML = `
      <button class="ico" data-az="figlio" title="Nuovo ramo (Tab)">${I.figlio}<span class="testo-ico">Ramo</span></button>
      <button class="ico" data-az="fratello" title="Concetto accanto (Invio)">${I.fratello}<span class="testo-ico">Accanto</span></button>
      <button class="ico" data-az="scrivi" title="Scrivi (doppio clic)">${I.matita}</button>
      <button class="ico" data-az="collega" title="Collega a un altro concetto">${I.collega}<span class="testo-ico">Collega</span></button>
      <span class="sep"></span>
      <span class="campioni">${M.COLORI.map(c => `<button data-colore="${c.id}" style="background:${c.hex}" aria-label="${c.nome}" title="${c.nome}" aria-pressed="${n.colore === c.id}"></button>`).join("")}</span>
      <button class="ico" data-az="forma" title="Forma">${I.forma}</button>
      <button class="ico" data-az="immagine" title="Emoji o immagine">${I.immagine}</button>
      ${haFigli ? `<button class="ico" data-az="ramo" title="${n.chiuso ? "Apri il ramo" : "Chiudi il ramo"}">${n.chiuso ? "Apri" : "Chiudi"}${I.ramo}</button>` : ""}
      <button class="ico" data-az="leggi" title="${parlando ? "Ferma la lettura" : n.id === m.radice ? "Leggi tutta la mappa" : "Leggi questo ramo"}">${parlando ? I.ferma : I.leggi}</button>
      ${n.id === m.radice ? "" : `<button class="ico" data-az="elimina" title="Elimina (Canc)" aria-label="Elimina">${I.cestino}</button>`}`;
  }
  $("#barraNodo").onclick = e => {
    const c = e.target.closest("[data-colore]");
    if (c) return cambia(() => { M.nodo(m, sel.id).colore = c.dataset.colore; }, false);
    const b = e.target.closest("[data-az]"); if (!b) return;
    const az = b.dataset.az;
    if (sel.tipo === "arco") {
      if (az === "etichetta") apriArco(sel.id);
      if (az === "inverti") cambia(() => { const a = m.archi.find(x => x.id === sel.id); [a.da, a.a] = [a.a, a.da]; }, false);
      if (az === "elimina") eliminaScelto();
      return;
    }
    if (az === "figlio") nuovoFiglio();
    if (az === "fratello") nuovoFratello();
    if (az === "scrivi") apriScrittura(sel.id);
    if (az === "collega") { modo = "collega"; tela.classList.add("collego"); aggiornaBarre(); avvisa("Tocca il concetto da collegare (Esc per annullare)", 4000); }
    if (az === "forma") popForma(b);
    if (az === "immagine") popImmagine(b);
    if (az === "ramo") cambia(() => { const n = M.nodo(m, sel.id); n.chiuso = !n.chiuso; });
    if (az === "leggi") leggi(sel.id);
    if (az === "elimina") eliminaScelto();
    if (!inModifica && !arcoInModifica && !["forma", "immagine"].includes(az)) tela.focus({ preventScroll: true });
  };

  function nuovoFiglio() {
    const da = sel?.tipo === "nodo" ? sel.id : m.radice;
    let n; cambia(() => { n = M.aggiungiFiglio(m, da, ""); if (!auto()) posLibera(n, da); });
    sel = { tipo: "nodo", id: n.id }; ridisegna(); mostraNodo(n.id); apriScrittura(n.id, { nuovo: true });
  }
  function nuovoFratello() {
    if (!sel || sel.tipo !== "nodo" || sel.id === m.radice || !M.padre(m, sel.id)) return nuovoFiglio();
    let n; const vicino = sel.id;
    cambia(() => { n = M.aggiungiFratello(m, vicino, ""); if (!auto()) { const q = M.nodo(m, vicino); n.x = q.x; n.y = q.y + (mis.get(vicino)?.h || 50) + 24; } });
    sel = { tipo: "nodo", id: n.id }; ridisegna(); mostraNodo(n.id); apriScrittura(n.id, { nuovo: true });
  }
  function posLibera(n, da) {
    const p = M.nodo(m, da), q = mis.get(da), quanti = M.figli(m, da).length - 1;
    const lato = p.x < M.nodo(m, m.radice).x ? -1 : 1;
    n.x = p.x + lato * ((q?.w || 120) / 2 + 150); n.y = p.y + (quanti % 2 ? 1 : -1) * Math.ceil(quanti / 2) * 70;
  }
  async function eliminaScelto() {
    if (!sel) return;
    if (sel.tipo === "arco") { const id = sel.id; return cambia(() => { m.archi = m.archi.filter(a => a.id !== id); sel = null; }); }
    if (sel.id === m.radice) return avvisa("Il concetto principale non si può eliminare: puoi cambiargli il testo.");
    const id = sel.id, p = M.padre(m, id), quanti = M.discendenti(m, id).length;
    if (quanti > 3 && !(await chiedi(`Eliminare questo concetto e i ${quanti} che dipendono da lui? Puoi sempre annullare.`, "Elimina"))) return;
    cambia(() => { M.elimina(m, id); sel = p ? { tipo: "nodo", id: p } : null; });
  }

  /* popup */
  function pop(vicino, html, sopra = true) {
    $$(".pop").forEach(p => p.remove());
    const p = document.createElement("div"); p.className = "pop"; p.innerHTML = html; area.appendChild(p);
    const r = vicino.getBoundingClientRect(), ra = area.getBoundingClientRect(), pr = p.getBoundingClientRect();
    let x = r.left + r.width / 2 - pr.width / 2 - ra.left; x = Math.max(8, Math.min(ra.width - pr.width - 8, x));
    let y = sopra && r.top - ra.top > pr.height + 12 ? r.top - ra.top - pr.height - 10 : r.bottom - ra.top + 10;
    if (r.top < ra.top) y = 8; // aperti dalla barra in alto
    p.style.left = x + "px"; p.style.top = Math.max(8, y) + "px";
    setTimeout(() => addEventListener("pointerdown", function via(e) { if (!p.contains(e.target) && !vicino.contains(e.target)) { p.remove(); removeEventListener("pointerdown", via, true); } }, true));
    return p;
  }
  function popForma(b) {
    const n = M.nodo(m, sel.id);
    const p = pop(b, `<h3>Forma</h3>${[["arrotondato", "Arrotondata"], ["pillola", "Pillola"], ["ovale", "Ovale"], ["rettangolo", "Rettangolo"]].map(([f, nome]) => `<button class="voce" data-f="${f}"><svg width="34" height="22" viewBox="0 0 34 22">${f === "ovale" ? '<ellipse cx="17" cy="11" rx="15" ry="9"' : `<rect x="2" y="2" width="30" height="18" rx="${f === "pillola" ? 9 : f === "rettangolo" ? 1 : 5}"`} fill="${M.colore(n.colore)}" stroke="${INK}" stroke-width="2"/></svg>${nome}${n.forma === f ? " ✓" : ""}</button>`).join("")}<label class="voce"><input type="checkbox" id="formaTutti"> Usala per tutti i concetti di questo ramo</label>`);
    p.onclick = e => { const v = e.target.closest("[data-f]"); if (!v) return; const tutti = $("#formaTutti", p).checked; cambia(() => { for (const id of [n.id, ...(tutti ? M.discendenti(m, n.id) : [])]) M.nodo(m, id).forma = v.dataset.f; }); p.remove(); };
  }
  function popImmagine(b) {
    const n = M.nodo(m, sel.id);
    const p = pop(b, `<h3>Un'emoji per ricordare</h3><div class="emoji">${EMOJI.map(e => `<button data-e="${e}" aria-label="${e}">${e}</button>`).join("")}</div>
      <button class="voce" data-az="carica">🖼️ Carica un'immagine<small>Una foto, un disegno o uno schema (resta nel browser)</small></button>
      ${n.emoji || n.immagine ? `<button class="voce" data-az="togli">✖ Togli emoji e immagine</button>` : ""}`);
    p.onclick = e => {
      const em = e.target.closest("[data-e]");
      if (em) { cambia(() => { n.emoji = em.dataset.e; }); p.remove(); return; }
      const az = e.target.closest("[data-az]")?.dataset.az;
      if (az === "togli") { cambia(() => { delete n.emoji; delete n.immagine; delete n.iw; delete n.ih; }); p.remove(); }
      if (az === "carica") {
        const i = document.createElement("input"); i.type = "file"; i.accept = "image/*";
        i.onchange = async () => {
          try {
            const bmp = await createImageBitmap(i.files[0]);
            const s = Math.min(1, 360 / Math.max(bmp.width, bmp.height)), c = document.createElement("canvas");
            c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
            const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
            const url = c.toDataURL("image/jpeg", .85);
            cambia(() => { n.immagine = url; n.iw = c.width; n.ih = c.height; });
          } catch (er) { avvisa("Non riesco ad aprire questa immagine."); }
          p.remove();
        };
        i.click();
      }
    };
  }
  $("#btnTesto").onclick = e => {
    const st = m.stile;
    const p = pop(e.currentTarget, `<h3>Carattere</h3>${Object.entries(M.FONT).map(([id, f]) => `<button class="voce" data-font="${id}" style="font-family:'${f.famiglia}';font-size:17px">${f.nome}${st.font === id ? " ✓" : ""}<small style="font-family:Lexend">${id === "lexend" ? "Progettato per leggere più facilmente" : id === "atkinson" ? "Lettere ben distinte, per chi vede poco" : "Pensato per la dislessia"}</small></button>`).join("")}
      <label class="voce"><input type="checkbox" id="maiu" ${st.maiuscolo ? "checked" : ""}> STAMPATO MAIUSCOLO</label>
      <label class="voce" style="flex-wrap:wrap">Grandezza <input type="range" id="dim" min="14" max="30" value="${st.dimensione}" style="flex:1"></label>`, false);
    p.onclick = async ev => {
      const b = ev.target.closest("[data-font]"); if (!b) return;
      const f = M.FONT[b.dataset.font]; await document.fonts.load(`${f.peso} 20px "${f.famiglia}"`).catch(() => {});
      cambia(() => { m.stile.font = b.dataset.font; }); p.remove();
    };
    $("#maiu", p).onchange = ev => cambia(() => { m.stile.maiuscolo = ev.target.checked; });
    let primo = true;
    $("#dim", p).oninput = ev => { if (primo) { storia.push(istantanea()); futuro = []; primo = false; } m.stile.dimensione = +ev.target.value; ridisegna(true); salvaPresto(); };
  };
  $("#btnEsporta").onclick = e => {
    const p = pop(e.currentTarget, `
      <button class="voce" data-x="png">🖼️ Immagine PNG<small>Da stampare, inviare o mettere in una presentazione</small></button>
      <button class="voce" data-x="pdf">📄 PDF<small>Una pagina A4, pronta da stampare</small></button>
      <button class="voce" data-x="scaletta">📝 Copia come scaletta<small>Il testo con i rientri, per ripassare o scrivere un tema</small></button>
      <button class="voce" data-x="link">🔗 Link da condividere<small>Chi lo apre riceve una copia della mappa</small></button>
      <button class="voce" data-x="file">💾 File della mappa<small>Per aprirla su un altro computer o tenerne una copia</small></button>`, false);
    p.onclick = async ev => {
      const x = ev.target.closest("[data-x]")?.dataset.x; if (!x) return; p.remove();
      try {
        if (x === "png") { avvisa("Preparo l'immagine…"); const { canvas } = await rasterizza(m, 2); canvas.toBlob(b => scarica(b, nomeFile(m.titolo) + ".png"), "image/png"); }
        if (x === "pdf") {
          avvisa("Preparo il PDF…");
          const { canvas } = await rasterizza(m, 2.2, 4200);
          const b = await new Promise(r => canvas.toBlob(r, "image/jpeg", .92));
          scarica(M.pdfDaJpeg(new Uint8Array(await b.arrayBuffer()), canvas.width, canvas.height, m.titolo), nomeFile(m.titolo) + ".pdf");
        }
        if (x === "scaletta") { await navigator.clipboard.writeText(M.aScaletta(m)); avvisa("Scaletta copiata: incollala dove vuoi"); risultato(); }
        if (x === "file") scarica(new Blob([M.aFile(m)], { type: "application/json" }), nomeFile(m.titolo) + ".mappa.json");
        if (x === "link") {
          const { url, senzaImmagini } = M.linkMappa(m);
          if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title: m.titolo, text: "Ti mando la mia mappa: " + m.titolo, url }); risultato(); return; } catch (er) { if (er.name === "AbortError") return; } }
          await navigator.clipboard.writeText(url);
          avvisa(senzaImmagini ? "Link copiato. Le immagini caricate non viaggiano nel link (le emoji sì)." : "Link copiato: incollalo in chat o nel registro", 4500); risultato();
        }
      } catch (er) { console.error(er); avvisa("Non ci sono riuscito su questo browser."); }
    };
  };

  /* scrittura sul concetto */
  const scr = $("#scrittura");
  let originale = "", nuovoNodo = false, snapAperto = null;
  function apriScrittura(id, o = {}) {
    chiudiScrittura(true);
    const n = M.nodo(m, id); if (!n) return;
    inModifica = id; nuovoNodo = !!o.nuovo; originale = n.testo;
    snapAperto = o.nuovo ? null : istantanea();
    if (o.testo !== undefined) n.testo = o.testo;
    scr.value = n.testo; scr.classList.remove("nascosto");
    ridisegna(auto());
    scr.focus();
    if (o.testo === undefined) scr.select(); else scr.setSelectionRange(scr.value.length, scr.value.length);
  }
  function posizionaScrittura() {
    const n = M.nodo(m, inModifica), q = mis.get(inModifica); if (!n || !q) return;
    const k = vista.k, larg = q.max * k + 8;
    const cima = n.y - q.h / 2 + q.padY + (n.forma === "ovale" ? (q.h - q.h / 1.3) / 2 : 0) + q.eh + (q.ih ? q.ih + q.dim * .35 : 0);
    const righe = Math.max(1, q.righe.length);
    Object.assign(scr.style, {
      left: (n.x * k + vista.x - larg / 2) + "px", top: (cima * k + vista.y) + "px", width: larg + "px", height: (righe * q.lh * k + 4) + "px",
      fontFamily: `"${q.famiglia}", sans-serif`, fontWeight: q.peso, fontSize: q.dim * k + "px", lineHeight: q.lh * k + "px",
      textTransform: m.stile.maiuscolo ? "uppercase" : "none"
    });
  }
  function chiudiScrittura(conferma) {
    if (!inModifica) return;
    const id = inModifica, n = M.nodo(m, id);
    inModifica = null; scr.classList.add("nascosto");
    if (n) {
      if (!conferma) n.testo = originale;
      n.testo = n.testo.replace(/\s+$/g, "").replace(/^\s+/g, "");
      if (!n.testo && !n.emoji && !n.immagine && id !== m.radice && nuovoNodo) { const p = M.padre(m, id); M.elimina(m, id); storia.pop(); sel = p ? { tipo: "nodo", id: p } : null; }
      else if (snapAperto && n.testo === originale) { /* niente da annullare */ }
      else if (snapAperto) { storia.push(snapAperto); futuro = []; }
      if (id === m.radice && n.testo && (m.titolo === originale || !m.titolo)) { m.titolo = n.testo.replace(/\s+/g, " ").slice(0, 120); $("#titolo").value = m.titolo; document.title = m.titolo + " – Mappe Concettuali"; }
    }
    snapAperto = null; nuovoNodo = false;
    ridisegna(auto()); salvaPresto();
    tela.focus({ preventScroll: true });
  }
  scr.oninput = () => { const n = M.nodo(m, inModifica); if (!n) return; n.testo = scr.value; ridisegna(auto()); };
  scr.onkeydown = e => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); chiudiScrittura(true); }
    else if (e.key === "Escape") { e.preventDefault(); chiudiScrittura(false); }
    else if (e.key === "Tab") { e.preventDefault(); const id = inModifica; chiudiScrittura(true); if (M.nodo(m, id)) { sel = { tipo: "nodo", id }; e.shiftKey ? nuovoFratello() : nuovoFiglio(); } }
  };
  scr.onblur = () => setTimeout(() => { if (document.activeElement !== scr) chiudiScrittura(true); }, 0);

  /* parola legame */
  const sa = $("#scritturaArco"); let arcoInModifica = null;
  function apriArco(id) {
    const a = m.archi.find(x => x.id === id); if (!a) return;
    arcoInModifica = id; sa.value = a.etichetta || ""; sa.classList.remove("nascosto"); posizionaArco(); sa.focus(); sa.select();
  }
  function posizionaArco() { const a = m.archi.find(x => x.id === arcoInModifica); const pt = a && puntiArco(m, a, mis); if (!pt) return; sa.style.left = (pt.mx * vista.k + vista.x) + "px"; sa.style.top = (pt.my * vista.k + vista.y) + "px"; }
  function chiudiArco(conferma) {
    if (!arcoInModifica) return; const id = arcoInModifica; arcoInModifica = null; sa.classList.add("nascosto");
    const a = m.archi.find(x => x.id === id); const v = sa.value.trim();
    if (conferma && a && v !== (a.etichetta || "")) cambia(() => { a.etichetta = v; }, false);
    tela.focus({ preventScroll: true });
  }
  sa.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); chiudiArco(true); } if (e.key === "Escape") chiudiArco(false); };
  sa.onblur = () => chiudiArco(true);

  /* lettura ad alta voce */
  let parlando = false;
  function leggi(id) {
    if (!("speechSynthesis" in window)) return avvisa("Questo browser non sa leggere ad alta voce.");
    speechSynthesis.cancel();
    if (parlando) { parlando = false; aggiornaBarre(); return; }
    const voce = speechSynthesis.getVoices().find(v => /^it/i.test(v.lang) && /google|natural|online/i.test(v.name)) || speechSynthesis.getVoices().find(v => /^it/i.test(v.lang));
    const coda = [];
    const giu = (x, liv) => {
      const a = M.archoPadre(m, x), n = M.nodo(m, x);
      coda.push({ id: x, testo: (liv && a?.etichetta ? a.etichetta + ": " : "") + (n.testo || "") });
      for (const f of M.figli(m, x)) giu(f, liv + 1);
    };
    giu(id, 0);
    if (id === m.radice) for (const a of m.archi.filter(a => !a.ramo)) coda.push({ id: a.a, testo: `${M.nodo(m, a.da).testo}, ${a.etichetta || "collegato a"}, ${M.nodo(m, a.a).testo}` });
    parlando = true; aggiornaBarre();
    coda.forEach((c, i) => {
      const u = new SpeechSynthesisUtterance(c.testo.replace(/\n/g, " ")); u.lang = "it-IT"; if (voce) u.voice = voce; u.rate = .95;
      u.onstart = () => { if (!parlando) return; if (M.visibile(m, c.id)) { sel = { tipo: "nodo", id: c.id }; ridisegna(); mostraNodo(c.id); } };
      if (i === coda.length - 1) u.onend = () => { parlando = false; aggiornaBarre(); };
      speechSynthesis.speak(u);
    });
  }

  /* puntatore: selezione, trascinamento, spostamento, pizzico */
  const punti = new Map(); let gesto = null, raf = 0;
  tela.addEventListener("pointerdown", e => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault(); // niente selezione del testo e il fuoco lo decidiamo noi
    $$(".pop").forEach(p => p.remove());
    if (inModifica) chiudiScrittura(true);
    if (arcoInModifica) chiudiArco(true);
    tela.setPointerCapture(e.pointerId);
    punti.set(e.pointerId, [e.clientX, e.clientY]);
    if (punti.size === 2) {
      if (gesto?.tipo === "trascina" && gesto.avviato) finisciTrascina(null);
      const [a, b] = [...punti.values()];
      gesto = { tipo: "pizzico", d: Math.hypot(a[0] - b[0], a[1] - b[1]), k: vista.k, c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], v: { ...vista } };
      return;
    }
    const nEl0 = e.target.closest(".nodo"), aEl0 = e.target.closest(".arco");
    const chiave = nEl0 ? "n" + nEl0.dataset.id : aEl0 ? "a" + aEl0.dataset.id : "sfondo", ora = performance.now();
    const doppio = ora - ultimoTocco.t < 400 && ultimoTocco.chiave === chiave && Math.hypot(e.clientX - ultimoTocco.x, e.clientY - ultimoTocco.y) < 14 && modo !== "collega";
    ultimoTocco = { t: doppio ? 0 : ora, chiave, x: e.clientX, y: e.clientY };
    if (!doppio) tela.focus({ preventScroll: true });
    if (doppio) { gesto = null; tela.classList.remove("trascino"); return doppioClic(e, nEl0, aEl0); }
    const badge = e.target.closest("[data-apri]");
    if (badge) { cambia(() => { M.nodo(m, badge.dataset.apri).chiuso = false; }); gesto = null; return; }
    const nEl = e.target.closest(".nodo"), aEl = e.target.closest(".arco");
    if (modo === "collega") {
      modo = ""; tela.classList.remove("collego");
      if (nEl && sel?.tipo === "nodo" && nEl.dataset.id !== sel.id) {
        let arco; cambia(() => { arco = M.collega(m, sel.id, nEl.dataset.id); }, false);
        if (arco) { sel = { tipo: "arco", id: arco.id }; ridisegna(); apriArco(arco.id); } else { storia.pop(); avvisa("Questi due concetti sono già collegati."); ridisegna(); }
      } else ridisegna();
      gesto = null; return;
    }
    if (nEl) {
      const id = nEl.dataset.id; sel = { tipo: "nodo", id }; ridisegna();
      const gruppo = [id, ...M.discendenti(m, id).filter(x => M.visibile(m, x))];
      gesto = { tipo: "trascina", id, inizio: mondo(e.clientX, e.clientY), sx: e.clientX, sy: e.clientY, orig: new Map(gruppo.map(x => [x, [M.nodo(m, x).x, M.nodo(m, x).y]])), avviato: false };
    } else if (aEl) { sel = { tipo: "arco", id: aEl.dataset.id }; ridisegna(); gesto = null; }
    else { if (sel) { sel = null; ridisegna(); } gesto = { tipo: "sposta", sx: e.clientX, sy: e.clientY, v: { ...vista } }; tela.classList.add("trascino"); }
  });
  tela.addEventListener("pointermove", e => {
    if (!punti.has(e.pointerId)) return;
    punti.set(e.pointerId, [e.clientX, e.clientY]);
    if (!gesto) return;
    if (gesto.tipo === "pizzico" && punti.size === 2) {
      const [a, b] = [...punti.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const r = tela.getBoundingClientRect(), k = Math.min(3, Math.max(.2, gesto.k * d / gesto.d));
      const wx = (gesto.c[0] - r.left - gesto.v.x) / gesto.v.k, wy = (gesto.c[1] - r.top - gesto.v.y) / gesto.v.k;
      vista = { k, x: c[0] - r.left - wx * k, y: c[1] - r.top - wy * k }; applicaVista(); return;
    }
    if (gesto.tipo === "sposta") { vista.x = gesto.v.x + e.clientX - gesto.sx; vista.y = gesto.v.y + e.clientY - gesto.sy; applicaVista(); return; }
    if (gesto.tipo === "trascina") {
      if (!gesto.avviato) { if (Math.hypot(e.clientX - gesto.sx, e.clientY - gesto.sy) < 5) return; gesto.avviato = true; storia.push(istantanea()); futuro = []; }
      const [wx, wy] = mondo(e.clientX, e.clientY), dx = wx - gesto.inizio[0], dy = wy - gesto.inizio[1];
      for (const [id, [x, y]] of gesto.orig) { const n = M.nodo(m, id); n.x = x + dx; n.y = y + dy; }
      let bersaglio = null;
      for (const el of document.elementsFromPoint(e.clientX, e.clientY)) { const g = el.closest?.(".nodo"); if (g && !gesto.orig.has(g.dataset.id)) { bersaglio = g.dataset.id; break; } }
      gesto.bersaglio = bersaglio;
      opzDisegno = { trascinati: new Set(gesto.orig.keys()), bersaglio };
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => ridisegna(false));
    }
  });
  function finisciTrascina(bersaglio) {
    const g = gesto; gesto = null; opzDisegno = {}; cancelAnimationFrame(raf);
    if (bersaglio && M.cambiaPadre(m, g.id, bersaglio)) {
      const n = M.nodo(m, g.id), vecchio = n.colore;
      const nuovoC = bersaglio === m.radice ? (vecchio === "bianco" ? M.COLORI[(M.figli(m, bersaglio).length) % 7].id : vecchio) : M.nodo(m, bersaglio).colore;
      for (const id of [g.id, ...M.discendenti(m, g.id)]) { const x = M.nodo(m, id); if (x.colore === vecchio) x.colore = nuovoC; }
      if (!auto()) posLibera(n, bersaglio);
      M.nodo(m, bersaglio).chiuso = false;
      ridisegna(true); avvisa("Spostato sotto «" + (M.nodo(m, bersaglio).testo || "…").slice(0, 40) + "»");
    } else if (auto()) {
      m.stile.disposizione = "libera"; ridisegna(false);
      avvisa("Ora la disposizione è libera. Per rimettere in ordine scegli Mappa mentale o Albero.", 5000);
    } else ridisegna(false);
    salvaPresto();
  }
  const fine = e => {
    punti.delete(e.pointerId); tela.classList.remove("trascino");
    if (gesto?.tipo === "pizzico") { if (punti.size < 2) gesto = null; return; }
    if (gesto?.tipo === "trascina" && gesto.avviato) finisciTrascina(gesto.bersaglio);
    else gesto = null;
  };
  tela.addEventListener("pointerup", fine); tela.addEventListener("pointercancel", fine);
  tela.addEventListener("wheel", e => {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) >= 50 && e.deltaMode === 0 && !e.deltaX && Number.isInteger(e.deltaY) || e.deltaMode === 1) zoomA(vista.k * Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0015)), e.clientX, e.clientY);
    else { vista.x -= e.deltaX; vista.y -= e.deltaY; applicaVista(); }
  }, { passive: false });
  let ultimoTocco = { t: 0, chiave: "" };
  function doppioClic(e, nEl, aEl) {
    if (nEl) return apriScrittura(nEl.dataset.id);
    if (aEl) { sel = { tipo: "arco", id: aEl.dataset.id }; ridisegna(); return apriArco(aEl.dataset.id); }
    // doppio clic sul foglio: un concetto libero, da collegare quando vuoi
    const [x, y] = mondo(e.clientX, e.clientY); let n;
    cambia(() => { n = { id: M.nuovoId(), testo: "", x, y, colore: "bianco", forma: "arrotondato" }; m.nodi.push(n); }, false);
    sel = { tipo: "nodo", id: n.id }; apriScrittura(n.id, { nuovo: true });
  }

  /* tastiera */
  function vicino(dir) {
    const c = M.nodo(m, sel?.id); if (!c) return m.radice;
    let best = null, bd = Infinity;
    for (const n of m.nodi) {
      if (n.id === c.id || !M.visibile(m, n.id)) continue;
      const dx = n.x - c.x, dy = n.y - c.y;
      const avanti = dir === "ArrowRight" ? dx : dir === "ArrowLeft" ? -dx : dir === "ArrowDown" ? dy : -dy;
      const lato = dir === "ArrowRight" || dir === "ArrowLeft" ? Math.abs(dy) : Math.abs(dx);
      if (avanti <= 5) continue;
      const d = avanti + lato * 2.2; if (d < bd) { bd = d; best = n.id; }
    }
    return best || c.id;
  }
  function tasti(e) {
    if (e.target.closest("input, textarea, select, dialog")) return;
    const ctrl = e.ctrlKey || e.metaKey;
    if (ctrl && e.key.toLowerCase() === "z") { e.preventDefault(); return e.shiftKey ? ripeti() : annulla(); }
    if (ctrl && e.key.toLowerCase() === "y") { e.preventDefault(); return ripeti(); }
    if (ctrl && (e.key === "+" || e.key === "=")) { e.preventDefault(); return zoomA(vista.k * 1.2); }
    if (ctrl && e.key === "-") { e.preventDefault(); return zoomA(vista.k / 1.2); }
    if (ctrl && e.key === "0") { e.preventDefault(); return adatta(); }
    if (ctrl || e.altKey) return;
    if (e.key !== "Escape" && !(e.target === tela || e.target === document.body)) return;
    if (e.key === "Escape") { if (modo) { modo = ""; tela.classList.remove("collego"); } sel = null; $$(".pop").forEach(p => p.remove()); return ridisegna(); }
    if (e.key === "Tab") { e.preventDefault(); return e.shiftKey ? nuovoFratello() : nuovoFiglio(); }
    if (!sel) { if (/^Arrow/.test(e.key)) { sel = { tipo: "nodo", id: m.radice }; ridisegna(); } return; }
    if (e.key === "Enter") { e.preventDefault(); return sel.tipo === "arco" ? apriArco(sel.id) : nuovoFratello(); }
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); return eliminaScelto(); }
    if (sel.tipo !== "nodo") return;
    if (e.key === "F2") { e.preventDefault(); return apriScrittura(sel.id); }
    if (e.key === " ") { e.preventDefault(); if (M.figli(m, sel.id).length) cambia(() => { const n = M.nodo(m, sel.id); n.chiuso = !n.chiuso; }); return; }
    if (/^Arrow/.test(e.key)) { e.preventDefault(); sel = { tipo: "nodo", id: vicino(e.key) }; ridisegna(); return mostraNodo(sel.id); }
    if (e.key.length === 1) { e.preventDefault(); apriScrittura(sel.id, { testo: e.key }); }
  }
  addEventListener("keydown", tasti);

  /* barra in alto */
  $("#titolo").value = m.titolo;
  $("#titolo").onchange = () => { const v = $("#titolo").value.trim() || "Mappa"; cambia(() => { m.titolo = v; }, false); document.title = v + " – Mappe Concettuali"; };
  $("#titolo").onkeydown = e => { if (e.key === "Enter") e.target.blur(); };
  $("#annulla").onclick = annulla; $("#ripeti").onclick = ripeti;
  $$("#disp button").forEach(b => b.onclick = () => { if (b.dataset.d === m.stile.disposizione) return; cambia(() => { m.stile.disposizione = b.dataset.d; }); if (b.dataset.d !== "libera") adatta(); });
  $("#zPiu").onclick = () => zoomA(vista.k * 1.25); $("#zMeno").onclick = () => zoomA(vista.k / 1.25); $("#zAdatta").onclick = adatta;
  const ridimensiona = () => { if (inModifica) posizionaScrittura(); };
  addEventListener("resize", ridimensiona);
  const prima = e => { salvaOra(); };
  addEventListener("pagehide", prima);
  chiudiVista = () => { salvaOra(); speechSynthesis?.cancel(); removeEventListener("keydown", tasti); removeEventListener("resize", ridimensiona); removeEventListener("pagehide", prima); };

  tela.tabIndex = 0;
  ridisegna(auto()); adatta(); tela.focus({ preventScroll: true });
  if (m.nodi.length === 1 && !m.nodi[0].emoji) apriScrittura(m.radice);
  M.salva(m);
}

/* ---------------- esportazione in immagine ---------------- */
const cacheFont = new Map();
async function fontIncorporato(st) {
  const f = M.FONT[st.font] || M.FONT.lexend;
  const parti = [];
  for (const file of f.file) {
    if (!cacheFont.has(file)) {
      const b = new Uint8Array(await (await fetch(file)).arrayBuffer()); let s = "";
      for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
      cacheFont.set(file, btoa(s));
    }
    const peso = /700/.test(file) ? "700" : /wght/.test(file) ? "100 900" : "400";
    parti.push(`@font-face{font-family:"${f.famiglia}";src:url(data:font/woff2;base64,${cacheFont.get(file)}) format("woff2");font-weight:${peso};}`);
  }
  return parti.join("");
}
async function rasterizza(m, scala = 2, massimo = 8000) {
  const copia = JSON.parse(JSON.stringify(m));
  const mis = misureDi(copia);
  const { markup, bordi: b } = disegna(copia, mis, { prefisso: "x", esporta: true });
  const pad = 40, w = b.x1 - b.x0 + 2 * pad, h = b.y1 - b.y0 + 2 * pad;
  const s = Math.min(scala, massimo / w, massimo / h);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${Math.round(w * s)}" height="${Math.round(h * s)}" viewBox="${b.x0 - pad} ${b.y0 - pad} ${w} ${h}"><style>${await fontIncorporato(copia.stile)}</style><rect x="${b.x0 - pad}" y="${b.y0 - pad}" width="${w}" height="${h}" fill="#fff"/>${markup}</svg>`;
  const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  await img.decode();
  const canvas = document.createElement("canvas"); canvas.width = Math.round(w * s); canvas.height = Math.round(h * s);
  const g = canvas.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, canvas.width, canvas.height); g.drawImage(img, 0, 0, canvas.width, canvas.height);
  return { canvas };
}

vai();
