// Mappe Concettuali – dati, salvataggio, disposizione automatica, testo → mappa, esportazione.
// Un programma FreeShelf, licenza MIT.
import { deflateSync, inflateSync, unzipSync, strToU8, strFromU8 } from "./vendor/fflate.mjs";

export const COLORI = [
  { id: "giallo", nome: "Giallo", hex: "#ffd84d" },
  { id: "azzurro", nome: "Azzurro", hex: "#8cc8ff" },
  { id: "menta", nome: "Menta", hex: "#7fe0b0" },
  { id: "rosa", nome: "Rosa", hex: "#ff9fc0" },
  { id: "lilla", nome: "Lilla", hex: "#c7adff" },
  { id: "arancio", nome: "Arancio", hex: "#ffb36b" },
  { id: "verde", nome: "Verde", hex: "#b9e36e" },
  { id: "bianco", nome: "Bianco", hex: "#ffffff" }
];
export const colore = id => (COLORI.find(c => c.id === id) || COLORI[7]).hex;
export const FONT = {
  lexend: { nome: "Lexend", famiglia: "Lexend", peso: 500, pesoRadice: 700, file: ["vendor/font/lexend-latin-wght-normal.woff2", "vendor/font/lexend-latin-ext-wght-normal.woff2"] },
  atkinson: { nome: "Atkinson Hyperlegible", famiglia: "Atkinson Hyperlegible", peso: 400, pesoRadice: 700, file: ["vendor/font/atkinson-hyperlegible-latin-400-normal.woff2", "vendor/font/atkinson-hyperlegible-latin-700-normal.woff2"] },
  opendyslexic: { nome: "OpenDyslexic", famiglia: "OpenDyslexic", peso: 400, pesoRadice: 400, file: ["vendor/font/opendyslexic-latin-400-normal.woff2"] }
};

export const nuovoId = () => Math.random().toString(36).slice(2, 10);

export function mappaVuota(titolo = "Nuova mappa") {
  const radice = { id: nuovoId(), testo: titolo, x: 0, y: 0, colore: "giallo", forma: "arrotondato" };
  return {
    id: nuovoId(), titolo, creata: Date.now(), modificata: Date.now(), radice: radice.id,
    stile: { font: "lexend", maiuscolo: false, dimensione: 18, disposizione: "mentale" },
    nodi: [radice], archi: []
  };
}

/* ---------------- struttura ---------------- */
export const nodo = (m, id) => m.nodi.find(n => n.id === id);
export const figli = (m, id) => m.archi.filter(a => a.ramo && a.da === id).map(a => a.a);
export const archoPadre = (m, id) => m.archi.find(a => a.ramo && a.a === id);
export const padre = (m, id) => archoPadre(m, id)?.da ?? null;
export function discendenti(m, id, out = []) { for (const f of figli(m, id)) { out.push(f); discendenti(m, f, out); } return out; }
export function visibile(m, id) { let p = padre(m, id); while (p) { if (nodo(m, p)?.chiuso) return false; p = padre(m, p); } return true; }
export function livello(m, id) { let l = 0, p = padre(m, id); while (p) { l++; p = padre(m, p); } return l; }
export function coloreFiglio(m, idPadre) {
  if (idPadre === m.radice) { const usati = figli(m, idPadre).length; return COLORI[(usati + 1) % 7].id; }
  return nodo(m, idPadre)?.colore || "bianco";
}
export function aggiungiFiglio(m, idPadre, testo = "") {
  const p = nodo(m, idPadre);
  const n = { id: nuovoId(), testo, x: p.x + 200, y: p.y + 40 * figli(m, idPadre).length, colore: coloreFiglio(m, idPadre), forma: "arrotondato" };
  m.nodi.push(n); m.archi.push({ id: nuovoId(), da: idPadre, a: n.id, etichetta: "", ramo: true });
  if (p.chiuso) p.chiuso = false;
  return n;
}
export function aggiungiFratello(m, id, testo = "") {
  const ap = archoPadre(m, id);
  if (!ap) return aggiungiFiglio(m, id === m.radice ? id : m.radice, testo);
  const p = nodo(m, ap.da), q = nodo(m, id);
  const n = { id: nuovoId(), testo, x: q.x, y: q.y + 60, colore: ap.da === m.radice ? coloreFiglio(m, ap.da) : q.colore, forma: q.forma };
  m.nodi.push(n);
  m.archi.splice(m.archi.indexOf(ap) + 1, 0, { id: nuovoId(), da: p.id, a: n.id, etichetta: "", ramo: true });
  return n;
}
export function elimina(m, id) {
  if (id === m.radice) return false;
  const via = new Set([id, ...discendenti(m, id)]);
  m.nodi = m.nodi.filter(n => !via.has(n.id));
  m.archi = m.archi.filter(a => !via.has(a.da) && !via.has(a.a));
  return true;
}
// sposta un nodo sotto un altro (trascinandolo sopra): niente cicli
export function cambiaPadre(m, id, nuovo) {
  if (id === m.radice || id === nuovo || discendenti(m, id).includes(nuovo)) return false;
  const ap = archoPadre(m, id);
  if (ap) { ap.da = nuovo; m.archi.splice(m.archi.indexOf(ap), 1); m.archi.push(ap); }
  else m.archi.push({ id: nuovoId(), da: nuovo, a: id, etichetta: "", ramo: true });
  m.archi = m.archi.filter(a => a.ramo || !((a.da === id && a.a === nuovo) || (a.da === nuovo && a.a === id)));
  return true;
}
export function collega(m, da, a) {
  if (da === a || m.archi.some(x => (x.da === da && x.a === a) || (x.da === a && x.a === da))) return null;
  const arco = { id: nuovoId(), da, a, etichetta: "", ramo: false };
  m.archi.push(arco); return arco;
}

