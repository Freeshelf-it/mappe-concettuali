// Mappe Concettuali – trova i concetti di un testo con un modello linguistico che gira nel browser.
// Modello: Gemma 4 di Google (licenza Apache 2.0), versione ONNX di onnx-community su Hugging Face.
// Motore: Transformers.js (licenza Apache 2.0) con WebGPU; senza WebGPU usa il processore (più lento).
// Nessun testo esce dal computer: il modello si scarica una volta e resta nella memoria del browser.
import { AutoTokenizer, Gemma4ForCausalLM, TextStreamer, InterruptableStoppingCriteria, env } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";

env.allowLocalModels = false;
env.useBrowserCache = true;

const MODELLI = {
  rapida: "onnx-community/gemma-4-E2B-it-ONNX",
  accurata: "onnx-community/gemma-4-E4B-it-ONNX"
};
let caricato = null, tokenizer = null, modello = null, dispositivo = null;
const ferma = new InterruptableStoppingCriteria();

async function haWebGPU() {
  try {
    if (!navigator.gpu) return false;
    const a = await navigator.gpu.requestAdapter();
    return !!a && a.features.has("shader-f16");
  } catch (e) { return false; }
}

async function carica(scelta) {
  if (caricato === scelta) return;
  const id = MODELLI[scelta] || MODELLI.rapida;
  dispositivo = (await haWebGPU()) ? "webgpu" : "wasm";
  const file = new Map();
  const avanzamento = p => {
    if (p.status === "progress" && p.file) {
      file.set(p.file, { presi: p.loaded || 0, totale: p.total || 0 });
      let presi = 0, totale = 0; for (const f of file.values()) { presi += f.presi; totale += f.totale; }
      self.postMessage({ tipo: "download", presi, totale });
    }
  };
  tokenizer = await AutoTokenizer.from_pretrained(id, { progress_callback: avanzamento });
  if (modello) { try { await modello.dispose(); } catch (e) {} }
  modello = await Gemma4ForCausalLM.from_pretrained(id, {
    dtype: dispositivo === "webgpu" ? "q4f16" : "q4",
    device: dispositivo,
    progress_callback: avanzamento
  });
  caricato = scelta;
  self.postMessage({ tipo: "pronto", dispositivo });
}

function pulisci(t) {
  return t.replace(/<\|[^|]*\|>|<[a-z_]+>|<\/[a-z_]+>/g, "").replace(/^\s*["«“]|["»”]\s*$/g, "").trim();
}

async function scrivi({ richiesta, scelta, messaggi, massimo }) {
  await carica(scelta);
  ferma.reset();
  const testo = tokenizer.apply_chat_template(messaggi, { add_generation_prompt: true, tokenize: false });
  const input = tokenizer(testo, { add_special_tokens: false });
  let scritto = "";
  const streamer = new TextStreamer(tokenizer, {
    skip_prompt: true, skip_special_tokens: true,
    callback_function: pezzo => { scritto += pezzo; self.postMessage({ tipo: "pezzo", richiesta, testo: pulisci(scritto) }); }
  });
  await modello.generate({ ...input, max_new_tokens: massimo || 600, do_sample: false, repetition_penalty: 1.05, streamer, stopping_criteria: ferma });
  self.postMessage({ tipo: "fine", richiesta, testo: pulisci(scritto) });
}

self.onmessage = async e => {
  const d = e.data;
  try {
    if (d.tipo === "verifica") self.postMessage({ tipo: "verifica", webgpu: await haWebGPU() });
    if (d.tipo === "carica") await carica(d.scelta);
    if (d.tipo === "scrivi") await scrivi(d);
    if (d.tipo === "ferma") ferma.interrupt();
  } catch (err) { self.postMessage({ tipo: "errore", richiesta: d.richiesta, messaggio: String(err && err.message || err) }); }
};
