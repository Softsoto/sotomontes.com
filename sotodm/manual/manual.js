// Manual de SotoDM: botones de copiar, menú en el móvil y búsqueda. © 2026 Sebastian Sotomontes
document.querySelectorAll(".btn-copiar").forEach((b) => b.addEventListener("click", async () => {
  const t = b.closest(".codigo").querySelector("code").textContent;
  try { await navigator.clipboard.writeText(t); b.textContent = "Copiado"; } catch { b.textContent = "Selecciónalo"; }
  setTimeout(() => { b.textContent = "Copiar"; }, 2000);
}));
if (matchMedia("(max-width: 900px)").matches) document.querySelector(".side").removeAttribute("open");

const q = document.getElementById("q"), caja = document.getElementById("hallazgos"), menu = document.getElementById("menu");
const llano = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
let indice = null;
const cargar = () => (indice ??= fetch("indice.json?v=20261220").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then((l) => l.map((x) => ({ ...x, kp: llano(x.p), ks: llano(x.s), kt: llano(x.t) }))));
q.addEventListener("focus", () => { cargar().catch(() => { indice = null; }); });
q.addEventListener("input", async () => {
  const pal = llano(q.value).split(/\s+/).filter((w) => w.length > 1);
  caja.hidden = !pal.length; menu.hidden = !!pal.length;
  if (!pal.length) return;
  let lista;
  try { lista = await cargar(); } catch { indice = null; caja.textContent = "No se pudo cargar la búsqueda."; return; }
  // primero las secciones con más palabras de la búsqueda; a igualdad, pesa más el título
  const puntos = lista.map((x) => { let n = 0, c = 0; for (const w of pal) { const k = (x.ks.includes(w) ? 6 : 0) + (x.kp.includes(w) ? 4 : 0) + (x.kt.includes(w) ? 1 : 0); if (k) c++; n += k; } return { n: c * 2 >= pal.length ? c * 100 + n : 0, x }; })
    .filter((r) => r.n).sort((a, b) => b.n - a.n).slice(0, 8);
  caja.replaceChildren();
  if (!puntos.length) { const p = document.createElement("p"); p.textContent = "Nada con esas palabras. Prueba con menos."; caja.append(p); return; }
  const ul = document.createElement("ul");
  for (const { x } of puntos) {
    const li = document.createElement("li"), a = document.createElement("a"), b = document.createElement("b"), s = document.createElement("span");
    a.href = x.u; b.textContent = x.s || x.p; s.textContent = x.s ? x.p : x.t.slice(0, 60) + "…";
    a.addEventListener("click", () => { q.value = ""; caja.hidden = true; menu.hidden = false; }); // si es esta misma página, vuelve el menú
    a.append(b, s); li.append(a); ul.append(li);
  }
  caja.append(ul);
});
q.addEventListener("keydown", (e) => { if (e.key === "Enter") caja.querySelector("a")?.click(); if (e.key === "Escape") { q.value = ""; q.dispatchEvent(new Event("input")); } });