/* ---------------- disposizione automatica ----------------
   misure: Map id → {w, h}. "mentale": la radice al centro e i rami a destra e a sinistra;
   "albero": dall'alto in basso, come uno schema. I nodi senza padre restano dove sono. */
export function disponi(m, misure) {
  const tipo = m.stile.disposizione;
  if (tipo === "libera") return;
  const W = id => misure.get(id)?.w || 120, H = id => misure.get(id)?.h || 44, E = id => misure.get(id)?.etW || 0;
  const ff = id => nodo(m, id)?.chiuso ? [] : figli(m, id);
  const r = nodo(m, m.radice), cx = r.x, cy = r.y;
  if (tipo === "albero") {
    const GX = 26, GY = 64, larg = new Map();
    const L = id => { const f = ff(id); const s = f.reduce((t, c) => t + L(c), 0) + GX * Math.max(0, f.length - 1); const v = Math.max(W(id), s); larg.set(id, v); return v; };
    L(m.radice);
    const metti = (id, x, yTop) => {
      const n = nodo(m, id); n.x = x; n.y = yTop + H(id) / 2;
      const f = ff(id); if (!f.length) return;
      const tot = f.reduce((t, c) => t + larg.get(c), 0) + GX * (f.length - 1);
      // i fratelli stanno sulla stessa riga: allineati alla cima del più alto
      const yFigli = yTop + H(id) + GY;
      let s = x - tot / 2;
      for (const c of f) { metti(c, s + larg.get(c) / 2, yFigli); s += larg.get(c) + GX; }
    };
    metti(m.radice, cx, cy - H(m.radice) / 2);
    return;
  }
  // mappa mentale
  const GX = 54, GY = 16, alt = new Map();
  const A = id => { const f = ff(id); const s = f.reduce((t, c) => t + A(c), 0) + GY * Math.max(0, f.length - 1); const v = Math.max(H(id), s); alt.set(id, v); return v; };
  A(m.radice);
  const metti = (id, x, y, dir) => {
    const n = nodo(m, id); n.x = x; n.y = y;
    const f = ff(id); if (!f.length) return;
    const tot = f.reduce((t, c) => t + alt.get(c), 0) + GY * (f.length - 1);
    let s = y - tot / 2;
    const spazio = GX + Math.max(0, ...f.map(E));
    for (const c of f) { metti(c, x + dir * (W(id) / 2 + spazio + W(c) / 2), s + alt.get(c) / 2, dir); s += alt.get(c) + GY; }
  };
  const f = ff(m.radice);
  const totale = f.reduce((t, c) => t + alt.get(c), 0);
  let somma = 0; const destra = [], sinistra = [];
  for (const c of f) { if (somma + alt.get(c) / 2 <= totale / 2 || !destra.length) { destra.push(c); somma += alt.get(c); } else sinistra.push(c); }
  r.x = cx; r.y = cy;
  for (const [lato, dir] of [[destra, 1], [sinistra, -1]]) {
    const tot = lato.reduce((t, c) => t + alt.get(c), 0) + GY * 1.6 * Math.max(0, lato.length - 1);
    let s = cy - tot / 2;
    const spazio = GX * 1.3 + Math.max(0, ...lato.map(E)) * .8;
    for (const c of lato) { metti(c, cx + dir * (W(m.radice) / 2 + spazio + W(c) / 2), s + alt.get(c) / 2, dir); s += alt.get(c) + GY * 1.6; }
  }
}

/* ---------------- dal testo (scaletta o elenco puntato) ----------------
   "- voce" con rientri, "1." , "#" dei titoli, tabulazioni. "(parola legame) voce" mette la parola sul collegamento. */
export function sembraScaletta(testo) {
  const righe = testo.split(/\r?\n/).filter(r => r.trim());
  if (righe.length < 2) return false;
  const puntate = righe.filter(r => /^\s*([-*•–·▪◦]|\d+[.)]|#{1,6})\s+/.test(r) || /^(\t| {2,})\S/.test(r)).length;
  return puntate / righe.length >= 0.5;
}
export function daScaletta(testo, titolo) {
  const righe = [];
  for (const grezza of testo.replace(/\t/g, "    ").split(/\r?\n/)) {
    if (!grezza.trim() || /^\s*(```|---+\s*$)/.test(grezza)) continue;
    let liv, t;
    const h = grezza.match(/^\s*(#{1,6})\s+(.*)$/);
    if (h) { liv = (h[1].length - 1) * 100; t = h[2]; }
    else {
      const rientro = grezza.match(/^ */)[0].length;
      const b = grezza.slice(rientro).match(/^([-*•–·▪◦]|\d+[.)]|[a-z][.)])\s+(.*)$/i);
      liv = 1000 + rientro + (b ? 1 : 0); t = b ? b[2] : grezza.slice(rientro);
    }
    t = t.replace(/\*\*|__/g, "").replace(/^[*_]|[*_]$/g, "").replace(/\s+/g, " ").trim().replace(/[:;.]$/, "");
    if (!t) continue;
    let etichetta = "";
    const l = t.match(/^\(([^()]{1,40})\)\s*(.+)$/) || t.match(/^\[([^\[\]]{1,40})\]\s*(.+)$/);
    if (l) { etichetta = l[1].trim(); t = l[2].trim(); }
    righe.push({ liv, testo: t.slice(0, 160), etichetta });
  }
  if (!righe.length) return null;
  // la radice: una sola voce al livello più alto all'inizio, altrimenti il titolo
  const min = Math.min(...righe.map(r => r.liv));
  const tutteMin = righe.filter(r => r.liv === min).length;
  let m, pila;
  if (tutteMin === 1 && righe[0].liv === min) {
    m = mappaVuota(righe[0].testo); righe.shift();
  } else m = mappaVuota(titolo || "Mappa");
  m.titolo = nodo(m, m.radice).testo;
  pila = [{ liv: -Infinity, id: m.radice }];
  for (const r of righe) {
    while (pila.length > 1 && pila[pila.length - 1].liv >= r.liv) pila.pop();
    const n = aggiungiFiglio(m, pila[pila.length - 1].id, r.testo);
    if (r.etichetta) m.archi[m.archi.length - 1].etichetta = r.etichetta;
    pila.push({ liv: r.liv, id: n.id });
  }
  return m;
}
export function aScaletta(m) {
  const out = [];
  const giu = (id, liv) => {
    const a = archoPadre(m, id), n = nodo(m, id);
    out.push((liv ? "  ".repeat(liv - 1) + "- " : "") + (a?.etichetta ? `(${a.etichetta}) ` : "") + n.testo.replace(/\s*\n\s*/g, " "));
    for (const f of figli(m, id)) giu(f, liv + 1);
  };
  giu(m.radice, 0);
  const extra = m.archi.filter(a => !a.ramo).map(a => `${nodo(m, a.da)?.testo} → ${a.etichetta ? a.etichetta + " → " : ""}${nodo(m, a.a)?.testo}`);
  if (extra.length) out.push("", "Altri collegamenti:", ...extra.map(e => "- " + e));
  return out.join("\n");
}

/* ---------------- testo dai file ---------------- */
export async function testoDaPdf(buffer) {
  const pdfjs = await import("./vendor/pdf.min.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("./vendor/pdf.worker.min.mjs", import.meta.url).href;
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buffer) }).promise;
  let out = "";
  for (let p = 1; p <= doc.numPages; p++) {
    const c = await (await doc.getPage(p)).getTextContent();
    let riga = "", y = null;
    for (const it of c.items) {
      const yy = it.transform ? Math.round(it.transform[5]) : y;
      if (y !== null && yy !== y && riga.trim()) { out += riga.trim() + "\n"; riga = ""; }
      riga += it.str + (it.hasEOL ? "\n" : ""); y = yy;
    }
    out += riga.trim() + "\n\n";
  }
  return out.replace(/\n{3,}/g, "\n\n").trim();
}
export function testoDaDocx(buffer) {
  const f = unzipSync(new Uint8Array(buffer));
  const xml = strFromU8(f["word/document.xml"] || new Uint8Array());
  // mantiene gli elenchi puntati di Word come rientri, così diventano rami
  return xml.replace(/<w:p[ >][\s\S]*?<\/w:p>/g, p => {
    const ilvl = p.match(/<w:ilvl w:val="(\d+)"/), elenco = /<w:numPr>/.test(p);
    const testo = p.replace(/<w:tab\/>/g, "\t").replace(/<[^>]+>/g, "");
    return (elenco ? "  ".repeat(ilvl ? +ilvl[1] : 0) + "- " : "") + testo + "\n";
  }).replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").trim();
}

/* ---------------- archivio nel browser (IndexedDB) ---------------- */
let dbp = null;
function db() {
  return dbp ??= new Promise((ok, ko) => {
    const r = indexedDB.open("mappe-concettuali", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("mappe", { keyPath: "id" });
    r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error);
  });
}
const tx = async (modo, fn) => { const d = await db(); return new Promise((ok, ko) => { const t = d.transaction("mappe", modo); const s = t.objectStore("mappe"); const r = fn(s); t.oncomplete = () => ok(r?.result); t.onerror = () => ko(t.error); }); };
export const salva = m => tx("readwrite", s => s.put(JSON.parse(JSON.stringify(m))));
export const carica = id => tx("readonly", s => s.get(id));
export const tutte = async () => ((await tx("readonly", s => s.getAll())) || []).sort((a, b) => b.modificata - a.modificata);
export const cancella = id => tx("readwrite", s => s.delete(id));

/* ---------------- link da condividere e file ---------------- */
const b64url = u8 => { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const daB64url = t => Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
export function linkMappa(m) {
  const ids = new Map(m.nodi.map((n, i) => [n.id, i]));
  const d = {
    v: 1, t: m.titolo, s: [m.stile.font, m.stile.maiuscolo ? 1 : 0, m.stile.dimensione, m.stile.disposizione], r: ids.get(m.radice),
    n: m.nodi.map(n => [n.testo, Math.round(n.x), Math.round(n.y), n.colore, n.forma === "arrotondato" ? "" : n.forma, n.emoji || "", n.chiuso ? 1 : 0]),
    a: m.archi.map(a => [ids.get(a.da), ids.get(a.a), a.etichetta || "", a.ramo ? 1 : 0])
  };
  return { url: location.origin + location.pathname + "#m=" + b64url(deflateSync(strToU8(JSON.stringify(d)), { level: 9 })), senzaImmagini: m.nodi.some(n => n.immagine) };
}
export function mappaDaLink(hash) {
  const x = String(hash).match(/[#&]m=([A-Za-z0-9_-]+)/); if (!x) return null;
  const d = JSON.parse(strFromU8(inflateSync(daB64url(x[1]))));
  const m = mappaVuota(d.t);
  m.nodi = d.n.map(([testo, x, y, col, forma, emoji, chiuso]) => ({ id: nuovoId(), testo: String(testo), x, y, colore: col, forma: forma || "arrotondato", ...(emoji ? { emoji } : {}), ...(chiuso ? { chiuso: true } : {}) }));
  m.archi = d.a.filter(([a, b]) => m.nodi[a] && m.nodi[b]).map(([a, b, e, r]) => ({ id: nuovoId(), da: m.nodi[a].id, a: m.nodi[b].id, etichetta: e, ramo: !!r }));
  m.radice = m.nodi[d.r]?.id || m.nodi[0].id;
  const [font, maiuscolo, dimensione, disposizione] = d.s || [];
  m.stile = { font: FONT[font] ? font : "lexend", maiuscolo: !!maiuscolo, dimensione: +dimensione || 18, disposizione: disposizione || "mentale" };
  return m;
}
export function daFile(testo) {
  const d = JSON.parse(testo);
  if (d.formato !== "mappe-concettuali" || !d.mappa?.nodi) throw new Error("Non è un file di Mappe Concettuali.");
  const m = d.mappa; m.id = nuovoId(); m.modificata = Date.now(); return m;
}
export const aFile = m => JSON.stringify({ formato: "mappe-concettuali", versione: 1, mappa: m });

/* ---------------- PDF con un'immagine JPEG (scritto a mano, senza librerie) ---------------- */
export function pdfDaJpeg(jpeg, wPx, hPx, titolo) {
  const orizzontale = wPx >= hPx;
  const PW = orizzontale ? 842 : 595, PH = orizzontale ? 595 : 842, M = 28;
  const k = Math.min((PW - 2 * M) / wPx, (PH - 2 * M) / hPx);
  const w = wPx * k, h = hPx * k, x = (PW - w) / 2, y = (PH - h) / 2;
  const enc = new TextEncoder(), parti = [], offset = [];
  let lung = 0;
  const scrivi = p => { const b = typeof p === "string" ? enc.encode(p) : p; parti.push(b); lung += b.length; };
  const ogg = (n, corpo) => { offset[n] = lung; scrivi(`${n} 0 obj\n`); corpo(); scrivi("\nendobj\n"); };
  const contenuto = `q ${w.toFixed(2)} 0 0 ${h.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)} cm /Im0 Do Q`;
  const tit = String(titolo || "Mappa").replace(/[^\x20-\x7e]/g, "").replace(/[()\\]/g, "");
  scrivi("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n");
  ogg(1, () => scrivi("<< /Type /Catalog /Pages 2 0 R >>"));
  ogg(2, () => scrivi("<< /Type /Pages /Kids [3 0 R] /Count 1 >>"));
  ogg(3, () => scrivi(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`));
  ogg(4, () => { scrivi(`<< /Type /XObject /Subtype /Image /Width ${wPx} /Height ${hPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`); scrivi(jpeg); scrivi("\nendstream"); });
  ogg(5, () => scrivi(`<< /Length ${contenuto.length} >>\nstream\n${contenuto}\nendstream`));
  ogg(6, () => scrivi(`<< /Title (${tit}) /Producer (Mappe Concettuali - FreeShelf) >>`));
  const xref = lung;
  scrivi(`xref\n0 7\n0000000000 65535 f \n${offset.slice(1).map(o => String(o).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parti, { type: "application/pdf" });
}

/* ---------------- esempi ---------------- */
export const ESEMPI = [
  {
    nome: "Il ciclo dell'acqua", disposizione: "mentale", testo: `Il ciclo dell'acqua
- (comincia con l') Evaporazione
  - Il Sole scalda mari, laghi e fiumi
  - L'acqua diventa vapore e sale
- (poi c'è la) Condensazione
  - In alto il vapore si raffredda
  - Si formano le nuvole
- (poi le) Precipitazioni
  - Pioggia
  - Neve
  - Grandine
- (infine la) Raccolta
  - L'acqua torna nei mari e nei laghi
  - Una parte entra nel terreno: le falde`,
    extra: [["Raccolta", "Evaporazione", "e il ciclo ricomincia"]]
  },
  {
    nome: "Le parti del discorso", disposizione: "albero", testo: `Le parti del discorso
- (sono 5) Variabili
  - Nome
  - Articolo
  - Aggettivo
  - Pronome
  - Verbo
- (sono 4) Invariabili
  - Avverbio
  - Preposizione
  - Congiunzione
  - Interiezione`,
    extra: [["Articolo", "Nome", "accompagna"], ["Aggettivo", "Nome", "descrive"]]
  }
];
export function mappaEsempio(e) {
  const m = daScaletta(e.testo);
  m.stile.disposizione = e.disposizione;
  for (const [a, b, et] of e.extra || []) {
    const na = m.nodi.find(n => n.testo === a), nb = m.nodi.find(n => n.testo === b);
    if (na && nb) { const x = collega(m, na.id, nb.id); if (x) x.etichetta = et; }
  }
  return m;
}
